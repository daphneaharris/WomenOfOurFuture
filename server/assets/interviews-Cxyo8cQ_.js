import { jsx, jsxs } from "react/jsx-runtime";
import { P as PageShell } from "./PageShell-DluNRqqu.js";
import { a as Starburst } from "./Decor-n6Ju3lBh.js";
import "lucide-react";
function Page() {
  return /* @__PURE__ */ jsx(PageShell, { eyebrow: "In conversation", title: "interviews", children: /* @__PURE__ */ jsxs("div", { className: "py-20 text-center", children: [
    /* @__PURE__ */ jsx("div", { className: "inline-block animate-float", style: {
      ["--rot"]: "4deg"
    }, children: /* @__PURE__ */ jsx(Starburst, { size: 280, rotate: 4, color: "baby-blue", children: /* @__PURE__ */ jsx("span", { className: "font-script text-ink text-5xl block", children: "coming soon" }) }) }),
    /* @__PURE__ */ jsx("p", { className: "mt-10 font-typewriter text-sm max-w-md mx-auto", children: "★ We haven't done any yet, but we're lining up voices we can't wait for you to hear ★" })
  ] }) });
}
export {
  Page as component
};
