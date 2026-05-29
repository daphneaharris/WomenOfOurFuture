import { jsx, jsxs } from "react/jsx-runtime";
import { P as PageShell } from "./PageShell-DluNRqqu.js";
import { a as Starburst } from "./Decor-n6Ju3lBh.js";
import "lucide-react";
function Page() {
  return /* @__PURE__ */ jsx(PageShell, { eyebrow: "In the works", title: "our projects", children: /* @__PURE__ */ jsxs("div", { className: "py-20 text-center relative", children: [
    /* @__PURE__ */ jsx("div", { className: "inline-block animate-float", style: {
      ["--rot"]: "-6deg"
    }, children: /* @__PURE__ */ jsx(Starburst, { size: 300, rotate: -6, color: "hot-pink", children: /* @__PURE__ */ jsxs("span", { className: "font-script text-cream-paper text-5xl md:text-6xl block", children: [
      "coming",
      /* @__PURE__ */ jsx("br", {}),
      "soon!"
    ] }) }) }),
    /* @__PURE__ */ jsx("p", { className: "mt-10 font-typewriter text-sm max-w-md mx-auto", children: "★ We're cooking up something meaningful. Follow along on Instagram to be the first to know ★" })
  ] }) });
}
export {
  Page as component
};
