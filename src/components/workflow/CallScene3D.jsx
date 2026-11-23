"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Line, useAnimations, useGLTF, useTexture } from "@react-three/drei";
import {
  CanvasTexture,
  DoubleSide,
  EquirectangularReflectionMapping,
  Group,
  InstancedMesh,
  Matrix4,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  Quaternion,
  QuadraticBezierCurve3,
  ShaderMaterial,
  SRGBColorSpace,
  Vector3
} from "three";

/*
 * Coordinates: the reference stage is 1350x746 px (reference image x 540..1890,
 * y 26..772). World units = px / 100 with the origin at the stage centre, so
 * reference pixel (X, Y) maps to ((X - 1215) / 100, (399 - Y) / 100). The
 * camera is fitted so the z=0 plane spans exactly the stage, keeping the 3D
 * props aligned with the DOM layer (speech bubble, agent panel, controls).
 */
const STAGE_H = 7.46;
const CAM_Z = 24;
const FOV = (2 * Math.atan(STAGE_H / 2 / CAM_Z) * 180) / Math.PI;
const P = (X, Y, z = 0) => new Vector3((X - 1215) / 100, (399 - Y) / 100, z);

const ORANGE = "#ff8a2b";
const HOT = "#ffb066";
const CORE = "#fff4e6";

/** Per step: [caller wave, chip, agent wave, sphere]. Everything idles visibly. */
const TARGETS = [
  [1, 0.55, 0.35, 0.6],
  [0.75, 0.6, 0.35, 1],
  [0.45, 1, 0.45, 0.75],
  [0.4, 0.65, 1, 0.65]
];

/* ---------------- shared textures / geometry ---------------- */
let glowCache = null;
function glowTex() {
  if (glowCache) return glowCache;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(255,150,60,1)");
  r.addColorStop(0.3, "rgba(255,140,50,.45)");
  r.addColorStop(1, "rgba(255,130,40,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  glowCache = new CanvasTexture(c);
  glowCache.colorSpace = SRGBColorSpace;
  return glowCache;
}

/**
 * Clear glass without a transmission pass: fresnel rim + specular highlights,
 * plus a real reflection of the room by sampling the photo (equirect) along the
 * reflected view ray, strongest at grazing angles like real glass.
 */
const glassMat = () =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    uniforms: { uGlow: { value: 0.5 }, uEnv: { value: null }, uHasEnv: { value: 0 } },
    vertexShader: `
      varying vec3 vN; varying vec3 vV; varying vec3 vWN; varying vec3 vWP;
      void main(){
        vec4 wp = modelMatrix * vec4(position,1.);
        vec4 mv = viewMatrix * wp;
        vN = normalize(normalMatrix * normal);
        vWN = normalize(mat3(modelMatrix) * normal);
        vWP = wp.xyz;
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float uGlow; uniform sampler2D uEnv; uniform float uHasEnv;
      varying vec3 vN; varying vec3 vV; varying vec3 vWN; varying vec3 vWP;
      const float PI = 3.14159265;
      vec3 envAt(vec3 d){
        vec2 uv = vec2(atan(d.z, d.x) / (2.0*PI) + 0.5, asin(clamp(d.y,-1.0,1.0)) / PI + 0.5);
        return texture2D(uEnv, uv).rgb;
      }
      void main(){
        vec3 n = normalize(vN);
        float f = 1.0 - abs(dot(n, normalize(vV)));
        float fres = 0.04 + 0.96 * pow(f, 5.0);
        float rim = pow(f, 3.0);
        float spec = pow(max(dot(n, normalize(vec3(-0.45,0.6,0.65))), 0.0), 80.0);
        float spec2 = pow(max(dot(n, normalize(vec3(0.6,-0.2,0.75))), 0.0), 24.0) * 0.3;
        vec3 wn = normalize(vWN) * (gl_FrontFacing ? 1.0 : -1.0);
        vec3 r = reflect(normalize(vWP - cameraPosition), wn);
        vec3 env = mix(vec3(1.0,0.9,0.85), pow(envAt(r), vec3(0.75)) * 1.08, uHasEnv);
        float floorGlow = smoothstep(-0.2, -1.0, n.y) * (1.0 - f) * 0.35 * uGlow;
        float refl = 0.03 + fres * 0.9;
        float a = 0.015 + refl*0.6 + rim*0.2 + spec*0.9 + spec2 + floorGlow;
        vec3 c = env * (0.9 + rim*0.4);
        c = mix(c, vec3(1.0), clamp(spec*1.2 + spec2, 0.0, 1.0));
        c = mix(c, vec3(1.0,0.66,0.36), floorGlow*2.0);
        gl_FragColor = vec4(c, clamp(a, 0.0, 0.95));
      }`
  });

function setOpacity(m, v) {
  if (m) m.material.opacity = v;
}

function Glow({ position, scale, opacity = 0.5, refCb }) {
  return (
    <mesh ref={refCb} position={position} scale={scale} renderOrder={-1}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={glowTex()} transparent depthWrite={false} opacity={opacity} />
    </mesh>
  );
}

/* ---------------- the Aurlynn hero model (public/models/aurlynn-hero.glb) ---------------- */
const HERO_URL = "/models/aurlynn-hero.glb";
const ENV_URL = "/howitworks/env.webp"; // 256x128: a tiny reflection map keeps PMREM + upload cheap

/**
 * Reference: sphere r = 0.97, with two flat halo rings (r 1.15 at the equator,
 * r 0.92 just under the sphere) seen nearly edge-on. The pivots only spin
 * about Y, so tilting FloatRoot (not animated in rotation) keeps them flat.
 */
function flattenRings(scene) {
  const root = scene.getObjectByName("FloatRoot");
  if (!root) return;
  const k = 1.17; // sphere 0.85 * 0.98 * 1.17 = 0.97
  root.scale.setScalar(k);
  root.rotation.x = 0.13;
  const unit = 0.98 * k;
  const t0 = scene.getObjectByName("RingTilt_0");
  const t1 = scene.getObjectByName("RingTilt_1");
  if (t0) {
    t0.quaternion.identity();
    t0.scale.setScalar(1.15 / (1.307 * unit));
    t0.position.set(0, -0.03 / unit, 0);
  }
  if (t1) {
    t1.quaternion.identity();
    t1.scale.setScalar(0.92 / (1.607 * unit));
    t1.position.set(0, -0.88 / unit, 0);
  }
}

/**
 * One-time setup of the cached glTF scene: swap materials for ones tuned to the
 * light card, tilt the platform toward the camera, and move the waveform bars
 * into their own rig so they can run from the caller's phone to the platform.
 * Animation tracks bind by node name, so re-parenting inside the root is safe.
 */
function prepareHero(scene) {
  if (scene.userData.hiw) return scene.userData.hiw;
  const mats = {
    glass: glassMat(),
    metal: new MeshStandardMaterial({ color: "#2a1f1a", metalness: 0.85, roughness: 0.2, envMapIntensity: 1.6 }),
    logo: new MeshStandardMaterial({ color: "#fff1e0", emissive: "#ff7a1a", emissiveIntensity: 1.1, roughness: 0.2, toneMapped: false }),
    wave: new MeshBasicMaterial({ color: "#ffe6b0", transparent: true, toneMapped: false }),
    waveGlow: new MeshBasicMaterial({ color: "#ffb43a", transparent: true, opacity: 0.4, depthWrite: false, toneMapped: false }),
    waveRefl: new MeshBasicMaterial({ color: "#ffc968", transparent: true, opacity: 0.22, depthWrite: false, toneMapped: false }),
    ring: new MeshBasicMaterial({ color: "#ffd2ad", transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false })
  };
  const bars = [];
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const n = o.name;
    if (o.material?.name === "AH_Glass") {
      o.material = mats.glass;
      o.renderOrder = 3;
    } else if (o.material?.name === "AH_DarkMetal") o.material = mats.metal;
    else if (n.startsWith("Logo")) o.material = mats.logo;
    else if (n.startsWith("Bar") || n === "WaveLine") {
      o.material = mats.wave;
      bars.push(o);
    } else if (n.startsWith("Ring") || n.startsWith("Bead")) {
      o.material = mats.ring;
      o.renderOrder = 2;
    }
  });
  flattenRings(scene);
  // The chip, vents and rims come from the background photo, so the model's platform is not rendered.
  scene.getObjectByName("Platform")?.removeFromParent();
  const fx = { halo: [], lights: [] };
  // waveform rig: GLB bars span x -5..-1.8 at y 1; map that onto phone -> platform
  const from = P(918, 399, 0.2);
  const to = P(1200, 482, 0.2);
  const outer = new Group();
  outer.position.copy(from).add(to).multiplyScalar(0.5);
  outer.rotation.z = Math.atan2(to.y - from.y, to.x - from.x);
  outer.scale.set(from.distanceTo(to) / 3.2, 0.55, 1);
  const inner = new Group();
  inner.position.set(3.4, -1, 0);
  outer.add(inner);
  // golden glow halo + a reflection in the polished table, both driven by the bars' animated scale
  const refl = new Group();
  refl.position.set(outer.position.x, outer.position.y - 0.95, 0);
  refl.rotation.z = -outer.rotation.z;
  refl.scale.set(outer.scale.x, -outer.scale.y * 0.7, 1);
  const innerR = new Group();
  innerR.position.copy(inner.position);
  refl.add(innerR);
  bars.forEach((b) => {
    inner.add(b);
    b.scale.x = 0.55;
    b.visible = false; // the mixer still animates the node; the instanced mesh below draws it
  });
  // one instanced draw each for the halo and the reflection (was 2 meshes per bar)
  const unit = bars[0].geometry;
  const mkInst = (mat, parent, order) => {
    const im = new InstancedMesh(unit, mat, bars.length);
    im.frustumCulled = false;
    im.renderOrder = order;
    parent.add(im);
    return im;
  };
  const glowI = mkInst(mats.waveGlow, inner, 1);
  const reflI = mkInst(mats.waveRefl, innerR, 0);
  const coreI = mkInst(mats.wave, inner, 2);
  const mirrors = { bars, glowI, reflI, coreI, m: new Matrix4(), p: new Vector3(), q: new Quaternion(), sc: new Vector3() };
  const rig = new Group();
  rig.add(outer, refl);
  scene.userData.hiw = { mats, rig, fx, mirrors };
  return scene.userData.hiw;
}

function asEquirect(tex) {
  tex.mapping = EquirectangularReflectionMapping;
  tex.colorSpace = SRGBColorSpace;
}

function setEnv(mats, tex) {
  mats.glass.uniforms.uEnv.value = tex;
  mats.glass.uniforms.uHasEnv.value = tex ? 1 : 0;
}

/** Copy the animated bar heights into the two instanced meshes. */
function syncWave({ bars, glowI, reflI, coreI, m, p, q, sc }) {
  for (let i = 0; i < bars.length; i++) {
    const b = bars[i];
    p.copy(b.position);
    sc.set(2.4, b.scale.y * 1.04, 1);
    glowI.setMatrixAt(i, m.compose(p, q, sc));
    sc.set(0.55, b.scale.y, 1);
    reflI.setMatrixAt(i, m.compose(p, q, sc));
    coreI.setMatrixAt(i, m.compose(p, q, sc));
  }
  glowI.instanceMatrix.needsUpdate = true;
  reflI.instanceMatrix.needsUpdate = true;
  coreI.instanceMatrix.needsUpdate = true;
}

function tune(mats, mixer, e, fx, mirrors) {
  syncWave(mirrors);
  mats.waveGlow.opacity = 0.16 + e[0] * 0.2;
  mats.waveRefl.opacity = 0.12 + e[0] * 0.14;
  const k = 0.55 + e[1] * 0.6;
  fx.halo.forEach((m) => (m.material.opacity = m.userData.base * k));
  fx.lights.forEach((l) => (l.intensity = l.userData.base * k));
  mats.glass.uniforms.uGlow.value = e[3];
  mats.logo.emissiveIntensity = 0.75 + e[3] * 0.6;
  mats.wave.opacity = 0.55 + e[0] * 0.45;
  mixer.timeScale = 0.7 + e[0] * 0.5;
}

function HeroModel({ energy, env, onReady }) {
  const root = useRef(null);
  const glows = useRef([]);
  const { scene, animations } = useGLTF(HERO_URL);
  const { mats, rig, fx, mirrors } = useMemo(() => prepareHero(scene), [scene]);
  const { actions, mixer } = useAnimations(animations, root);
  useEffect(() => setEnv(mats, env), [mats, env]);
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
    return () => cancelAnimationFrame(id);
  }, [onReady]);
  useEffect(() => {
    const list = Object.values(actions);
    list.forEach((a) => a?.reset().play());
    return () => list.forEach((a) => a?.stop());
  }, [actions]);
  useFrame(() => {
    const e = energy.current;
    tune(mats, mixer, e, fx, mirrors);
    glows.current.forEach((m) => setOpacity(m, 0.6 * (0.5 + e[3] * 0.7)));
  });
  return (
    <group ref={root}>
      {/* platform + floating sphere: base sits on the table, sphere hovers above */}
      <group position={[0.93, -1.43, 0]} scale={0.93}>
        <primitive object={scene} />
        <Glow refCb={(el) => (glows.current[0] = el)} position={[0, 2.35, -0.9]} scale={[1.7, 1.3, 1]} />
      </group>
      <primitive object={rig} />
    </group>
  );
}
useGLTF.preload(HERO_URL);

/* ---------------- audio waveforms + light trails ---------------- */
const gauss = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s));

function Wave({ curve, count, peaks, energy, idx, speed = 1 }) {
  const core = useRef(null);
  const glow = useRef(null);
  const dummy = useMemo(() => new Object3D(), []);
  const pts = useMemo(() => curve.getSpacedPoints(count - 1), [curve, count]);
  const line = useMemo(() => curve.getPoints(48), [curve]);
  useFrame((s) => {
    const t = s.clock.elapsedTime * speed;
    const e = energy.current[idx];
    for (let i = 0; i < count; i++) {
      const u = i / (count - 1);
      let env = 0.02;
      for (const [m, sd, a] of peaks) env += a * gauss(u, m, sd);
      const j = 0.35 + 0.65 * Math.abs(Math.sin(t * 6.3 + i * 2.17) * Math.cos(t * 2.1 + i * 0.73));
      const h = Math.max(0.02, env * j * (0.35 + e * 0.9));
      dummy.position.copy(pts[i]);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      core.current.setMatrixAt(i, dummy.matrix);
      dummy.scale.set(1, h * 1.08 + 0.03, 1);
      dummy.updateMatrix();
      glow.current.setMatrixAt(i, dummy.matrix);
    }
    core.current.instanceMatrix.needsUpdate = true;
    glow.current.instanceMatrix.needsUpdate = true;
    glow.current.material.opacity = 0.18 + e * 0.3;
  });
  return (
    <group>
      <Line points={line} color={ORANGE} lineWidth={5} transparent opacity={0.28} />
      <Line points={line} color={CORE} lineWidth={1.3} transparent opacity={0.95} />
      <instancedMesh ref={glow} args={[null, null, count]} frustumCulled={false}>
        <planeGeometry args={[0.045, 1]} />
        <meshBasicMaterial color={ORANGE} transparent depthWrite={false} toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={core} args={[null, null, count]} frustumCulled={false}>
        <planeGeometry args={[0.014, 1]} />
        <meshBasicMaterial color={CORE} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/** A light pulse that runs along a trail. */
function Pulse({ curve, energy, idx, speed = 0.45 }) {
  const m = useRef(null);
  const v = useMemo(() => new Vector3(), []);
  useFrame((s) => {
    const u = (s.clock.elapsedTime * speed) % 1;
    curve.getPointAt(u, v);
    m.current.position.copy(v);
    m.current.material.opacity = Math.sin(u * Math.PI) * (0.4 + energy.current[idx] * 0.6);
  });
  return (
    <mesh ref={m} scale={[0.5, 0.22, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={glowTex()} transparent depthWrite={false} />
    </mesh>
  );
}

const AGENT_WAVE = new QuadraticBezierCurve3(P(1436, 490, 0.2), P(1500, 478, 0.2), P(1548, 428, 0.2));
const TABLE_TRAIL = new QuadraticBezierCurve3(P(850, 592, 0.1), P(1010, 570, 0.1), P(1128, 562, 0.1));

function TableTrail({ energy }) {
  const pts = useMemo(() => TABLE_TRAIL.getPoints(40), []);
  return (
    <group>
      <Line points={pts} color={ORANGE} lineWidth={6} transparent opacity={0.22} />
      <Line points={pts} color={HOT} lineWidth={1.4} transparent opacity={0.85} />
      <Pulse curve={TABLE_TRAIL} energy={energy} idx={0} />
    </group>
  );
}

/* ---------------- world ---------------- */
function World({ step, onReady }) {
  // the room photo doubles as the reflection map, so reflections match the backdrop
  const env = useTexture(ENV_URL, asEquirect);
  const energy = useRef([...TARGETS[0]]);
  useFrame((s, dt) => {
    const tg = TARGETS[step.current] ?? TARGETS[0];
    const k = 1 - Math.exp(-dt * 3);
    for (let i = 0; i < 4; i++) energy.current[i] += (tg[i] - energy.current[i]) * k;
    const cam = s.camera;
    cam.position.x += (s.pointer.x * 0.3 - cam.position.x) * 0.04;
    cam.position.y += (s.pointer.y * 0.18 - cam.position.y) * 0.04;
    cam.lookAt(0, 0, 0);
  });
  return (
    <>
      <Environment map={env} environmentIntensity={0.9} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[-3, 5, 4]} intensity={1.4} color="#fff0e0" />
      <TableTrail energy={energy} />
      <Wave curve={AGENT_WAVE} count={46} speed={1.25} energy={energy} idx={2} peaks={[[0.55, 0.16, 0.55]]} />
      <HeroModel energy={energy} env={env} onReady={onReady} />
    </>
  );
}

/** Warm the browser cache so the canvas has everything the moment it mounts. */
export function prefetchCallScene() {
  [HERO_URL, ENV_URL].forEach((u) => fetch(u).catch(() => {}));
}

export default function CallScene3D({ step, dpr = 1.5, running = true, onReady }) {
  return (
    <Canvas
      frameloop={running ? "always" : "demand"}
      dpr={[1, Math.min(dpr, 1.75)]}
      camera={{ position: [0, 0, CAM_Z], fov: FOV, near: 1, far: 80 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
    >
      <World step={step} onReady={onReady} />
    </Canvas>
  );
}
