import { jsxs, jsx } from "react/jsx-runtime";
import { P as PageShell } from "./PageShell-DluNRqqu.js";
import { ExternalLink } from "lucide-react";
import "./Decor-n6Ju3lBh.js";
const articles = [{
  title: "From Suffrage Movements to #MeToo: The Enduring Global Fight for Gender Equality",
  source: "Global Affairs Review",
  url: "https://www.google.com/search?q=From+Suffrage+Movements+to+%23MeToo+The+Enduring+Global+Fight+for+Gender+Equality"
}, {
  title: "Feminism's Journey: From Equality to the Erasure of Womanhood",
  source: "Essay",
  url: "https://www.google.com/search?q=Feminism%27s+Journey+From+Equality+to+the+Erasure+of+Womanhood"
}, {
  title: "History, Feminism and the Feeling Woman",
  source: "History Workshop Journal · Oxford Academic",
  url: "https://academic.oup.com/hwj"
}, {
  title: "Women's Work Is Devalued Under Capitalism",
  source: "Essay",
  url: "https://www.google.com/search?q=Women%27s+Work+Is+Devalued+Under+Capitalism"
}];
function Page() {
  return /* @__PURE__ */ jsxs(PageShell, { eyebrow: "The reading list", title: "must reads", children: [
    /* @__PURE__ */ jsx("p", { className: "font-typewriter text-sm mb-10 max-w-xl", children: "★ A curated stack of writing that has informed and challenged us ★" }),
    /* @__PURE__ */ jsx("ol", { className: "space-y-5", children: articles.map((a, i) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: a.url, target: "_blank", rel: "noreferrer", className: `group block paper p-6 ${i % 2 === 0 ? "-rotate-1" : "rotate-1"} hover:rotate-0 hover:bg-secondary transition-all`, children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
      /* @__PURE__ */ jsxs("span", { className: "font-script text-5xl text-hot-pink leading-none shrink-0", children: [
        i + 1,
        "."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-display text-xl md:text-2xl leading-snug", children: a.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 font-typewriter text-xs tracking-[0.2em] uppercase text-ink/60", children: a.source })
      ] }),
      /* @__PURE__ */ jsx(ExternalLink, { className: "h-4 w-4 mt-2 opacity-60" })
    ] }) }) }, a.title)) })
  ] });
}
export {
  Page as component
};
