// Original studio-lit SVG mascots based on ReactBot's default agent shapes and palette.
import { useId } from "react";

export const colors = ["#3b82f6", "#8b5cf6", "#2dd4bf"] as const;

export const palettes = [
  {
    name: "Codex",
    main: "#3b82f6",
    light: "#93c5fd",
    mid: "#2563eb",
    dark: "#1d4ed8",
    deep: "#0d2561",
    rim: "#bfdbfe",
    eye: "#e0f2fe",
    glow: "#38bdf8",
    rgb: "59, 130, 246",
  },
  {
    name: "Claude",
    main: "#8b5cf6",
    light: "#c4b5fd",
    mid: "#7c3aed",
    dark: "#5b21b6",
    deep: "#2a0e5e",
    rim: "#ddd6fe",
    eye: "#f3e8ff",
    glow: "#a78bfa",
    rgb: "139, 92, 246",
  },
  {
    name: "Antigravity",
    main: "#2dd4bf",
    light: "#99f6e4",
    mid: "#14b8a6",
    dark: "#0f766e",
    deep: "#063b38",
    rim: "#ccfbf1",
    eye: "#e6fffa",
    glow: "#5eead4",
    rgb: "45, 212, 191",
  },
] as const;

function AgentShape({ id, fill, stroke, strokeWidth }: { id: number; fill: string; stroke?: string; strokeWidth?: number }) {
  if (id === 0) {
    return (
      <path
        d="M64 64Q64 38 98 11Q110 1 122 11Q156 38 156 64A46 42 0 0 1 64 64Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    );
  }
  if (id === 1) {
    return (
      <rect
        x="54"
        y="22"
        width="112"
        height="78"
        rx="39"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    );
  }
  return (
    <rect
      x="70"
      y="18"
      width="80"
      height="80"
      rx="22"
      transform="rotate(45 110 58)"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
    />
  );
}

export function Mascot({
  id,
  done = false,
  className = "",
}: {
  id: number;
  done?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const p = palettes[id] ?? palettes[0];
  const bodyGrad = `rb-body-${uid}`;
  const visorGrad = `rb-visor-${uid}`;
  const sheenGrad = `rb-sheen-${uid}`;
  const lidGrad = `rb-lid-${uid}`;
  const baseGrad = `rb-base-${uid}`;
  const auraGrad = `rb-aura-${uid}`;
  const deskGlow = `rb-desk-${uid}`;
  const eyeGlow = `rb-eglow-${uid}`;
  const handGrad = `rb-hand-${uid}`;

  return (
    <svg
      className={`rb-mascot${className ? " " + className : ""}`}
      viewBox="0 0 240 144"
      aria-hidden="true"
      style={{ color: p.main }}
    >
      <defs>
        <radialGradient id={auraGrad} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor={done ? "#34d399" : p.glow} stopOpacity="0.42" />
          <stop offset="55%" stopColor={done ? "#38bdf8" : p.main} stopOpacity="0.12" />
          <stop offset="100%" stopColor={p.deep} stopOpacity="0" />
        </radialGradient>

        <radialGradient id={bodyGrad} cx="36%" cy="24%" r="72%" fx="32%" fy="20%">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="32%" stopColor={p.main} />
          <stop offset="76%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.deep} />
        </radialGradient>

        <radialGradient id={handGrad} cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="55%" stopColor={p.main} />
          <stop offset="100%" stopColor={p.dark} />
        </radialGradient>

        <linearGradient id={visorGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#050b18" />
          <stop offset="58%" stopColor="#0a1630" />
          <stop offset="100%" stopColor={p.deep} />
        </linearGradient>

        <linearGradient id={sheenGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={lidGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3c4760" />
          <stop offset="48%" stopColor="#262f43" />
          <stop offset="100%" stopColor="#192030" />
        </linearGradient>

        <linearGradient id={baseGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cbd5e8" />
          <stop offset="55%" stopColor="#8c9ab3" />
          <stop offset="100%" stopColor="#56637a" />
        </linearGradient>

        <radialGradient id={deskGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={done ? "#34d399" : p.glow} stopOpacity="0.45" />
          <stop offset="70%" stopColor={p.main} stopOpacity="0.08" />
          <stop offset="100%" stopColor={p.main} stopOpacity="0" />
        </radialGradient>

        <filter id={eyeGlow} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft ambient halo behind mascot */}
      <ellipse cx="120" cy="68" rx="92" ry="62" fill={`url(#${auraGrad})`} />

      {/* Ground shadow + colored screen bounce */}
      <ellipse cx="120" cy="131" rx="90" ry="7" fill="#020510" opacity="0.55" />
      <ellipse cx="120" cy="129" rx="68" ry="4.5" fill={`url(#${deskGlow})`} />

      {/* Animated body group */}
      <g className="rb-body" transform="translate(10 8)">
        <AgentShape id={id} fill={`url(#${bodyGrad})`} stroke={p.rim} strokeWidth={1.2} />

        {/* Subtle glossy specular highlight on forehead/crown */}
        {id === 0 ? (
          <path d="M84 34Q96 19 108 12" stroke="#ffffff" strokeOpacity="0.48" strokeWidth="4.2" strokeLinecap="round" fill="none" />
        ) : id === 1 ? (
          <path d="M72 34Q88 26 112 26" stroke="#ffffff" strokeOpacity="0.44" strokeWidth="4.2" strokeLinecap="round" fill="none" />
        ) : (
          <path d="M83 37Q96 24 108 15" stroke="#ffffff" strokeOpacity="0.44" strokeWidth="4" strokeLinecap="round" fill="none" />
        )}

        {/* Small crown status indicator matching ReactBot icon charm */}
        <rect
          x="102"
          y={id === 1 ? 30 : 25}
          width="16"
          height="4.5"
          rx="2.25"
          fill={done ? "#6ee7b7" : p.glow}
          opacity="0.92"
        />

        {/* Dark glass visor */}
        <rect
          x="76"
          y="41"
          width="68"
          height="36"
          rx="18"
          fill={`url(#${visorGrad})`}
          stroke={p.rim}
          strokeOpacity="0.32"
          strokeWidth="1.3"
        />
        {/* Inner glass diagonal reflection */}
        <path
          d="M84 46h28c-6 9-14 16-28 21-4-6-4-15 0-21Z"
          fill={`url(#${sheenGrad})`}
        />

        {/* Expressive glowing eyes */}
        <g
          className="rb-eyes"
          stroke={done ? "#a7f3d0" : p.eye}
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          filter={`url(#${eyeGlow})`}
        >
          {done ? (
            <path d="M91 61q6-11 12 0m14 0q6-11 12 0" />
          ) : id === 2 ? (
            <path d="M95 55.5l6 3.2m24-3.2l-6 3.2" />
          ) : (
            <path d="M96 54v10m28-10v10" />
          )}
        </g>

        {/* Soft upward glow from laptop screen onto bottom of visor */}
        <ellipse cx="110" cy="76" rx="22" ry="3.2" fill={done ? "#6ee7b7" : p.glow} opacity="0.28" />
      </g>

      {/* Typing hands */}
      <g transform="translate(10 8)">
        <ellipse className="rb-hand" cx="59" cy="100" rx="12.5" ry="10.5" fill={`url(#${handGrad})`} stroke={p.rim} strokeOpacity="0.4" strokeWidth="1" />
        <ellipse className="rb-hand" cx="161" cy="100" rx="12.5" ry="10.5" fill={`url(#${handGrad})`} stroke={p.rim} strokeOpacity="0.4" strokeWidth="1" />
      </g>

      {/* Laptop lid & anodized base */}
      <g transform="translate(10 8)">
        {/* Subtle upward light beam behind laptop */}
        <path d="M74 79h72l14-20H60Z" fill={done ? "#34d399" : p.glow} opacity="0.06" />
        <path
          d="M70 118l-6-36q-1-6 6-6h80q7 0 6 6l-6 36Z"
          fill={`url(#${lidGrad})`}
          stroke="#7b8ba8"
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />
        {/* Crisp top rim highlight on lid */}
        <path d="M70 76.8h80" stroke="#e2e8f0" strokeOpacity="0.4" strokeWidth="1" strokeLinecap="round" />
        {/* Laptop base */}
        <path d="M48 117h124q0 6.5-9.5 6.5h-105q-9.5 0-9.5-6.5Z" fill={`url(#${baseGrad})`} />
        <rect x="97" y="117" width="26" height="2.4" rx="1.2" fill="#334155" opacity="0.65" />
        {/* Luminous </> emblem matching ReactBot */}
        <path
          d="M103 93l-5.5 4.5 5.5 4.5m14-9l5.5 4.5-5.5 4.5m-4.5-11.5l-5 14"
          stroke={done ? "#a7f3d0" : "#7dd3fc"}
          strokeWidth="2.1"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${eyeGlow})`}
        />
      </g>

      {/* Floating ambient sparkles */}
      <g className="rb-sparks" fill={done ? "#6ee7b7" : p.light}>
        <path className="rb-spark-a" d="M36 42l3 8.5 8.5 3-8.5 3-3 8.5-3-8.5-8.5-3 8.5-3Z" opacity="0.92" />
        <path className="rb-spark-b" d="M200 26l2.4 7 7 2.4-7 2.4-2.4 7-2.4-7-7-2.4 7-2.4Z" opacity="0.88" />
        <circle className="rb-spark-c" cx="208" cy="76" r="3" opacity="0.7" />
        <circle className="rb-spark-d" cx="30" cy="84" r="2.2" opacity="0.55" />
        {done && (
          <>
            <path d="M180 18l1.6 4.6 4.6 1.6-4.6 1.6-1.6 4.6-1.6-4.6-4.6-1.6 4.6-1.6Z" fill="#fde68a" />
            <circle cx="58" cy="24" r="2.8" fill="#fde68a" opacity="0.85" />
          </>
        )}
      </g>
    </svg>
  );
}

export function AgentAvatar({
  id,
  size = 24,
  className = "",
}: {
  id: number;
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const p = palettes[id] ?? palettes[0];
  const g = `rb-av-${uid}`;
  return (
    <svg
      className={`rb-avatar${className ? " " + className : ""}`}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={g} cx="35%" cy="25%" r="75%">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="45%" stopColor={p.main} />
          <stop offset="100%" stopColor={p.deep} />
        </radialGradient>
      </defs>
      {id === 0 ? (
        <path d="M6 23Q6 14 16 5Q20 2 24 5Q34 14 34 23A14 13 0 0 1 6 23Z" fill={`url(#${g})`} stroke={p.rim} strokeOpacity="0.6" strokeWidth="0.9" />
      ) : id === 1 ? (
        <rect x="4" y="9" width="32" height="23" rx="11.5" fill={`url(#${g})`} stroke={p.rim} strokeOpacity="0.6" strokeWidth="0.9" />
      ) : (
        <rect x="8.5" y="8.5" width="23" height="23" rx="6.5" transform="rotate(45 20 20)" fill={`url(#${g})`} stroke={p.rim} strokeOpacity="0.6" strokeWidth="0.9" />
      )}
      <rect x="10.5" y="15.5" width="19" height="10.5" rx="5.25" fill="#071126" stroke={p.rim} strokeOpacity="0.3" strokeWidth="0.7" />
      <g stroke={p.eye} strokeWidth="2.1" strokeLinecap="round" fill="none">
        {id === 2 ? (
          <path d="M15.2 19.6l2.1 1.6m5.4 0l2.1-1.6" />
        ) : (
          <path d="M16.2 19v3.4m7.6-3.4v3.4" />
        )}
      </g>
    </svg>
  );
}
