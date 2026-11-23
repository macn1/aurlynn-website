"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { LiveScreen, Tag } from "./industryUI";

// Where the live "call" screen sits on each photographic plate.
// x / y: centre of the screen as a % of the plate; w: width as a % of the plate; yaw: slight turn so it sits in the room's perspective.
const FLOAT = { x: 79, y: 40, w: 25, yaw: -0.18 };
const SPOTS = {};
const VIS_H = 5.73; // visible height at z = 0 for camera z = 10, fov 32
const VIS_W = VIS_H * (16 / 9);

function Drift({ children }) {
  const g = useRef(null);
  useFrame(({ pointer, clock }) => {
    if (!g.current) return;
    g.current.position.x += (pointer.x * 0.05 - g.current.position.x) * 0.05;
    g.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.015;
  });
  return <group ref={g}>{children}</group>;
}

function IndustryScene({ industry, animate, active, onReady }) {
  const s = SPOTS[industry] ?? FLOAT;
  const wx = (s.x / 100 - 0.5) * VIS_W;
  const wy = (0.5 - s.y / 100) * VIS_H;
  const w = s.w / 100 * VIS_W;
  return <div className="absolute inset-y-0 right-0 aspect-[16/9] max-md:inset-x-0 max-md:aspect-auto max-md:h-full">
      <img
        src={`/industries/${industry}.webp`}
        alt=""
        width={1600}
        height={900}
        decoding="async"
        onLoad={() => onReady?.()}
        className="absolute inset-0 size-full object-cover"
      />
      <Canvas
        className="!absolute inset-0"
        frameloop={animate && active ? "always" : "demand"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 10], fov: 32, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true }}
        aria-hidden
      >
        <Drift>
          <group position={[wx, wy, 0]} rotation={[0, s.yaw, 0]}>
            <LiveScreen industry={industry} animate={animate} w={w} position={[0, 0, 0]} />
          </group>
          <Tag industry={industry} position={[wx, wy + w * 0.34 + 0.55, 0.2]} />
        </Drift>
      </Canvas>
    </div>;
}
export {
  IndustryScene as default
};
