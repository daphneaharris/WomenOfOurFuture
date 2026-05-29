import { jsxs, jsx } from "react/jsx-runtime";
import { P as PageShell } from "./PageShell-DluNRqqu.js";
import { b as Sticker } from "./Decor-n6Ju3lBh.js";
import "lucide-react";
const positions = [{
  title: "Member",
  desc: "Repost our posts, give us suggestions, come to and support our projects, and just engage with us.",
  reqs: "Must have social media and stay up to date on current topics affecting women."
}, {
  title: "Graphic Designer",
  desc: "Help design graphics, write captions, and post them.",
  reqs: "Knows Canva, strong team work ethic, writes with correct spelling and grammar."
}, {
  title: "TikTok / Reel Creators",
  desc: "Create reels and TikToks for us, staying up to date with trends and ideas to grow engagement.",
  reqs: "Has TikTok and Instagram, comfortable on camera, strong speaking skills."
}, {
  title: "Authors",
  desc: "We want to publish YOUR articles. Email us a copy at WomenOfOurFuture@gmail.com, we'll give you full credit.",
  reqs: "Topic relates to our cause, open to constructive criticism, skilled writer."
}];
function Page() {
  return /* @__PURE__ */ jsxs(PageShell, { eyebrow: "Open call", title: "join the movement", children: [
    /* @__PURE__ */ jsxs("div", { className: "paper-pink p-6 md:p-8 mb-12 -rotate-1", children: [
      /* @__PURE__ */ jsx("p", { className: "font-display text-xl md:text-2xl leading-relaxed", children: "Before you apply, really take a second and think, are you willing to take the time out of your day to do what your position would entail? We're looking for hardworking individuals who can work in a team setting." }),
      /* @__PURE__ */ jsx(Sticker, { rotate: 3, bg: "paper", className: "mt-5", children: /* @__PURE__ */ jsx("p", { className: "font-typewriter text-xs tracking-[0.3em] uppercase text-hot-pink", children: "✶ Must be 15+ for all positions ✶" }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "space-y-6", children: positions.map((p, i) => /* @__PURE__ */ jsxs("article", { className: `paper p-6 md:p-8 ${i % 2 === 0 ? "-rotate-1" : "rotate-1"}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-baseline gap-4 mb-4", children: [
        /* @__PURE__ */ jsxs("span", { className: "font-script text-5xl text-hot-pink leading-none", children: [
          i + 1,
          "."
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl md:text-4xl", children: p.title })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "font-typewriter text-base leading-relaxed mb-4", children: p.desc }),
      /* @__PURE__ */ jsx("div", { className: "border-t-2 border-dashed border-ink/30 pt-3", children: /* @__PURE__ */ jsxs("p", { className: "font-typewriter text-sm", children: [
        /* @__PURE__ */ jsx("span", { className: "text-hot-pink tracking-[0.2em] uppercase mr-2 text-xs", children: "★ Reqs:" }),
        p.reqs
      ] }) })
    ] }, p.title)) }),
    /* @__PURE__ */ jsxs("div", { className: "mt-16 text-center bg-hot-pink text-cream-paper border-2 border-ink p-10 -rotate-1", style: {
      boxShadow: "6px 6px 0 0 var(--ink)"
    }, children: [
      /* @__PURE__ */ jsx("p", { className: "font-typewriter text-xs tracking-[0.3em] uppercase opacity-80 mb-3", children: "✶ Questions or new ideas? ✶" }),
      /* @__PURE__ */ jsx("h3", { className: "font-script text-5xl md:text-7xl mb-5", children: "get in touch" }),
      /* @__PURE__ */ jsx("a", { href: "mailto:WomenOfOurFuture@gmail.com", className: "font-typewriter text-base md:text-lg underline underline-offset-4 hover:text-baby-blue transition-colors break-all", children: "WomenOfOurFuture@gmail.com" })
    ] })
  ] });
}
export {
  Page as component
};
