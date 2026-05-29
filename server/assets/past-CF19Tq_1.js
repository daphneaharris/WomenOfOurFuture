import { jsxs, jsx } from "react/jsx-runtime";
import { P as PageShell } from "./PageShell-DluNRqqu.js";
import { b as Sticker } from "./Decor-n6Ju3lBh.js";
import "lucide-react";
const archive = [{
  week: "Week 03",
  topic: "Equal pay & the global wage gap"
}, {
  week: "Week 02",
  topic: "Maternal healthcare access in rural communities"
}, {
  week: "Week 01",
  topic: "Why women's voices are missing from leadership"
}];
function Page() {
  return /* @__PURE__ */ jsxs(PageShell, { eyebrow: "The archive", title: "the past", children: [
    /* @__PURE__ */ jsx(Sticker, { rotate: -2, bg: "pink", className: "mb-10", children: /* @__PURE__ */ jsx("p", { className: "font-typewriter text-sm", children: "★ Everything we have already talked about ★" }) }),
    /* @__PURE__ */ jsx("ul", { className: "space-y-4", children: archive.map((a, i) => /* @__PURE__ */ jsxs("li", { className: `paper p-6 ${i % 2 === 0 ? "-rotate-1" : "rotate-1"} flex flex-col md:flex-row md:items-baseline gap-4`, children: [
      /* @__PURE__ */ jsx("span", { className: "paper-pink px-3 py-1 font-typewriter text-xs tracking-[0.2em] uppercase shrink-0", children: a.week }),
      /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl md:text-3xl", children: a.topic })
    ] }, a.week)) })
  ] });
}
export {
  Page as component
};
