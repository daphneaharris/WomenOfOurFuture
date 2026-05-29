import { jsxs, jsx } from "react/jsx-runtime";
import { a as Starburst, S as SocialIcons } from "./Decor-n6Ju3lBh.js";
function PageShell({
  eyebrow,
  title,
  children
}) {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen pt-28 pb-24 px-6 md:px-12 max-w-5xl mx-auto", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative mb-12", children: [
      eyebrow && /* @__PURE__ */ jsxs("p", { className: "font-typewriter text-xs tracking-[0.25em] uppercase text-hot-pink mb-3 animate-fade-up", children: [
        "✶ ",
        eyebrow
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "font-script text-6xl md:text-8xl leading-[0.95] text-hot-pink animate-fade-up", children: title }),
      /* @__PURE__ */ jsx("div", { className: "hidden md:block absolute -top-6 -right-4 animate-float", children: /* @__PURE__ */ jsx(Starburst, { size: 120, rotate: 12, color: "baby-blue", children: /* @__PURE__ */ jsxs("span", { className: "font-display text-ink text-sm leading-tight", children: [
        "empowered",
        /* @__PURE__ */ jsx("br", {}),
        "women!"
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "border-t-2 border-dashed border-ink mb-12" }),
    /* @__PURE__ */ jsx("div", { className: "animate-fade-up", style: { animationDelay: "120ms" }, children }),
    /* @__PURE__ */ jsxs("footer", { className: "mt-24 pt-6 border-t-2 border-dashed border-ink flex flex-col md:flex-row gap-4 items-center justify-between font-typewriter text-xs uppercase", children: [
      /* @__PURE__ */ jsx("span", { children: "★ Based in Houston, Texas ★" }),
      /* @__PURE__ */ jsx(SocialIcons, {})
    ] })
  ] });
}
export {
  PageShell as P
};
