import { jsx, jsxs } from "react/jsx-runtime";
import { P as PageShell } from "./PageShell-DluNRqqu.js";
import { S as SocialIcons } from "./Decor-n6Ju3lBh.js";
import { Mail } from "lucide-react";
function Page() {
  return /* @__PURE__ */ jsx(PageShell, { eyebrow: "Say hello", title: "contact us", children: /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-8 mt-8", children: [
    /* @__PURE__ */ jsxs("a", { href: "mailto:WomenOfOurFuture@gmail.com", className: "paper p-8 -rotate-2 hover:rotate-0 hover:bg-secondary transition-all block", children: [
      /* @__PURE__ */ jsx(Mail, { className: "h-8 w-8 mb-6 text-hot-pink" }),
      /* @__PURE__ */ jsx("p", { className: "font-typewriter text-xs tracking-[0.3em] uppercase mb-2", children: "★ Email ★" }),
      /* @__PURE__ */ jsxs("p", { className: "font-script text-3xl md:text-4xl text-hot-pink break-all leading-tight", children: [
        "WomenOfOurFuture",
        /* @__PURE__ */ jsx("br", {}),
        "@gmail.com"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("a", { href: "https://instagram.com/womenofourfuture", target: "_blank", rel: "noreferrer", className: "bg-hot-pink text-cream-paper border-2 border-ink p-8 rotate-2 hover:rotate-0 transition-all block", style: {
      boxShadow: "5px 5px 0 0 var(--ink)"
    }, children: [
      /* @__PURE__ */ jsx("div", { className: "mb-6", children: /* @__PURE__ */ jsx(SocialIcons, {}) }),
      /* @__PURE__ */ jsx("p", { className: "font-typewriter text-xs tracking-[0.3em] uppercase opacity-80 mb-2", children: "★ Socials ★" }),
      /* @__PURE__ */ jsx("p", { className: "font-script text-4xl md:text-5xl", children: "@womenofourfuture" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 font-typewriter text-xs", children: "Instagram + TikTok" })
    ] })
  ] }) });
}
export {
  Page as component
};
