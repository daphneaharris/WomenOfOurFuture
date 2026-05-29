import { ReactNode } from "react";

export function Starburst({
  children,
  color = "hot-pink",
  className = "",
  rotate = -8,
  size = 200,
}: {
  children?: ReactNode;
  color?: "hot-pink" | "baby-blue" | "cream-paper";
  className?: string;
  rotate?: number;
  size?: number;
}) {
  const bg =
    color === "hot-pink" ? "bg-hot-pink" : color === "baby-blue" ? "bg-baby-blue" : "bg-cream-paper";
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      <div className={`absolute inset-0 starburst ${bg}`} />
      <div className="relative z-10 text-center px-6">{children}</div>
    </div>
  );
}

export function Tape({
  className = "",
  rotate = -6,
  color = "blue",
  width = 110,
}: {
  className?: string;
  rotate?: number;
  color?: "blue" | "pink" | "cream";
  width?: number;
}) {
  const tint = "227, 205, 160";
  return (
    <span
      className={`absolute pointer-events-none ${className}`}
      style={{
        width,
        height: 34,
        background: `linear-gradient(180deg, rgba(${tint},0.35) 0%, rgba(${tint},0.75) 30%, rgba(${tint},0.85) 50%, rgba(${tint},0.75) 70%, rgba(${tint},0.35) 100%)`,
        borderLeft: "1px dashed rgba(0,0,0,0.12)",
        borderRight: "1px dashed rgba(0,0,0,0.12)",
        boxShadow: "0 2px 6px -2px rgba(0,0,0,0.25), inset 0 0 12px rgba(255,255,255,0.4)",
        transform: `rotate(${rotate}deg)`,
        clipPath:
          "polygon(2% 0%, 98% 4%, 100% 30%, 97% 60%, 99% 100%, 3% 96%, 0% 70%, 2% 35%)",
      }}
    />
  );
}

export function Sticker({
  children,
  className = "",
  rotate = -3,
  bg = "paper",
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
  bg?: "paper" | "pink" | "blue";
}) {
  const cls =
    bg === "paper"
      ? "paper"
      : bg === "pink"
        ? "paper-pink"
        : "paper bg-baby-blue";
  return (
    <div
      className={`${cls} px-5 py-3 inline-block ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, ['--rot' as string]: `${rotate}deg` }}
    >
      {children}
    </div>
  );
}

export function Polaroid({
  children,
  caption,
  rotate = -2,
  className = "",
}: {
  children: ReactNode;
  caption?: string;
  rotate?: number;
  className?: string;
}) {
  return (
    <div
      className={`bg-cream-paper border-2 border-ink p-3 pb-6 inline-block ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        boxShadow: "4px 4px 0 0 var(--ink), 0 12px 30px -10px rgba(0,0,0,0.25)",
        ['--rot' as string]: `${rotate}deg`,
      }}
    >
      <div className="bg-muted">{children}</div>
      {caption && (
        <p className="font-script text-2xl text-center mt-3 text-hot-pink">{caption}</p>
      )}
    </div>
  );
}
