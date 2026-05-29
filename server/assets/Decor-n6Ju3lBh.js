import { jsxs, jsx } from "react/jsx-runtime";
import { Instagram } from "lucide-react";
function TikTokIcon({ className }) {
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "currentColor", className, "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.94a8.16 8.16 0 0 0 4.77 1.52V7a4.85 4.85 0 0 1-1.84-.31z" }) });
}
function SocialIcons({ className = "" }) {
  return /* @__PURE__ */ jsxs("div", { className: `flex items-center gap-5 ${className}`, children: [
    /* @__PURE__ */ jsx(
      "a",
      {
        href: "https://instagram.com/womenofourfuture",
        target: "_blank",
        rel: "noreferrer",
        "aria-label": "Instagram",
        className: "hover:text-accent transition-colors",
        children: /* @__PURE__ */ jsx(Instagram, { className: "h-5 w-5" })
      }
    ),
    /* @__PURE__ */ jsx(
      "a",
      {
        href: "https://tiktok.com/@womenofourfuture",
        target: "_blank",
        rel: "noreferrer",
        "aria-label": "TikTok",
        className: "hover:text-accent transition-colors",
        children: /* @__PURE__ */ jsx(TikTokIcon, { className: "h-5 w-5" })
      }
    )
  ] });
}
function Starburst({
  children,
  color = "hot-pink",
  className = "",
  rotate = -8,
  size = 200
}) {
  const bg = color === "hot-pink" ? "bg-hot-pink" : color === "baby-blue" ? "bg-baby-blue" : "bg-cream-paper";
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: `relative inline-flex items-center justify-center ${className}`,
      style: { width: size, height: size, transform: `rotate(${rotate}deg)` },
      children: [
        /* @__PURE__ */ jsx("div", { className: `absolute inset-0 starburst ${bg}` }),
        /* @__PURE__ */ jsx("div", { className: "relative z-10 text-center px-6", children })
      ]
    }
  );
}
function Tape({
  className = "",
  rotate = -6,
  color = "blue",
  width = 110
}) {
  const tint = "227, 205, 160";
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: `absolute pointer-events-none ${className}`,
      style: {
        width,
        height: 34,
        background: `linear-gradient(180deg, rgba(${tint},0.35) 0%, rgba(${tint},0.75) 30%, rgba(${tint},0.85) 50%, rgba(${tint},0.75) 70%, rgba(${tint},0.35) 100%)`,
        borderLeft: "1px dashed rgba(0,0,0,0.12)",
        borderRight: "1px dashed rgba(0,0,0,0.12)",
        boxShadow: "0 2px 6px -2px rgba(0,0,0,0.25), inset 0 0 12px rgba(255,255,255,0.4)",
        transform: `rotate(${rotate}deg)`,
        clipPath: "polygon(2% 0%, 98% 4%, 100% 30%, 97% 60%, 99% 100%, 3% 96%, 0% 70%, 2% 35%)"
      }
    }
  );
}
function Sticker({
  children,
  className = "",
  rotate = -3,
  bg = "paper"
}) {
  const cls = bg === "paper" ? "paper" : bg === "pink" ? "paper-pink" : "paper bg-baby-blue";
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: `${cls} px-5 py-3 inline-block ${className}`,
      style: { transform: `rotate(${rotate}deg)`, ["--rot"]: `${rotate}deg` },
      children
    }
  );
}
function Polaroid({
  children,
  caption,
  rotate = -2,
  className = ""
}) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: `bg-cream-paper border-2 border-ink p-3 pb-6 inline-block ${className}`,
      style: {
        transform: `rotate(${rotate}deg)`,
        boxShadow: "4px 4px 0 0 var(--ink), 0 12px 30px -10px rgba(0,0,0,0.25)",
        ["--rot"]: `${rotate}deg`
      },
      children: [
        /* @__PURE__ */ jsx("div", { className: "bg-muted", children }),
        caption && /* @__PURE__ */ jsx("p", { className: "font-script text-2xl text-center mt-3 text-hot-pink", children: caption })
      ]
    }
  );
}
export {
  Polaroid as P,
  SocialIcons as S,
  Tape as T,
  Starburst as a,
  Sticker as b
};
