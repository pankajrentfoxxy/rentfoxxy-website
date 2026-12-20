import type { LaptopCategory } from "@/config/laptops";

/**
 * Vector laptop illustrations used until real product photography is added
 * (set `image` on a category in src/config/laptops.ts to switch to a photo).
 */
const palettes: Record<
  LaptopCategory["illustration"],
  { body: [string, string]; deck: [string, string]; screen: [string, string]; accent: string; thick: number }
> = {
  business: { body: ["#3b4563", "#1f2742"], deck: ["#4a5576", "#2a3352"], screen: ["#1a2240", "#0f1630"], accent: "#ff7c3a", thick: 9 },
  premium: { body: ["#d7dce6", "#aab3c4"], deck: ["#e4e8ef", "#bfc7d4"], screen: ["#14204a", "#0a1230"], accent: "#ffb547", thick: 6 },
  performance: { body: ["#2b2f3d", "#141721"], deck: ["#353a4b", "#1b1f2b"], screen: ["#25113a", "#0e0a24"], accent: "#f9611a", thick: 11 },
  developer: { body: ["#2d3654", "#141a33"], deck: ["#39436a", "#1c2442"], screen: ["#07160f", "#0a1020"], accent: "#34d399", thick: 9 },
  workstation: { body: ["#30343f", "#16181f"], deck: ["#3c414e", "#1d2028"], screen: ["#0b1b3a", "#050b1f"], accent: "#60a5fa", thick: 14 },
  macbook: { body: ["#e6e8ec", "#c3c8d0"], deck: ["#eef0f3", "#cfd3da"], screen: ["#0d0d12", "#050508"], accent: "#a78bfa", thick: 6 },
};

function ScreenContent({ variant, accent }: { variant: LaptopCategory["illustration"]; accent: string }) {
  switch (variant) {
    case "developer":
      return (
        <g fontFamily="ui-monospace, monospace" fontSize="7">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={70 + (i % 3) * 8} y={58 + i * 11} width={40 + ((i * 37) % 90)} height="4" rx="2" fill={i % 3 === 0 ? accent : "#3b4a6b"} opacity={i % 3 === 0 ? 0.9 : 0.8} />
          ))}
          <rect x="230" y="58" width="96" height="84" rx="6" fill="#0f1d33" stroke="#1f3352" />
          <rect x="240" y="70" width="40" height="4" rx="2" fill="#34d399" />
          <rect x="240" y="82" width="70" height="4" rx="2" fill="#3b4a6b" />
          <rect x="240" y="94" width="56" height="4" rx="2" fill="#3b4a6b" />
        </g>
      );
    case "workstation":
      return (
        <g>
          <path d="M120 150 L200 70 L280 150 Z" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.9" />
          <path d="M120 150 L200 112 L280 150" fill="none" stroke={accent} strokeWidth="1" opacity="0.5" />
          <path d="M200 70 L200 112" stroke={accent} strokeWidth="1" opacity="0.5" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={80} x2={320} y1={60 + i * 18} y2={60 + i * 18} stroke="#1c3157" strokeWidth="0.75" />
          ))}
        </g>
      );
    case "performance":
      return (
        <g>
          <defs>
            <linearGradient id="perf-wave" x1="0" x2="1">
              <stop offset="0" stopColor="#f9611a" />
              <stop offset="1" stopColor="#ffb547" />
            </linearGradient>
          </defs>
          <path d="M70 130 C110 90 140 150 180 110 S250 70 330 100" fill="none" stroke="url(#perf-wave)" strokeWidth="3" />
          <path d="M70 145 C110 120 150 160 200 130 S270 110 330 125" fill="none" stroke="#7c3aed" strokeWidth="2" opacity="0.6" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={78 + i * 30} y={58} width="22" height="22" rx="5" fill="#ffffff" opacity={0.06 + i * 0.03} />
          ))}
        </g>
      );
    case "macbook":
      return (
        <g>
          <defs>
            <radialGradient id="mac-wall" cx="0.3" cy="0.3" r="0.9">
              <stop offset="0" stopColor="#a78bfa" />
              <stop offset="0.5" stopColor="#4f46e5" />
              <stop offset="1" stopColor="#0d0d12" />
            </radialGradient>
          </defs>
          <rect x="62" y="44" width="276" height="122" rx="2" fill="url(#mac-wall)" opacity="0.9" />
          <rect x="62" y="44" width="276" height="8" fill="#000" opacity="0.25" />
          <rect x="150" y="150" width="100" height="10" rx="5" fill="#ffffff" opacity="0.18" />
        </g>
      );
    case "premium":
      return (
        <g>
          <defs>
            <linearGradient id="prem-wall" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1e3a8a" />
              <stop offset="1" stopColor="#ff7c3a" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <rect x="62" y="44" width="276" height="122" rx="2" fill="url(#prem-wall)" opacity="0.85" />
          <rect x="84" y="66" width="110" height="78" rx="8" fill="#ffffff" opacity="0.12" />
          <rect x="96" y="80" width="60" height="5" rx="2.5" fill="#fff" opacity="0.7" />
          <rect x="96" y="92" width="80" height="4" rx="2" fill="#fff" opacity="0.35" />
        </g>
      );
    default:
      return (
        <g>
          <rect x="72" y="56" width="70" height="98" rx="6" fill="#ffffff" opacity="0.06" />
          <rect x="152" y="56" width="176" height="44" rx="6" fill="#ffffff" opacity="0.06" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={164 + i * 22} y={136 - ((i * 13) % 32)} width="12" height={18 + ((i * 13) % 32)} rx="3" fill={i === 4 ? accent : "#4a5576"} />
          ))}
          <rect x="164" y="68" width="60" height="5" rx="2.5" fill="#fff" opacity="0.6" />
          <rect x="164" y="80" width="90" height="4" rx="2" fill="#fff" opacity="0.25" />
        </g>
      );
  }
}

export function LaptopIllustration({
  variant,
  className,
  title,
}: {
  variant: LaptopCategory["illustration"];
  className?: string;
  /** Accessible label; omit for decorative use. */
  title?: string;
}) {
  const p = palettes[variant];
  const id = `lap-${variant}`;
  return (
    <svg
      viewBox="0 0 400 240"
      className={className}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.body[0]} />
          <stop offset="1" stopColor={p.body[1]} />
        </linearGradient>
        <linearGradient id={`${id}-deck`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.deck[0]} />
          <stop offset="1" stopColor={p.deck[1]} />
        </linearGradient>
        <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.screen[0]} />
          <stop offset="1" stopColor={p.screen[1]} />
        </linearGradient>
        <linearGradient id={`${id}-glare`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#0f1630" stopOpacity="0.35" />
          <stop offset="1" stopColor="#0f1630" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* floor shadow */}
      <ellipse cx="200" cy="222" rx="190" ry="12" fill={`url(#${id}-shadow)`} />
      {/* lid */}
      <rect x="52" y="34" width="296" height="142" rx="12" fill={`url(#${id}-body)`} />
      <rect x="62" y="44" width="276" height="122" rx="3" fill={`url(#${id}-screen)`} />
      <ScreenContent variant={variant} accent={p.accent} />
      <rect x="62" y="44" width="276" height="122" rx="3" fill={`url(#${id}-glare)`} />
      <circle cx="200" cy="39.5" r="1.6" fill="#0b0f1c" opacity="0.7" />
      {/* hinge + deck */}
      <path d={`M40 ${178} H360 L${372} ${178 + p.thick + 8} Q372 ${190 + p.thick} 362 ${190 + p.thick} H38 Q28 ${190 + p.thick} 28 ${178 + p.thick + 8} Z`} fill={`url(#${id}-deck)`} />
      <rect x="40" y="176" width="320" height="4" rx="2" fill={p.body[1]} />
      <path d={`M170 ${180} H230 Q228 ${186} 222 ${186} H178 Q172 ${186} 170 ${180} Z`} fill="#000" opacity="0.18" />
      <rect x="28" y={186 + p.thick} width="344" height="2" rx="1" fill="#000" opacity="0.15" />
    </svg>
  );
}
