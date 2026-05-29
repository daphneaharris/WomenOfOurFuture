import { jsxs, jsx } from "react/jsx-runtime";
import { P as PageShell } from "./PageShell-DluNRqqu.js";
import { b as Sticker } from "./Decor-n6Ju3lBh.js";
import { ExternalLink } from "lucide-react";
const orgs = [{
  name: "Women for Women International",
  desc: "Supporting women survivors of war to rebuild their lives.",
  url: "https://www.womenforwomen.org/"
}, {
  name: "World Women Organization (UNWWO)",
  desc: "A global network advocating for women's rights worldwide.",
  url: "https://unwwo.org/"
}, {
  name: "Dress for Success",
  desc: "Empowering women to achieve economic independence.",
  url: "https://dressforsuccess.org/"
}, {
  name: "Houston Area Women's Center",
  desc: "Local Houston resource, accepting in-kind donations.",
  url: "https://hawc.org/in-kind-non-monetary-donations/"
}];
function Page() {
  return /* @__PURE__ */ jsxs(PageShell, { eyebrow: "Causes we stand with", title: "orgs we love", children: [
    /* @__PURE__ */ jsx(Sticker, { rotate: -2, bg: "pink", className: "mb-10", children: /* @__PURE__ */ jsx("p", { className: "font-typewriter text-sm", children: "✶ These orgs are doing the on-the-ground work, learn from them, donate to them, share them ✶" }) }),
    /* @__PURE__ */ jsx("ul", { className: "space-y-5", children: orgs.map((o, i) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: o.url, target: "_blank", rel: "noreferrer", className: `group block paper p-6 hover:bg-secondary transition-colors ${i % 2 === 0 ? "-rotate-1" : "rotate-1"} hover:rotate-0`, children: /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-6", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-script text-3xl md:text-4xl text-hot-pink group-hover:text-ink transition-colors", children: o.name }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 font-typewriter text-sm", children: o.desc })
      ] }),
      /* @__PURE__ */ jsx(ExternalLink, { className: "h-5 w-5 mt-2 shrink-0 opacity-60 group-hover:opacity-100" })
    ] }) }) }, o.name)) })
  ] });
}
export {
  Page as component
};
