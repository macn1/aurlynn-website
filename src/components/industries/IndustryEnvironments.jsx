"use client";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, MeshReflectorMaterial, useGLTF } from "@react-three/drei";
import {
  AdditiveBlending,
  CanvasTexture,
  MathUtils,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Shape,
  SRGBColorSpace
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { LiveScreen, Tag } from "./industryUI";
const cache = /* @__PURE__ */ new Map();
function geo(key, make) {
  let g = cache.get(key);
  if (!g) {
    g = make();
    cache.set(key, g);
  }
  return g;
}
const rbox = (w, h, d, r) => {
  const rad = Math.max(1e-3, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3));
  return geo(`b${w}_${h}_${d}_${rad}`, () => new RoundedBoxGeometry(w, h, d, 3, rad));
};
function B({ s, p, r, c, rad = 0.02, rough = 0.7, metal = 0, cast = true, recv = true, glow, opacity, env = 1, children }) {
  return <mesh geometry={rbox(s[0], s[1], s[2], rad)} position={p} rotation={r} castShadow={cast && !glow} receiveShadow={recv}>
      {glow ? <meshBasicMaterial color={c} toneMapped={false} /> : <meshStandardMaterial color={c} roughness={rough} metalness={metal} envMapIntensity={env} transparent={opacity !== void 0} opacity={opacity ?? 1} />}
      {children}
    </mesh>;
}
function Glass({ s, p, r, tint = "#a9c4cf", opacity = 0.28 }) {
  return <mesh geometry={rbox(s[0], s[1], s[2], 0.01)} position={p} rotation={r}>
      <meshPhysicalMaterial color={tint} roughness={0.04} metalness={0.1} clearcoat={1} transparent opacity={opacity} envMapIntensity={1.8} depthWrite={false} />
    </mesh>;
}
const LEAF = ["#5f8a45", "#78a257", "#4d7a3c", "#8db563"];
function Tree({ p, h = 3.4, r = 1.2, color = "#6b8556" }) {
  const blobs = useMemo(() => Array.from({ length: 11 }, (_, i) => {
    const a = i * 2.399;
    const k = 0.45 + ((i * 37) % 10) / 22;
    const ring = i === 0 ? 0 : 0.35 + ((i * 13) % 7) / 9;
    return [Math.cos(a) * r * ring, h * (0.72 + ((i * 17) % 9) / 24) + (i % 3) * 0.12, Math.sin(a) * r * ring, k, LEAF[i % 4]];
  }), [h, r]);
  return <group position={p}>
      <mesh position={[0, h * 0.34, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.17, h * 0.68, 10]} />
        <meshStandardMaterial color="#6b5440" roughness={1} />
      </mesh>
      {[[0.28, 0.55, 0.5], [-0.3, 0.62, -0.4]].map(([x, y, z], i) => <mesh key={i} position={[x * r * 0.5, h * y, z * r * 0.3]} rotation={[z * 0.9, 0, -x * 1.6]} castShadow>
          <cylinderGeometry args={[0.03, 0.06, h * 0.34, 6]} />
          <meshStandardMaterial color="#6b5440" roughness={1} />
        </mesh>)}
      {blobs.map(([x, y, z, k, c], i) => <mesh key={i} position={[x, y, z]} scale={[r * k, r * k * 0.8, r * k]} castShadow receiveShadow>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={i % 2 ? c : color} roughness={0.9} flatShading />
        </mesh>)}
    </group>;
}
function Cypress({ p, h = 3.4 }) {
  return <group position={p}>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, h * (0.2 + i * 0.2), 0]} scale={[0.5 - i * 0.07, h * 0.2, 0.5 - i * 0.07]} castShadow>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={["#4a6b3f", "#56794a", "#4a6b3f", "#5f8552"][i]} roughness={0.95} flatShading />
        </mesh>)}
    </group>;
}
function Bush({ p, s = 1, color = "#5b8446" }) {
  return <group position={p} scale={s}>
      {[[0, 0.3, 0, 0.45], [0.38, 0.24, 0.1, 0.34], [-0.36, 0.22, -0.06, 0.32]].map(([x, y, z, k], i) => <mesh key={i} position={[x, y, z]} scale={k} castShadow>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={i === 1 ? "#6f9a52" : color} roughness={0.95} flatShading />
        </mesh>)}
    </group>;
}
function Plant({ p, h = 1.4, color = "#4d7a4f" }) {
  return <group position={p}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.2, 0.5, 24]} />
        <meshStandardMaterial color="#efe4d4" roughness={0.5} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => {
    const a = i / 9 * Math.PI * 2;
    return <mesh key={i} position={[Math.cos(a) * 0.2, 0.5 + h * 0.42, Math.sin(a) * 0.2]} rotation={[Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5]} scale={[0.15, h * 0.55, 0.07]} castShadow>
            <sphereGeometry args={[1, 12, 10]} />
            <meshStandardMaterial color={i % 2 ? color : "#6a9a58"} roughness={0.6} />
          </mesh>;
  })}
    </group>;
}
function Sky({ top = "#cfe0ee", bottom = "#f6efe6" }) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 4;
    c.height = 256;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, top);
    g.addColorStop(1, bottom);
    x.fillStyle = g;
    x.fillRect(0, 0, 4, 256);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return t;
  }, [top, bottom]);
  useEffect(() => () => tex.dispose(), [tex]);
  return <mesh position={[0, 14, -42]}>
      <planeGeometry args={[220, 70]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>;
}
function Fogger({ color, near, far }) {
  return <fog attach="fog" args={[color, near, far]} />;
}
function Rig({ from, to, look, fov, animate, intro = 2.6 }) {
  const t0 = useRef(null);
  useFrame(({ clock, camera, pointer }) => {
    const cam = camera;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    if (t0.current === null) t0.current = clock.elapsedTime;
    const t = animate ? clock.elapsedTime - t0.current : 99;
    const u = MathUtils.clamp(t / intro, 0, 1);
    const k = 1 - Math.pow(1 - u, 3);
    const sway = animate ? Math.sin(clock.elapsedTime * 0.22) * 0.35 : 0;
    cam.position.set(MathUtils.lerp(from[0], to[0], k) + sway + pointer.x * 0.25, MathUtils.lerp(from[1], to[1], k) + pointer.y * 0.12, MathUtils.lerp(from[2], to[2], k));
    cam.lookAt(look[0], look[1], look[2]);
  });
  return null;
}
function Sun({ pos, color = "#fff1dc", intensity = 2, lite, extent = 14 }) {
  return <directionalLight
    position={pos}
    intensity={intensity}
    color={color}
    castShadow={!lite}
    shadow-mapSize={[lite ? 1024 : 2048, lite ? 1024 : 2048]}
    shadow-camera-left={-extent}
    shadow-camera-right={extent}
    shadow-camera-top={extent * 0.7}
    shadow-camera-bottom={-extent * 0.7}
    shadow-camera-near={1}
    shadow-camera-far={60}
    shadow-bias={-5e-4}
    shadow-normalBias={0.04}
  />;
}
function Floor({ color, lite, size = [60, 40], mirror = 0.5, y = 0 }) {
  return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow>
      <planeGeometry args={size} />
      {lite ? <meshStandardMaterial color={color} roughness={0.35} metalness={0.15} /> : <MeshReflectorMaterial color={color} roughness={0.85} metalness={0.1} blur={[380, 100]} mixBlur={1} mixStrength={1.1} mirror={mirror} resolution={512} depthScale={0.8} minDepthThreshold={0.4} maxDepthThreshold={1.2} />}
    </mesh>;
}
const CAR_URL = "/models/car.glb";
useGLTF.setDecoderPath("/draco/");
useGLTF.preload(CAR_URL);
function Car() {
  const { scene } = useGLTF(CAR_URL);
  const model = useMemo(() => {
    const root = scene.clone(true);
    const paint = new MeshPhysicalMaterial({ color: "#d9d6d1", metalness: 0.75, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.2, sheen: 0.4, sheenColor: "#fff0dc" });
    const glass = new MeshPhysicalMaterial({ color: "#0d141b", metalness: 0.2, roughness: 0.04, transparent: true, opacity: 0.62, envMapIntensity: 2.2, clearcoat: 1, depthWrite: false });
    const rubber = new MeshStandardMaterial({ color: "#161617", roughness: 0.92, metalness: 0 });
    const rim = new MeshStandardMaterial({ color: "#e6e3de", roughness: 0.2, metalness: 1, envMapIntensity: 2 });
    root.traverse((o) => {
      const m = o;
      if (!m.isMesh) return;
      m.castShadow = true;
      m.receiveShadow = true;
      const n = (m.name || "").toLowerCase();
      const mn = (m.material.name || "").toLowerCase();
      if (mn === "body_color" || n === "body") m.material = paint;
      else if (mn.includes("glass") && !mn.includes("taillight") && !mn.includes("projector")) {
        m.material = glass;
        m.castShadow = false;
      } else if (mn === "tires" || n === "tire") m.material = rubber;
      else if (n.startsWith("rim") || n === "wheel") m.material = rim;
      else {
        const mat = m.material;
        if (mat && "envMapIntensity" in mat) mat.envMapIntensity = 1.6;
      }
    });
    return root;
  }, [scene]);
  return <primitive object={model} />;
}
/* ---- sunlit-showroom dressing (look and feel only; the scene's content is unchanged) ---- */
const glowTex = (stops, size = 256) => {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => r.addColorStop(o, col));
  g.fillStyle = r;
  g.fillRect(0, 0, size, size);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
};
function FloorRings({ animate, center = [-0.6, 0.2, -0.4], k = 1 }) {
  const refs = useRef([]);
  const soft = useMemo(() => glowTex([[0, "rgba(255,170,60,0)"], [0.8, "rgba(255,170,60,0)"], [0.9, "rgba(255,170,60,.5)"], [0.95, "rgba(255,205,130,.85)"], [1, "rgba(255,170,60,0)"]], 512), []);
  useEffect(() => () => soft.dispose(), [soft]);
  useFrame(({ clock }) => {
    if (!animate) return;
    refs.current.forEach((m, i) => {
      if (m) m.material.opacity = 0.55 + 0.3 * Math.sin(clock.elapsedTime * 0.9 + i * 1.3);
    });
  });
  const rings = [[4.4, 0.012], [5.8, 0.009], [7.4, 0.007]];
  return <group position={[center[0], 0.012, center[2]]} scale={k}>
      {rings.map(([r, t], i) => <group key={r}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={3}>
            <ringGeometry args={[r - t, r + t, 160]} />
            <meshBasicMaterial color={i === 0 ? "#fff0d6" : "#ffcf8e"} toneMapped={false} transparent opacity={0.95} />
          </mesh>
          <mesh ref={(el) => (refs.current[i] = el)} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
            <planeGeometry args={[r * 2 + 1.6, r * 2 + 1.6]} />
            <meshBasicMaterial map={soft} transparent depthWrite={false} blending={AdditiveBlending} toneMapped={false} opacity={0.7} />
          </mesh>
        </group>)}
    </group>;
}
function Shafts() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 256;
    const g = c.getContext("2d");
    const l = g.createLinearGradient(0, 0, 0, 256);
    l.addColorStop(0, "rgba(255,226,180,.6)");
    l.addColorStop(1, "rgba(255,226,180,0)");
    g.fillStyle = l;
    g.fillRect(0, 0, 64, 256);
    g.globalCompositeOperation = "destination-in";
    const h = g.createLinearGradient(0, 0, 64, 0);
    h.addColorStop(0, "rgba(0,0,0,0)");
    h.addColorStop(0.5, "rgba(0,0,0,1)");
    h.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = h;
    g.fillRect(0, 0, 64, 256);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return [[-8, 5.4, -5.6, 3.2, 12, 0.5], [-3.6, 5.4, -5.8, 2.2, 12, 0.5], [1, 5.4, -6, 3.4, 12, 0.45]].map(([x, y, z, w, h, rz], i) => <mesh key={i} position={[x, y, z]} rotation={[0, 0, rz]} renderOrder={4}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} blending={AdditiveBlending} toneMapped={false} opacity={0.5} />
      </mesh>);
}
function BookScreen() {
  const tex = useMemo(() => {
    const W = 512;
    const H = 320;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d");
    g.fillStyle = "#1d1814";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#efeae3";
    g.beginPath();
    g.roundRect(28, 24, W - 56, 150, 12);
    g.fill();
    g.fillStyle = "#cfcac3";
    g.beginPath();
    g.moveTo(120, 136);
    g.quadraticCurveTo(136, 88, 200, 80);
    g.quadraticCurveTo(264, 72, 304, 94);
    g.quadraticCurveTo(360, 102, 384, 136);
    g.closePath();
    g.fill();
    const b = g.createLinearGradient(0, 200, 0, 290);
    b.addColorStop(0, "#ffb347");
    b.addColorStop(1, "#f08a1c");
    g.shadowColor = "rgba(255,160,50,.9)";
    g.shadowBlur = 24;
    g.fillStyle = b;
    g.beginPath();
    g.roundRect(48, 204, W - 96, 78, 22);
    g.fill();
    g.shadowBlur = 0;
    g.fillStyle = "#2b1a08";
    g.font = "600 36px Inter, system-ui, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("Book Test Drive", W / 2, 244);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return <mesh>
      <planeGeometry args={[0.86, 0.54]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>;
}
function Warm({ lite, animate, sun = [-5, 8, 7], extent = 14, fog = [22, 50], skyTop = "#f6e6d6", skyBottom = "#fdf1e4", fogColor = "#f6e8da", rings, ringAt, ringK = 1, shafts = true, intensity = 2.2 }) {
  return <>
      <Sky top={skyTop} bottom={skyBottom} />
      <Fogger color={fogColor} near={fog[0]} far={fog[1]} />
      <hemisphereLight args={["#fff4e4", "#f0dcc6", 1.1]} />
      <Sun pos={sun} color="#ffeacb" intensity={intensity} lite={lite} extent={extent} />
      {shafts && <Shafts />}
      {rings && <FloorRings animate={animate} center={ringAt} k={ringK} />}
    </>;
}
function AutomotiveScene({ animate, lite }) {
  const car = useRef(null);
  useFrame(({ clock }) => {
    if (car.current && animate) car.current.rotation.y = -0.6 + Math.sin(clock.elapsedTime * 0.3) * 0.06;
  });
  const mullions = useMemo(() => Array.from({ length: 12 }, (_, i) => -16.2 + i * 1.65), []);
  const CHAMP = "#ffc46b";
  return <>
      <Rig from={[-3, 2.9, 12.6]} to={[-0.4, 2.2, 8.8]} look={[1.4, 1.65, -2.4]} fov={34} animate={animate} />
      <Sky top="#f6e6d6" bottom="#fdf1e4" />
      <Fogger color="#f6e8da" near={22} far={50} />
      <hemisphereLight args={["#fff4e4", "#f0dcc6", 1.1]} />
      <Sun pos={[-5, 8, 7]} color="#ffeacb" intensity={1.9} lite={lite} extent={13} />
      <spotLight position={[-0.6, 6.4, 2]} angle={0.5} penumbra={1} intensity={60} color="#fff0d8" castShadow={false} target-position={[-0.6, 0, -0.4]} />
      <pointLight position={[-0.6, 0.5, -0.4]} intensity={5} distance={9} color="#ff9b3d" />
      <Shafts />

      <Floor color="#f3e7da" lite={lite} mirror={0.85} />
      <FloorRings animate={animate} />

      {
    /* exterior: paving and soft trees seen through the glass */
  }
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -19]}>
        <planeGeometry args={[90, 26]} />
        <meshStandardMaterial color="#ead9c2" roughness={1} />
      </mesh>
      {[
    [-13, 0, -15],
    [-8.5, 0, -18],
    [-4.5, 0, -16],
    [-0.5, 0, -19]
  ].map((p, i) => <Tree key={i} p={p} h={3.4 + i % 2 * 0.8} r={1.1} color={i % 2 ? "#a3b58e" : "#9bb086"} />)}

      {
    /* shell: floor-to-ceiling glazing on the left, plaster feature wall on the right */
  }
      <Glass s={[18.6, 5.6, 0.06]} p={[-7.6, 2.95, -6.3]} tint="#f6e1c4" opacity={0.14} />
      {mullions.map((x, i) => <B key={i} s={[0.07, 5.7, 0.14]} p={[x, 2.95, -6.3]} c="#cdb79c" metal={0.5} rough={0.35} cast={false} />)}
      <B s={[18.8, 0.14, 0.2]} p={[-7.6, 5.78, -6.3]} c="#cdb79c" metal={0.5} rough={0.35} />
      <B s={[18.8, 0.18, 0.3]} p={[-7.6, 0.09, -6.3]} c="#cdb79c" metal={0.5} rough={0.35} />
      <B s={[12, 7, 0.4]} p={[7.9, 3.5, -6.4]} c="#f3e5d4" rough={0.85} />
      <B s={[5.2, 4.2, 0.08]} p={[5.8, 3.2, -6.15]} c="#e9d6bd" rough={0.8} />
      <B s={[0.05, 4.4, 0.05]} p={[3.1, 3.2, -6.1]} c={CHAMP} glow />
      {
    /* ceiling with recessed light strips */
  }
      <B s={[40, 0.4, 24]} p={[0, 7, 4]} c="#fbf1e4" rough={0.9} />
      {[-9, -5.4, -1.8, 1.8, 5.4, 9].map((x, i) => <B key={i} s={[0.14, 0.05, 11]} p={[x, 6.78, -0.5]} c="#ffffff" glow />)}
      <B s={[40, 0.08, 0.08]} p={[0, 6.7, -6]} c={CHAMP} glow />

      {
    /* display platform with the car */
  }
      <mesh position={[-0.6, 0.09, -0.4]} receiveShadow castShadow>
        <cylinderGeometry args={[3.2, 3.3, 0.18, 96]} />
        <meshStandardMaterial color="#f7efe5" roughness={0.18} metalness={0.25} envMapIntensity={1.5} />
      </mesh>
      <mesh position={[-0.6, 0.185, -0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.95, 3, 96]} />
        <meshBasicMaterial color={CHAMP} toneMapped={false} />
      </mesh>
      <group ref={car} position={[-0.6, 0.18, -0.4]} rotation={[0, -0.6, 0]}>
        <group rotation={[0, -Math.PI / 2, 0]} scale={1.04}>
          <Suspense fallback={null}>
            <Car />
          </Suspense>
        </group>
      </group>
      <ContactShadows position={[-0.6, 0.19, -0.4]} opacity={0.5} blur={2.6} scale={9} far={1.6} resolution={512} frames={1} color="#3a342c" />
      <Tag industry="automotive" position={[-0.6, 3, -0.4]} />

      {
    /* reception console under the live-call display */
  }
      <B s={[6.2, 1, 1.1]} p={[6, 0.5, -4.6]} c="#f8f6f1" rad={0.1} rough={0.35} />
      <B s={[6.5, 0.07, 1.4]} p={[6, 1.04, -4.6]} c="#cdbb97" rad={0.03} rough={0.3} metal={0.3} />
      <B s={[5.9, 0.05, 0.03]} p={[6, 0.3, -4.03]} c="#f4e6c8" glow />
      <LiveScreen industry="automotive" animate={animate} w={4.7} position={[5.8, 3.45, -6.1]} />
      <Plant p={[2.6, 0, -5.4]} h={2} />
      <Plant p={[9.6, 0, -5.4]} h={1.7} color="#56765a" />

      {
    /* vehicle information stand */
  }
      <B s={[0.1, 1.2, 0.1]} p={[2.9, 0.6, 1.2]} c="#b9b3a8" metal={0.6} rough={0.35} />
      <B s={[0.9, 0.56, 0.05]} p={[2.9, 1.35, 1.2]} r={[-0.25, -0.5, 0]} c="#fbf8f2" rough={0.4} />
      <B s={[0.7, 0.03, 0.02]} p={[2.9, 1.3, 1.23]} r={[-0.25, -0.5, 0]} c={CHAMP} glow />
      <group position={[2.9, 1.37, 1.235]} rotation={[-0.25, -0.5, 0]}>
        <BookScreen />
      </group>

      {
    /* waiting lounge */
  }
      {[
    [-5.6, 0.6],
    [-4, 1.9]
  ].map(([x, z], i) => <group key={i} position={[x, 0, z]} rotation={[0, 0.55 - i * 0.25, 0]}>
          <B s={[1.1, 0.38, 0.95]} p={[0, 0.34, 0]} c="#c9b8a0" rad={0.12} rough={0.9} />
          <B s={[1.1, 0.6, 0.22]} p={[0, 0.72, -0.4]} c="#c9b8a0" rad={0.1} rough={0.9} />
          {[-0.45, 0.45].map((lx) => <B key={lx} s={[0.05, 0.16, 0.05]} p={[lx, 0.08, 0.38]} c="#2a2a2a" metal={0.6} />)}
        </group>)}
      <mesh position={[-4.9, 0.22, 1.4]} castShadow>
        <cylinderGeometry args={[0.42, 0.42, 0.06, 40]} />
        <meshStandardMaterial color="#f5f3ee" roughness={0.3} />
      </mesh>
      <mesh position={[-4.9, 0.1, 1.4]}>
        <cylinderGeometry args={[0.05, 0.12, 0.2, 20]} />
        <meshStandardMaterial color="#cfcfcc" metalness={0.6} roughness={0.3} />
      </mesh>
      <Plant p={[-7.2, 0, -4.8]} h={2.2} />
    </>;
}
function RealEstateScene({ animate, lite }) {
  const slats = useMemo(() => Array.from({ length: 32 }, (_, i) => -2 + i * 0.2), []);
  return <>
      <Rig from={[-1, 4.2, 16]} to={[1.4, 3, 12.2]} look={[1.6, 1.9, -0.6]} fov={32} animate={animate} />
      <Warm lite={lite} animate={animate} sun={[9, 8, 7]} fog={[26, 64]} shafts={false} skyTop="#f3dcc6" skyBottom="#fdeedd" intensity={2.8} />

      {
    /* ground, terrace, pool */
  }
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[90, 60]} />
        <meshStandardMaterial color="#cdd1a6" roughness={1} />
      </mesh>
      <B s={[13, 0.1, 6]} p={[0.8, 0.05, 0.2]} c="#e6e0d5" rough={0.9} />
      <B s={[6.8, 0.12, 3.6]} p={[-2.6, 0.06, 2.6]} c="#f0ebe2" rough={0.8} />
      <mesh position={[-2.6, 0.125, 2.6]} receiveShadow>
        <boxGeometry args={[6.2, 0.02, 3]} />
        <meshPhysicalMaterial color="#7fc3cd" roughness={0.04} metalness={0.15} clearcoat={1} envMapIntensity={2} />
      </mesh>
      {[-1, 1].map((k) => <B key={k} s={[0.7, 0.12, 1.8]} p={[-2.6 + k * 1.1, 0.16, 4.8]} c="#f4f1ea" rad={0.04} />)}

      {
    /* house: ground floor, cantilevered upper volume, roofs */
  }
      <B s={[9.2, 2.5, 4.4]} p={[-0.2, 1.3, -3]} c="#f3f0ea" rough={0.85} />
      <B s={[6.6, 1.7, 3.8]} p={[1.4, 3.35, -3.2]} c="#f3f0ea" rough={0.85} />
      <B s={[10, 0.2, 5.2]} p={[-0.2, 2.62, -3]} c="#2f2e2c" rough={0.5} metal={0.3} />
      <B s={[7.2, 0.2, 4.5]} p={[1.4, 4.28, -3.2]} c="#2f2e2c" rough={0.5} metal={0.3} />
      {
    /* timber slat cladding on the upper volume */
  }
      <B s={[2.6, 1.4, 0.06]} p={[-1.4, 3.35, -1.27]} c="#9a7550" rough={0.7} />
      {slats.slice(0, 13).map((x, i) => <B key={i} s={[0.05, 1.4, 0.04]} p={[-2.6 + i * 0.2, 3.35, -1.22]} c="#6f5238" rough={0.8} cast={false} />)}
      <Glass s={[3.8, 1.3, 0.06]} p={[2.4, 3.35, -1.28]} tint="#6f8d9a" opacity={0.4} />
      <B s={[3.8, 1.3, 0.02]} p={[2.4, 3.35, -1.6]} c="#f3c98f" glow />
      {
    /* ground-floor glazing with a lit interior */
  }
      <Glass s={[6.2, 2.1, 0.06]} p={[-1.6, 1.25, -0.82]} tint="#6f8d9a" opacity={0.4} />
      <B s={[6.2, 2.1, 0.02]} p={[-1.6, 1.25, -1.6]} c="#f3c98f" glow />
      <B s={[6.4, 0.1, 0.12]} p={[-1.6, 2.35, -0.8]} c="#2b2a29" metal={0.5} rough={0.4} />
      <B s={[6.4, 0.1, 0.12]} p={[-1.6, 0.18, -0.8]} c="#2b2a29" metal={0.5} rough={0.4} />
      {[-4.7, -3.1, -1.5, 0.1, 1.5].map((x) => <B key={x} s={[0.07, 2.1, 0.1]} p={[x, 1.25, -0.8]} c="#2b2a29" metal={0.5} rough={0.4} />)}
      <B s={[2.6, 0.5, 0.9]} p={[-2.2, 0.45, -1.3]} c="#c7b8a4" rad={0.1} />
      <B s={[2.6, 0.7, 0.2]} p={[-2.2, 0.85, -1.62]} c="#c7b8a4" rad={0.1} />
      {[-0.6, 0.6].map((x) => <mesh key={x} position={[x - 1.1, 2, -1.2]}>
          <sphereGeometry args={[0.12, 16, 12]} />
          <meshBasicMaterial color="#fff2d6" toneMapped={false} />
        </mesh>)}
      {
    /* entrance */
  }
      <B s={[1, 2.2, 0.1]} p={[3.4, 1.2, -0.84]} c="#2b2a29" rough={0.4} metal={0.5} />
      <B s={[3.2, 2.4, 0.5]} p={[3.4, 1.25, -1]} c="#e2dccf" rough={0.9} />
      <B s={[1.6, 0.1, 0.9]} p={[3.4, 0.1, -0.35]} c="#d6cfc2" />

      {
    /* landscape */
  }
      {[
    [-7.2, 0, -2.2],
    [-6.2, 0, -0.4],
    [7.2, 0, -1.6],
    [8.1, 0, 0.6],
    [6.4, 0, 1.8]
  ].map((p, i) => <Cypress key={i} p={p} h={3.6 + i % 3 * 0.5} />)}
      {[[-4.6, 4.6], [-0.6, 5.2], [3.2, 5.4], [-7.6, 1.6]].map(([x, z], i) => <Bush key={i} p={[x, 0, z]} s={1 + i % 2 * 0.3} />)}
      <Tree p={[-6.6, 0, 3.6]} h={3} r={1.1} color="#778f5c" />
      <Tree p={[5.6, 0, 4.2]} h={2.6} r={0.95} color="#6f8856" />

      {
    /* sales-gallery display */
  }
      <B s={[0.4, 1.3, 0.4]} p={[5.6, 0.65, 3]} c="#d9d3c7" rough={0.8} />
      <LiveScreen industry="real-estate" animate={animate} w={4.4} position={[5.6, 2.55, 3]} rotation={[0, -0.32, 0]} />
      <Tag industry="real-estate" position={[5.6, 4.5, 3]} />
    </>;
}
function HealthcareScene({ animate, lite }) {
  const slats = useMemo(() => Array.from({ length: 30 }, (_, i) => -8.4 + i * 0.24), []);
  return <>
      <Rig from={[-3, 2.8, 12.5]} to={[-0.4, 2.1, 9.4]} look={[1, 1.8, -2.5]} fov={34} animate={animate} />
      <Warm lite={lite} animate={animate} sun={[-4, 8, 6]} fog={[18, 40]} extent={12} rings ringAt={[-2.4, 0, 0.8]} ringK={0.75} />

      <Floor color="#f1e6d8" lite={lite} mirror={0.8} />
      {
    /* shell */
  }
      <B s={[34, 7, 0.4]} p={[0, 3.5, -6.4]} c="#f7efe4" rough={0.9} />
      <B s={[34, 0.4, 24]} p={[0, 6.9, 4]} c="#faf3e8" rough={0.9} />
      {[-6, -2.4, 1.2, 4.8].map((x, i) => <B key={i} s={[3.2, 0.06, 1.2]} p={[x, 6.65, -1.5]} c="#ffffff" glow />)}
      {
    /* warm timber feature wall with a medical mark */
  }
      <B s={[7.4, 5.2, 0.22]} p={[-5.2, 2.7, -6.1]} c="#caa77d" rough={0.6} />
      {slats.slice(0, 31).map((x, i) => <B key={i} s={[0.04, 5.2, 0.06]} p={[-8.7 + i * 0.24, 2.7, -5.96]} c="#a98259" rough={0.7} cast={false} />)}
      <B s={[0.95, 0.3, 0.06]} p={[-5.2, 4, -5.9]} c="#2bb59d" glow />
      <B s={[0.3, 0.95, 0.06]} p={[-5.2, 4, -5.9]} c="#2bb59d" glow />

      {
    /* reception desk */
  }
      <B s={[7, 1.1, 1.2]} p={[2.4, 0.55, -3.6]} c="#f8f9f8" rad={0.12} rough={0.35} />
      <B s={[7.3, 0.08, 1.5]} p={[2.4, 1.14, -3.6]} c="#d4d8d6" rad={0.04} rough={0.25} metal={0.2} />
      <B s={[6.8, 0.05, 0.03]} p={[2.4, 0.32, -2.98]} c="#d4f2ec" glow />
      {
    /* Aurlynn voice terminal on the desk */
  }
      <mesh position={[0.6, 1.3, -3.4]} castShadow>
        <cylinderGeometry args={[0.2, 0.22, 0.26, 40]} />
        <meshStandardMaterial color="#f2f2f0" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[0.6, 1.435, -3.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.12, 0.15, 48]} />
        <meshBasicMaterial color="#e0a56e" toneMapped={false} />
      </mesh>
      <B s={[0.5, 0.34, 0.04]} p={[3.4, 1.35, -3.5]} c="#1a1714" rad={0.02} metal={0.6} />
      {
    /* live appointments display */
  }
      <LiveScreen industry="healthcare" animate={animate} w={4.8} position={[3.6, 3.7, -6.05]} />
      <Tag industry="healthcare" position={[3.6, 6, -5.2]} />

      {
    /* waiting area */
  }
      {[
    [-3.4, 0.2],
    [-1.8, 1.4]
  ].map(([x, z], i) => <group key={i} position={[x, 0, z]} rotation={[0, 0.5 - i * 0.2, 0]}>
          <B s={[1.1, 0.38, 0.95]} p={[0, 0.34, 0]} c="#8fa89f" rad={0.12} rough={0.9} />
          <B s={[1.1, 0.6, 0.22]} p={[0, 0.72, -0.4]} c="#8fa89f" rad={0.1} rough={0.9} />
          {[-0.45, 0.45].map((lx) => <B key={lx} s={[0.05, 0.16, 0.05]} p={[lx, 0.08, 0.38]} c="#2a2a2a" metal={0.6} />)}
        </group>)}
      <mesh position={[-2.4, 0.22, 0.1]} castShadow>
        <cylinderGeometry args={[0.45, 0.45, 0.06, 40]} />
        <meshStandardMaterial color="#f5f5f3" roughness={0.3} />
      </mesh>
      <mesh position={[-2.4, 0.1, 0.1]}>
        <cylinderGeometry args={[0.05, 0.12, 0.2, 20]} />
        <meshStandardMaterial color="#cfcfcc" metalness={0.6} roughness={0.3} />
      </mesh>
      <Plant p={[-6.6, 0, -4.6]} h={2.2} />
      <Plant p={[7.4, 0, -4.8]} h={1.9} />
      <Plant p={[-0.4, 0, -5.2]} h={1.5} color="#56765a" />
      {
    /* glass partition */
  }
      <Glass s={[0.06, 3.4, 5]} p={[-7.8, 1.7, -1.8]} tint="#bfd6d4" opacity={0.22} />
      <B s={[0.1, 3.4, 0.1]} p={[-7.8, 1.7, 0.7]} c="#2a2a2a" metal={0.6} />
      <B s={[0.1, 3.4, 0.1]} p={[-7.8, 1.7, -4.3]} c="#2a2a2a" metal={0.6} />
    </>;
}
function EducationScene({ animate, lite }) {
  const winRows = [1.4, 3.2];
  return <>
      <Rig from={[-1, 4.6, 24]} to={[0.8, 3, 17.2]} look={[1.4, 2.7, 0]} fov={34} animate={animate} />
      <Warm lite={lite} animate={animate} sun={[8, 12, 9]} fog={[32, 80]} extent={18} shafts={false} skyTop="#f3dcc6" skyBottom="#fdeedd" />

      {
    /* campus ground */
  }
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 70]} />
        <meshStandardMaterial color="#c8cf9f" roughness={1} />
      </mesh>
      <B s={[16, 0.06, 7]} p={[0, 0.03, 1.4]} c="#e2d9ca" rough={0.9} />
      <B s={[3.4, 0.05, 18]} p={[0, 0.04, 10]} c="#e6dece" rough={0.9} />

      {
    /* central hall */
  }
      <B s={[9, 6.4, 4.4]} p={[0, 3.2, -4.4]} c="#ebe3d4" rough={0.9} />
      <B s={[10.4, 0.5, 5.4]} p={[0, 6.5, -3.9]} c="#f1eadd" rough={0.8} />
      <mesh position={[0, 6.75, -1.4]} castShadow>
        <extrudeGeometry args={[(() => {
    const s = new Shape();
    s.moveTo(-5.2, 0);
    s.lineTo(5.2, 0);
    s.lineTo(0, 1.7);
    s.lineTo(-5.2, 0);
    return s;
  })(), { depth: 0.6, bevelEnabled: false }]} />
        <meshStandardMaterial color="#f1eadd" roughness={0.8} />
      </mesh>
      {
    /* portico columns */
  }
      {[-3.6, -2.16, -0.72, 0.72, 2.16, 3.6].map((x, i) => <group key={i} position={[x, 0, -1.1]}>
          <B s={[0.8, 0.3, 0.8]} p={[0, 0.35, 0]} c="#f6f0e4" />
          <mesh position={[0, 3, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.27, 0.3, 5.2, 28]} />
            <meshStandardMaterial color="#f7f1e6" roughness={0.7} />
          </mesh>
          <B s={[0.8, 0.3, 0.8]} p={[0, 5.75, 0]} c="#f6f0e4" />
        </group>)}
      <B s={[9.6, 0.5, 1]} p={[0, 6.1, -1.1]} c="#f3ecdf" />
      {
    /* steps */
  }
      {[0, 1, 2, 3].map((i) => <B key={i} s={[10.2 - i * 0.2, 0.16, 0.9]} p={[0, 0.09 + i * 0.16, -0.2 + (3 - i) * 0.7 - 0.2]} c="#ebe4d6" rough={0.9} />)}
      {
    /* entrance and the admissions display above it */
  }
      <Glass s={[2.6, 3, 0.1]} p={[0, 1.8, -2.18]} tint="#7d96a6" opacity={0.45} />
      <B s={[2.4, 2.8, 0.04]} p={[0, 1.8, -2.4]} c="#ffd9a0" glow />
      <B s={[0.4, 1.4, 0.4]} p={[3.8, 0.7, 6.4]} c="#e2d9ca" rough={0.8} />
      <LiveScreen industry="education" animate={animate} w={5.2} position={[3.8, 2.85, 6.4]} rotation={[0, -0.18, 0]} />
      <Tag industry="education" position={[3.8, 5.2, 6.4]} />

      {
    /* wings */
  }
      {[-1, 1].map((sd) => <group key={sd}>
          <B s={[7.2, 4.6, 3.8]} p={[sd * 8.2, 2.3, -4.6]} c="#e6dcca" rough={0.9} />
          <B s={[7.6, 0.3, 4.2]} p={[sd * 8.2, 4.7, -4.6]} c="#f2ebde" />
          {winRows.map(
    (y) => [-2.4, -0.8, 0.8, 2.4].map((dx) => <group key={`${y}${dx}`} position={[sd * 8.2 + dx, y, -2.66]}>
                <B s={[0.9, 1.2, 0.08]} c="#9fb9c9" glow={false} rough={0.1} metal={0.3} env={1.8} cast={false} />
                <B s={[1.05, 1.35, 0.05]} p={[0, 0, -0.03]} c="#f4eee3" cast={false} />
              </group>)
  )}
        </group>)}

      {
    /* trees, lamp posts */
  }
      {[
    [-5.8, 0, 3.2],
    [5.8, 0, 3.2],
    [-12.6, 0, 0.4],
    [12.6, 0, 0.4],
    [-9, 0, 6.2],
    [9, 0, 6.2]
  ].map((p, i) => <Tree key={i} p={p} h={3.8 + i % 2 * 0.6} r={1.5} color={i % 2 ? "#6e8a58" : "#7a9460"} />)}
      {[[-3.6, 3], [3.6, 3], [-10.2, 2.4], [10.2, 2.4], [-7.4, 3.8], [7.4, 3.8]].map(([x, z], i) => <Bush key={i} p={[x, 0, z]} s={1.1} />)}
      {[-2.4, 2.4].map((x) => <group key={x} position={[x, 0, 4.6]}>
          <mesh position={[0, 1.4, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.05, 2.8, 12]} />
            <meshStandardMaterial color="#2c2b29" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0, 2.85, 0]}>
            <sphereGeometry args={[0.14, 16, 12]} />
            <meshBasicMaterial color="#fff0d2" toneMapped={false} />
          </mesh>
        </group>)}
    </>;
}
const WOOD = "#b98a5a";
function Palm({ p, h = 4, lean = 0.25 }) {
  return <group position={p} rotation={[0, 0, lean]}>
      <mesh position={[0, h / 2, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.16, h, 8]} />
        <meshStandardMaterial color="#8a6c4d" roughness={1} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => {
    const a = i / 8 * Math.PI * 2;
    return <mesh key={i} position={[Math.cos(a) * 0.7, h + 0.05, Math.sin(a) * 0.7]} rotation={[Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9]} scale={[0.22, 0.05, 1.1]} castShadow>
            <sphereGeometry args={[1, 10, 6]} />
            <meshStandardMaterial color={i % 2 ? "#5f9a4a" : "#74b055"} roughness={0.8} />
          </mesh>;
  })}
    </group>;
}
function Lounger({ p, r = 0 }) {
  return <group position={p} rotation={[0, r, 0]}>
      <B s={[0.7, 0.1, 1.5]} p={[0, 0.3, 0]} c="#fff4e4" rad={0.04} />
      <B s={[0.7, 0.1, 0.6]} p={[0, 0.55, -0.7]} r={[0.7, 0, 0]} c="#fff4e4" rad={0.04} />
      <B s={[0.74, 0.04, 1.54]} p={[0, 0.22, 0]} c={WOOD} rough={0.6} />
    </group>;
}
function Lounge({ p, r = 0, c = "#c79b6a" }) {
  return <group position={p} rotation={[0, r, 0]}>
      <B s={[1.2, 0.4, 1]} p={[0, 0.36, 0]} c={c} rad={0.14} rough={0.55} />
      <B s={[1.2, 0.62, 0.24]} p={[0, 0.74, -0.42]} c={c} rad={0.12} rough={0.55} />
    </group>;
}
function Shell({ lite, animate, ringAt, ringK = 0.75, fog = [20, 44], sun = [-5, 8, 7], floor = "#f2e4d1", wall = "#f6ebdc", lights = [-7, -3, 1, 5] }) {
  return <>
      <Warm lite={lite} animate={animate} sun={sun} fog={fog} rings ringAt={ringAt} ringK={ringK} />
      <Floor color={floor} lite={lite} mirror={0.8} />
      <B s={[34, 8, 0.4]} p={[0, 4, -6.4]} c={wall} rough={0.88} />
      <B s={[34, 0.4, 24]} p={[0, 7.9, 4]} c="#f8f0e4" rough={0.9} />
      {lights.map((x) => <B key={x} s={[3, 0.06, 1]} p={[x, 7.65, -1.5]} c="#fff1d8" glow />)}
    </>;
}
function Counter({ p, w = 6, top = "#cfae7a" }) {
  return <>
      <B s={[w, 1.15, 1.3]} p={[p[0], 0.58, p[2]]} c="#f6ecdd" rad={0.14} rough={0.3} />
      <B s={[w + 0.3, 0.1, 1.6]} p={[p[0], 1.2, p[2]]} c={top} rad={0.04} rough={0.18} metal={0.3} env={1.6} />
      <B s={[w - 0.2, 0.05, 0.03]} p={[p[0], 0.3, p[2] + 0.66]} c="#ffc46b" glow />
    </>;
}
const BRASS = { color: "#d9b36a", metalness: 1, roughness: 0.2, envMapIntensity: 2.2 };
function BfsiScene({ animate, lite }) {
  return <>
      <Rig from={[-3, 3, 13]} to={[-0.6, 2.4, 10]} look={[1, 2, -2.5]} fov={34} animate={animate} />
      <Shell lite={lite} animate={animate} ringAt={[0, 0, 0.5]} ringK={0.8} floor="#f1e4d2" wall="#f4e9da" lights={[-7, -3.5, 0, 3.5, 7]} />
      {[-9.4, -5.8, 5.8, 9.4].map((x) => <mesh key={x} position={[x, 3.6, -5.4]} castShadow>
          <cylinderGeometry args={[0.45, 0.5, 7.2, 28]} />
          <meshStandardMaterial color="#f2e6d3" roughness={0.45} />
        </mesh>)}
      <group position={[-4.6, 2.4, -6.1]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.6, 1.6, 0.35, 56]} />
          <meshStandardMaterial {...BRASS} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.07, 12, 56]} />
          <meshStandardMaterial {...BRASS} color="#f1d594" />
        </mesh>
        {[0, 1, 2].map((i) => <mesh key={i} position={[0, 0, 0.26]} rotation={[0, 0, i * Math.PI / 3]}>
            <boxGeometry args={[1.1, 0.06, 0.06]} />
            <meshStandardMaterial {...BRASS} color="#f1d594" />
          </mesh>)}
        <mesh position={[0, 0, 0.32]}>
          <sphereGeometry args={[0.18, 24, 16]} />
          <meshStandardMaterial {...BRASS} color="#fff1c8" />
        </mesh>
      </group>
      <Counter p={[2.6, 0, -3.4]} w={7.4} />
      <LiveScreen industry="bfsi" animate={animate} w={4.8} position={[3.8, 3.9, -6.05]} />
      <Tag industry="bfsi" position={[3.8, 6.4, -5.2]} />
      <Lounge p={[-2.6, 0, 1.2]} r={0.5} />
      <Lounge p={[-0.9, 0, 2.3]} r={0.3} />
      <mesh position={[-1.8, 0.2, 1.7]} castShadow>
        <cylinderGeometry args={[0.45, 0.45, 0.06, 40]} />
        <meshStandardMaterial {...BRASS} />
      </mesh>
      <Plant p={[-8, 0, -4.4]} h={2.3} />
      <Plant p={[8.2, 0, -4.6]} h={2} />
    </>;
}
function InsuranceScene({ animate, lite }) {
  return <>
      <Rig from={[-1, 4.6, 22]} to={[1.2, 3.4, 17]} look={[1.4, 2.2, -0.6]} fov={32} animate={animate} />
      <Warm lite={lite} animate={animate} sun={[8, 9, 7]} fog={[26, 64]} shafts={false} skyTop="#f3dcc6" skyBottom="#fdeedd" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[90, 60]} />
        <meshStandardMaterial color="#cdd1a6" roughness={1} />
      </mesh>
      <B s={[12, 0.08, 6]} p={[0.8, 0.04, 1.2]} c="#eadfcd" rough={0.9} />
      <B s={[5, 2.6, 3.6]} p={[-1.8, 1.3, -2.4]} c="#f6ecdc" rough={0.85} />
      <group position={[-1.8, 2.6, -2.4]} scale={[1.55, 0.65, 1]}>
        <mesh rotation={[0, 0, Math.PI / 4]} castShadow>
          <boxGeometry args={[2.5, 2.5, 4.2]} />
          <meshStandardMaterial color="#b9714e" roughness={0.7} />
        </mesh>
      </group>
      <B s={[1, 1.9, 0.1]} p={[-1.8, 0.98, -0.56]} c="#7a5236" rough={0.6} />
      {[-3.7, 0.1].map((x) => <group key={x}>
          <B s={[1.2, 1.2, 0.04]} p={[x, 1.5, -0.6]} c="#ffd9a0" glow />
          <Glass s={[1.2, 1.2, 0.08]} p={[x, 1.5, -0.55]} tint="#8fa9b4" opacity={0.3} />
        </group>)}
      <mesh position={[3.4, 3.5, -1.2]} castShadow>
        <sphereGeometry args={[2.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2.4]} />
        <meshPhysicalMaterial color="#e8873a" roughness={0.35} clearcoat={0.8} side={2} envMapIntensity={1.6} />
      </mesh>
      <mesh position={[3.4, 1.9, -1.2]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 3.2, 10]} />
        <meshStandardMaterial {...BRASS} />
      </mesh>
      <mesh position={[3.4, 1.0, -0.1]} scale={[0.6, 0.75, 0.1]}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#ffc46b" toneMapped={false} />
      </mesh>
      <FloorRings animate={animate} center={[3.4, 0, -0.1]} k={0.5} />
      {[[-7, -2.4], [7.6, -1.4], [6.8, 1.6], [-6.4, 0.2]].map(([x, z], i) => <Cypress key={i} p={[x, 0, z]} h={3.4 + i % 2 * 0.6} />)}
      <Tree p={[-6.2, 0, 3.4]} h={3} r={1.15} />
      <Tree p={[6.4, 0, 4.4]} h={2.7} r={1} />
      {[[-4.6, 0.6], [-0.4, 0.4], [1.2, 0.6]].map(([x, z], i) => <Bush key={i} p={[x, 0, z]} s={1.1} />)}
      <B s={[0.4, 1.3, 0.4]} p={[5.8, 0.65, 3.2]} c="#e2d6c3" rough={0.8} />
      <LiveScreen industry="insurance" animate={animate} w={4.4} position={[5.8, 2.55, 3.2]} rotation={[0, -0.32, 0]} />
      <Tag industry="insurance" position={[5.8, 4.6, 3.2]} />
    </>;
}
function SaasScene({ animate, lite }) {
  const desks = [[-5.4, -2.6], [-2.2, -2.6], [-5.4, 0.8], [-2.2, 0.8]];
  return <>
      <Rig from={[-3, 3.4, 13]} to={[-0.6, 2.8, 10]} look={[1, 2.2, -2.5]} fov={34} animate={animate} />
      <Shell lite={lite} animate={animate} ringAt={[3, 0, 0.6]} ringK={0.7} floor="#efe3d3" wall="#f5ebdd" lights={[-6, -2, 2, 6]} />
      {[0, 1, 2].map((i) => <group key={i} position={[-9 + i * 1.3, 0, -5.7]}>
          <B s={[1.1, 4.6, 0.9]} p={[0, 2.3, 0]} c="#2c2824" metal={0.6} rough={0.35} />
          {Array.from({ length: 9 }, (_, j) => <B key={j} s={[0.8, 0.05, 0.03]} p={[0, 0.5 + j * 0.46, 0.46]} c={j % 3 ? "#ffb04a" : "#ffe3b0"} glow />)}
        </group>)}
      {desks.map(([x, z], i) => <group key={i}>
          <B s={[2.2, 0.08, 1.1]} p={[x, 0.95, z]} c={WOOD} rough={0.5} />
          {[-0.95, 0.95].map((dx) => <B key={dx} s={[0.06, 0.95, 0.06]} p={[x + dx, 0.47, z]} c="#2b2a29" metal={0.6} />)}
          <B s={[0.9, 0.55, 0.04]} p={[x, 1.4, z - 0.25]} c="#1a1714" metal={0.6} rough={0.3} />
          <B s={[0.82, 0.47, 0.02]} p={[x, 1.4, z - 0.22]} c="#ffd9a0" glow />
          <B s={[0.5, 0.5, 0.5]} p={[x + 0.2, 0.3, z + 1]} c="#d9b36a" rad={0.2} rough={0.5} />
        </group>)}
      <LiveScreen industry="saas-technology" animate={animate} w={4.8} position={[3.6, 3.7, -6.05]} />
      <Tag industry="saas-technology" position={[3.6, 6.2, -5.2]} />
      <Counter p={[3.4, 0, -3.4]} w={5.2} />
      <Plant p={[7.6, 0, -4.8]} h={2.2} />
      <Plant p={[-0.4, 0, -5.2]} h={1.7} color="#56865a" />
    </>;
}
function TravelScene({ animate, lite }) {
  return <>
      <Rig from={[-1, 5, 25]} to={[1, 3.8, 20]} look={[1.2, 2.2, -1]} fov={33} animate={animate} />
      <Warm lite={lite} animate={animate} sun={[10, 7, 6]} fog={[28, 70]} shafts={false} skyTop="#f6cfa8" skyBottom="#ffe9d0" fogColor="#fbe3cb" intensity={2.6} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[90, 60]} />
        <meshStandardMaterial color="#efd9b4" roughness={1} />
      </mesh>
      <B s={[14, 0.1, 6.5]} p={[0.4, 0.05, 2.4]} c="#f3e6d2" rough={0.8} />
      <mesh position={[-1.4, 0.115, 2.6]} receiveShadow>
        <boxGeometry args={[8, 0.02, 3.6]} />
        <meshPhysicalMaterial color="#5ec0c6" roughness={0.04} metalness={0.15} clearcoat={1} envMapIntensity={2.2} />
      </mesh>
      <FloorRings animate={animate} center={[-1.4, 0, 2.6]} k={0.5} />
      <B s={[12, 5.6, 4]} p={[0, 2.8, -3.6]} c="#f7ecdb" rough={0.85} />
      <B s={[12.4, 0.3, 4.4]} p={[0, 5.7, -3.6]} c="#c0674a" rough={0.7} />
      {[1.3, 3.5].map((y) => [-4.4, -2.2, 0, 2.2, 4.4].map((x) => <group key={`${y}${x}`}>
            <B s={[1.1, 1.3, 0.04]} p={[x, y, -1.6]} c="#ffd9a0" glow />
            <Glass s={[1.1, 1.3, 0.08]} p={[x, y, -1.55]} tint="#8aa8b4" opacity={0.32} />
            <B s={[1.5, 0.1, 0.7]} p={[x, y - 0.7, -1.3]} c="#fff4e4" rad={0.04} />
          </group>))}
      {[[-6.4, -1, 5], [6.6, -0.6, 4.6], [7.6, 3.2, 4]].map(([x, z, h], i) => <Palm key={i} p={[x, 0, z]} h={h} lean={i % 2 ? -0.18 : 0.2} />)}
      <Palm p={[-6.6, 0, 3.4]} h={3.6} lean={0.22} />
      <Lounger p={[3.4, 0, 3.2]} r={0.2} />
      <Lounger p={[4.5, 0, 3.4]} r={0.1} />
      <B s={[0.4, 1.3, 0.4]} p={[6.2, 0.65, 3.4]} c="#e8dcc8" rough={0.8} />
      <LiveScreen industry="travel-hospitality" animate={animate} w={4.4} position={[6.2, 2.55, 3.4]} rotation={[0, -0.4, 0]} />
      <Tag industry="travel-hospitality" position={[6.2, 4.6, 3.4]} />
    </>;
}
function RetailScene({ animate, lite }) {
  return <>
      <Rig from={[-3, 3, 13]} to={[-0.6, 2.4, 10]} look={[1, 1.9, -2.5]} fov={34} animate={animate} />
      <Shell lite={lite} animate={animate} ringAt={[-2.6, 0, 0.6]} ringK={0.75} />
      {Array.from({ length: 14 }, (_, i) => <B key={i} s={[0.7, 0.08, 1.6]} p={[-9.1 + i * 0.7, 4.7, -5.2]} r={[0.35, 0, 0]} c={i % 2 ? "#fff4e4" : "#d9693f"} rough={0.7} />)}
      {[0, 1, 2, 3].map((i) => <group key={i}>
          <B s={[8.4, 0.08, 0.7]} p={[-5, 0.7 + i * 0.95, -5.9]} c={WOOD} rough={0.5} />
          {Array.from({ length: 8 }, (_, j) => <B key={j} s={[0.6, 0.5, 0.45]} p={[-8.6 + j * 1.06, 1.05 + i * 0.95, -5.9]} c={["#e8873a", "#fff4e4", "#c79b6a", "#e9b97a"][(i + j) % 4]} rad={0.08} rough={0.6} />)}
        </group>)}
      <Counter p={[3.4, 0, -3.4]} w={5.6} />
      <LiveScreen industry="retail-ecommerce" animate={animate} w={4.8} position={[3.6, 3.7, -6.05]} />
      <Tag industry="retail-ecommerce" position={[3.6, 6, -5.2]} />
      {[[-2.8, 0.4], [-0.2, 1.6]].map(([x, z], i) => <group key={i}>
          <B s={[1.8, 0.1, 1.1]} p={[x, 0.85, z]} c={WOOD} rough={0.5} />
          {[-0.8, 0.8].map((dx) => <B key={dx} s={[0.1, 0.85, 0.9]} p={[x + dx, 0.42, z]} c="#2b2a29" metal={0.5} />)}
          <B s={[0.5, 0.55, 0.3]} p={[x - 0.3, 1.2, z]} c="#e8873a" rad={0.06} rough={0.6} />
          <B s={[0.5, 0.45, 0.3]} p={[x + 0.3, 1.15, z]} c="#fff4e4" rad={0.06} rough={0.6} />
        </group>)}
      <Plant p={[-9.2, 0, -4.4]} h={2} />
      <Plant p={[8, 0, -4.8]} h={2.2} />
    </>;
}
function ProfessionalScene({ animate, lite }) {
  return <>
      <Rig from={[-3, 3, 12.5]} to={[-0.4, 2.4, 9.6]} look={[1, 2, -2.5]} fov={34} animate={animate} />
      <Shell lite={lite} animate={animate} ringAt={[0.4, 0, 0.8]} ringK={0.7} floor="#ecd9c1" wall="#d9b890" fog={[18, 40]} lights={[-6, -2, 2, 6]} />
      {Array.from({ length: 26 }, (_, i) => <B key={i} s={[0.05, 7.4, 0.08]} p={[-8.2 + i * 0.64, 3.7, -6.15]} c="#b98a5a" rough={0.6} cast={false} />)}
      {[0, 1, 2, 3, 4].map((i) => <group key={i}>
          <B s={[6.2, 0.07, 0.6]} p={[-5.6, 1.2 + i * 1, -5.7]} c="#8b6240" rough={0.5} />
          {Array.from({ length: 16 }, (_, j) => <B key={j} s={[0.14, 0.62 + (j % 3) * 0.08, 0.4]} p={[-8.4 + j * 0.37, 1.6 + i * 1, -5.7]} c={["#b9714e", "#e9d3b0", "#5f7a6a", "#c9a15e", "#7a4f3a"][(i + j) % 5]} rad={0.02} rough={0.7} cast={false} />)}
        </group>)}
      <Counter p={[3.4, 0, -3.4]} w={6.4} top="#8b6240" />
      <LiveScreen industry="professional-services" animate={animate} w={4.8} position={[3.8, 3.9, -6.05]} />
      <Tag industry="professional-services" position={[3.8, 6.2, -5.2]} />
      <group position={[0.8, 1.25, -3.3]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.03, 0.05, 0.6, 12]} />
          <meshStandardMaterial {...BRASS} />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <boxGeometry args={[0.7, 0.025, 0.025]} />
          <meshStandardMaterial {...BRASS} />
        </mesh>
        {[-0.33, 0.33].map((x) => <mesh key={x} position={[x, 0.45, 0]}>
            <cylinderGeometry args={[0.13, 0.02, 0.05, 20]} />
            <meshStandardMaterial {...BRASS} />
          </mesh>)}
      </group>
      <Lounge p={[-2.8, 0, 0.8]} r={0.5} c="#7a5236" />
      <Lounge p={[-1, 0, 1.9]} r={0.3} c="#7a5236" />
      <Plant p={[-0.6, 0, -5.2]} h={1.8} />
      <Plant p={[8.2, 0, -4.8]} h={2.2} />
    </>;
}

export {
  AutomotiveScene,
  BfsiScene,
  InsuranceScene,
  SaasScene,
  TravelScene,
  RetailScene,
  ProfessionalScene,
  EducationScene,
  HealthcareScene,
  RealEstateScene
};
