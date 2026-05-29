import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { a as Starburst, S as SocialIcons, b as Sticker, T as Tape, P as Polaroid } from "./Decor-n6Ju3lBh.js";
const whisperWoman = "/WomenOfOurFuture/assets/whisper-woman-BgvQd9gF.png";
const lips = "/WomenOfOurFuture/assets/lips-BcVLzdKO.png";
const popSpeakerGirl = "/WomenOfOurFuture/assets/pop-speaker-girl-DevPS-LI.png";
const mailbox = "/WomenOfOurFuture/assets/mailbox-C_Znkl6t.png";
function Landing() {
  const [stage, setStage] = useState("splash");
  if (stage === "splash") return /* @__PURE__ */ jsx(Splash, { onEnter: () => setStage("intro") });
  if (stage === "intro") return /* @__PURE__ */ jsx(Intro, { onContinue: () => setStage("home") });
  return /* @__PURE__ */ jsx(Home, {});
}
function Splash({
  onEnter
}) {
  return /* @__PURE__ */ jsxs("button", { onClick: onEnter, className: "fixed inset-0 w-screen h-screen overflow-hidden flex flex-col items-center justify-center text-center px-6 cursor-pointer group", "aria-label": "Enter site", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-10 left-10 animate-float", style: {
      ["--rot"]: "-15deg"
    }, children: /* @__PURE__ */ jsx(Starburst, { size: 140, rotate: -15, color: "hot-pink", children: /* @__PURE__ */ jsx("span", { className: "font-script text-cream-paper text-3xl", children: "hello!" }) }) }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-32 right-10 animate-float", style: {
      ["--rot"]: "12deg",
      animationDelay: "0.5s"
    }, children: /* @__PURE__ */ jsx(Starburst, { size: 110, rotate: 12, color: "baby-blue", children: /* @__PURE__ */ jsxs("span", { className: "font-display text-ink text-xs leading-tight", children: [
      "est.",
      /* @__PURE__ */ jsx("br", {}),
      "2026"
    ] }) }) }),
    /* @__PURE__ */ jsx("img", { src: popSpeakerGirl, alt: "", className: "absolute top-16 right-16 w-44 object-contain animate-wiggle hidden md:block", loading: "eager" }),
    /* @__PURE__ */ jsx("img", { src: whisperWoman, alt: "", className: "absolute bottom-10 left-10 w-40 object-contain hidden md:block", style: {
      transform: "rotate(-6deg)"
    }, loading: "eager" }),
    /* @__PURE__ */ jsxs("div", { className: "animate-pop relative", children: [
      /* @__PURE__ */ jsx("p", { className: "font-typewriter text-xs md:text-sm tracking-[0.4em] uppercase text-hot-pink mb-6", children: "✶ ✶ ✶ Welcome to ✶ ✶ ✶" }),
      /* @__PURE__ */ jsxs("h1", { className: "font-script text-7xl md:text-9xl text-ink leading-[0.9]", children: [
        "Women Of",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("span", { className: "text-hot-pink italic", children: "Our Future" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 inline-block paper px-6 py-2 -rotate-2", children: /* @__PURE__ */ jsx("p", { className: "font-typewriter text-xs tracking-[0.3em] uppercase", children: "Tap anywhere to enter →" }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "absolute bottom-8 left-0 right-0 flex flex-col items-center gap-3", children: [
      /* @__PURE__ */ jsx(SocialIcons, {}),
      /* @__PURE__ */ jsx("p", { className: "font-typewriter text-[11px] tracking-[0.3em] uppercase", children: "★ Based in Houston, Texas ★" })
    ] })
  ] });
}
function Intro({
  onContinue
}) {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex items-center justify-center px-6 py-24 relative", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 left-4 hidden lg:block animate-float", style: {
      ["--rot"]: "-10deg"
    }, children: /* @__PURE__ */ jsx(Starburst, { size: 200, rotate: -10, color: "hot-pink", children: /* @__PURE__ */ jsx("span", { className: "font-script text-cream-paper text-2xl", children: "speak up!" }) }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-3xl relative", children: [
      /* @__PURE__ */ jsx("div", { className: "flex justify-center mb-8", children: /* @__PURE__ */ jsx(Sticker, { rotate: -1, bg: "pink", children: /* @__PURE__ */ jsx("p", { className: "font-typewriter text-base tracking-[0.3em] uppercase px-2 py-1", children: "★ Who we are ★" }) }) }),
      /* @__PURE__ */ jsxs("div", { className: "paper p-8 md:p-12 relative animate-fade-up", style: {
        animationDelay: "100ms"
      }, children: [
        /* @__PURE__ */ jsx(Tape, { className: "-top-5 left-12", rotate: -8, color: "blue", width: 150 }),
        /* @__PURE__ */ jsx(Tape, { className: "-top-5 right-16", rotate: 6, color: "pink", width: 150 }),
        /* @__PURE__ */ jsxs("p", { className: "font-display text-2xl md:text-4xl leading-[1.25] text-ink", children: [
          "We are a ",
          /* @__PURE__ */ jsx("span", { className: "text-hot-pink", children: "student-led" }),
          " organization trying to make an impact on the world by advocating and speaking up for the women who can't. The new generation is the voice of the people, and we are here to make the world we live in better by spreading awareness of women's issues and ways",
          " ",
          /* @__PURE__ */ jsx("span", { className: "font-script text-hot-pink text-5xl md:text-6xl", children: "YOU" }),
          " ",
          "can help."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-6 font-typewriter text-sm md:text-base leading-relaxed text-ink/80", children: "We stand for equality for everyone around the world, and the first step is for half of the world's population to have equality, no matter where they are." })
      ] }),
      /* @__PURE__ */ jsxs("button", { onClick: onContinue, className: "mt-12 mx-auto flex flex-col items-center gap-2 group", "aria-label": "Continue to home", children: [
        /* @__PURE__ */ jsx("span", { className: "paper-pink px-6 py-3 font-typewriter text-xs tracking-[0.3em] uppercase group-hover:rotate-3 transition-transform", children: "keep going ↓" }),
        /* @__PURE__ */ jsx(ChevronDown, { className: "h-6 w-6 animate-bounce-soft text-hot-pink" })
      ] })
    ] })
  ] });
}
const quotes = [{
  text: "Both men and women should feel free to be sensitive. Both men and women should feel free to be strong.",
  author: "Emma Watson"
}, {
  text: "I am not my hair, clothes, or body... I am powerful.",
  author: "Nia Shanks"
}];
const leaders = [{
  name: "Daphne Harris",
  age: 16,
  bio: "I started Women of Our Future because as a woman I have come face to face with misogyny, not only by men but also women. Eventually I asked myself: why am I just sitting here taking it when I could be doing something to help change it?",
  interests: ["Photography", "Singing", "Ballet", "Reading"],
  rotate: -2,
  color: "pink"
}, {
  name: "Sophie Gibson",
  age: 16,
  bio: "I'm going into my junior year of high school. I'm passionate about women's rights and want to make a difference, speaking out against the patriarchy and educating others about the challenges women face day to day.",
  interests: ["Painting", "Drawing", "Photography", "Creative Media"],
  rotate: 2,
  color: "blue"
}];
function Home() {
  const [suggestion, setSuggestion] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen pt-24 pb-24 px-6 md:px-12 animate-fade-in", children: [
    /* @__PURE__ */ jsx("header", { className: "max-w-7xl mx-auto mb-20 relative", children: /* @__PURE__ */ jsxs("div", { className: "border-2 border-ink grid md:grid-cols-[1fr_auto_1fr] gap-6 md:gap-8 items-center px-6 md:px-8 py-5", style: {
      background: "oklch(0.78 0.13 0)",
      boxShadow: "5px 5px 0 0 var(--ink)"
    }, children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-xs justify-self-start -rotate-1", children: [
        /* @__PURE__ */ jsxs("p", { className: "font-display text-sm md:text-base leading-snug text-ink", children: [
          '"',
          quotes[0].text,
          '"'
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "mt-1 font-script text-xl text-ink", children: [
          "— ",
          quotes[0].author
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "text-center px-2", children: [
        /* @__PURE__ */ jsx("h1", { className: "font-script text-4xl md:text-6xl leading-[0.85] text-ink", children: "Women of" }),
        /* @__PURE__ */ jsx("h1", { className: "font-script text-4xl md:text-6xl leading-[0.85] text-ink italic", children: "Our Future" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-xs justify-self-end rotate-1 text-right", children: [
        /* @__PURE__ */ jsxs("p", { className: "font-display text-sm md:text-base leading-snug text-ink", children: [
          '"',
          quotes[1].text,
          '"'
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "mt-1 font-script text-xl text-ink", children: [
          "— ",
          quotes[1].author
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "max-w-5xl mx-auto mb-16 relative", children: /* @__PURE__ */ jsxs("div", { className: "stripes-pink p-6 md:p-10 border-2 border-ink relative", style: {
      boxShadow: "5px 5px 0 0 var(--ink)"
    }, children: [
      /* @__PURE__ */ jsx(Tape, { className: "-top-3 left-1/2 -translate-x-1/2", rotate: 2, width: 120, color: "cream" }),
      /* @__PURE__ */ jsx("p", { className: "font-typewriter text-xs tracking-[0.3em] uppercase mb-3", children: "★ This week we're advocating for ★" }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("h2", { className: "font-script text-5xl md:text-7xl leading-[0.95] text-hot-pink", children: [
          "Pressures Girls",
          /* @__PURE__ */ jsx("br", {}),
          "Face Online"
        ] }),
        /* @__PURE__ */ jsx("a", { href: "https://instagram.com/womenof.ourfuture", target: "_blank", rel: "noopener noreferrer", className: "font-typewriter text-xs tracking-[0.2em] uppercase underline decoration-hot-pink hover:text-hot-pink transition-colors shrink-0 pb-1", children: "@womenof.ourfuture" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 font-display text-xl md:text-2xl text-ink", children: "& how we can support each other in digital spaces." }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 font-typewriter text-sm leading-relaxed", children: "Every week we focus on one issue affecting women globally. Follow our socials for daily posts, resources, and concrete actions you can take." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "max-w-4xl mx-auto mb-24 relative", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8 items-center", children: [
      /* @__PURE__ */ jsxs("a", { href: "https://www.change.org/p/harsher-punishments-for-violence-against-women-0f62823a-502b-4aca-9a1f-c30d769080bf/dashboard/decision-maker", target: "_blank", rel: "noopener noreferrer", className: "group relative block border-4 border-ink p-6 md:p-7 bg-hot-pink text-cream-paper overflow-hidden transition-transform hover:-translate-y-1 hover:rotate-[-1deg]", style: {
        boxShadow: "8px 8px 0 0 var(--ink)",
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.35) 1.5px, transparent 1.6px)",
        backgroundSize: "10px 10px"
      }, children: [
        /* @__PURE__ */ jsx("p", { className: "font-typewriter text-[10px] tracking-[0.3em] uppercase bg-cream-paper text-ink inline-block px-2 py-0.5 border-2 border-ink mb-3", children: "✦ Sign the petition" }),
        /* @__PURE__ */ jsxs("h3", { className: "font-display font-black text-2xl md:text-3xl leading-[0.95] uppercase mb-5 drop-shadow-[3px_3px_0_var(--ink)]", children: [
          "Harsher",
          /* @__PURE__ */ jsx("br", {}),
          "Punishments",
          /* @__PURE__ */ jsx("br", {}),
          "for Violence",
          /* @__PURE__ */ jsx("br", {}),
          "Against Women!"
        ] }),
        /* @__PURE__ */ jsx("span", { className: "inline-block bg-cream-paper text-ink border-2 border-ink font-display font-black text-base md:text-lg uppercase tracking-[0.15em] px-5 py-3 group-hover:bg-baby-blue transition-colors", style: {
          boxShadow: "4px 4px 0 0 var(--ink)"
        }, children: "Sign on Change.org →" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
        /* @__PURE__ */ jsx("img", { src: mailbox, alt: "Suggestion mailbox", width: 512, height: 512, loading: "lazy", className: "w-44 md:w-52 -mb-2" }),
        /* @__PURE__ */ jsxs("div", { className: "w-full bg-cream-paper border-2 border-ink p-5 md:p-6 relative", style: {
          boxShadow: "5px 5px 0 0 var(--ink)"
        }, children: [
          /* @__PURE__ */ jsx("p", { className: "font-display text-xl md:text-2xl font-semibold text-ink text-center mb-4", children: "Suggestion Box" }),
          submitted ? /* @__PURE__ */ jsx("p", { className: "font-script text-3xl text-hot-pink text-center", children: "thanks babe! ♡" }) : /* @__PURE__ */ jsxs("form", { onSubmit: (e) => {
            e.preventDefault();
            if (suggestion.trim()) setSubmitted(true);
          }, className: "space-y-3", children: [
            /* @__PURE__ */ jsx("textarea", { value: suggestion, onChange: (e) => setSuggestion(e.target.value), placeholder: "What should we cover next?", rows: 3, className: "w-full bg-background border-2 border-ink p-3 font-typewriter text-sm focus:outline-none resize-none" }),
            /* @__PURE__ */ jsx("button", { type: "submit", className: "w-full bg-hot-pink text-cream-paper border-2 border-ink py-2.5 font-typewriter text-xs tracking-[0.3em] uppercase hover:bg-ink transition-colors", style: {
              boxShadow: "3px 3px 0 0 var(--ink)"
            }, children: "Drop it in ✉" })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto mb-24 relative", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16 relative", children: [
        /* @__PURE__ */ jsx("img", { src: lips, alt: "", className: "w-20 mx-auto mb-2 animate-wiggle", width: 1024, height: 1024, loading: "lazy" }),
        /* @__PURE__ */ jsx("p", { className: "font-typewriter text-xs tracking-[0.3em] uppercase text-hot-pink mb-2", children: "★ Meet the founders ★" }),
        /* @__PURE__ */ jsx("h2", { className: "font-script text-6xl md:text-8xl text-ink", children: "who leads it" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 gap-12 md:gap-20", children: leaders.map((l, i) => /* @__PURE__ */ jsxs("article", { className: `relative ${i % 2 === 0 ? "md:mt-0" : "md:mt-16"}`, children: [
        /* @__PURE__ */ jsx(Polaroid, { caption: l.name.split(" ")[0], rotate: l.rotate, children: /* @__PURE__ */ jsx("div", { className: "aspect-[4/5] w-full stripes-pink flex items-center justify-center halftone text-hot-pink/30", children: /* @__PURE__ */ jsx("span", { className: "font-script text-9xl text-hot-pink/60", children: l.name.split(" ").map((n) => n[0]).join("") }) }) }),
        /* @__PURE__ */ jsxs("div", { className: `paper p-6 mt-6 ${i % 2 === 0 ? "-rotate-1" : "rotate-1"}`, children: [
          /* @__PURE__ */ jsx("h3", { className: "font-display text-3xl text-hot-pink", children: l.name }),
          /* @__PURE__ */ jsxs("p", { className: "font-typewriter text-xs tracking-[0.2em] uppercase text-ink/60 mt-1 mb-4", children: [
            "Co-founder · age ",
            l.age
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "font-typewriter text-sm leading-relaxed", children: [
            '"',
            l.bio,
            '"'
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2 mt-4 pt-4 border-t-2 border-dashed border-ink/30", children: l.interests.map((int) => /* @__PURE__ */ jsx("span", { className: `text-[10px] tracking-[0.2em] uppercase font-typewriter px-2 py-1 border border-ink ${l.color === "pink" ? "bg-secondary" : "bg-baby-blue"}`, children: int }, int)) })
        ] })
      ] }, l.name)) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-3xl mx-auto text-center pt-12 relative", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute -top-4 left-1/4 hidden md:block animate-float", style: {
        ["--rot"]: "-10deg"
      }, children: /* @__PURE__ */ jsx(Starburst, { size: 100, rotate: -10, color: "baby-blue", children: /* @__PURE__ */ jsx("span", { className: "font-script text-ink text-xl", children: "join us!" }) }) }),
      /* @__PURE__ */ jsx("h2", { className: "font-script text-6xl md:text-8xl text-hot-pink mb-4", children: "support us" }),
      /* @__PURE__ */ jsx("p", { className: "font-typewriter text-sm tracking-wide text-ink/70 mb-10 max-w-md mx-auto", children: "Follow, share, listen. Every repost is a voice amplified, every conversation a door opened." }),
      /* @__PURE__ */ jsx("a", { href: "https://instagram.com/womenofourfuture", target: "_blank", rel: "noreferrer", className: "inline-block bg-hot-pink text-cream-paper border-2 border-ink px-10 py-5 font-typewriter text-xs tracking-[0.4em] uppercase hover:bg-ink transition-colors", style: {
        boxShadow: "5px 5px 0 0 var(--ink)"
      }, children: "Follow on Instagram ★" })
    ] }),
    /* @__PURE__ */ jsxs("footer", { className: "mt-32 pt-6 border-t-2 border-dashed border-ink max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between font-typewriter text-xs uppercase", children: [
      /* @__PURE__ */ jsx("span", { children: "★ Based in Houston, Texas ★" }),
      /* @__PURE__ */ jsx(SocialIcons, {}),
      /* @__PURE__ */ jsx(Link, { to: "/contact", className: "hover:text-hot-pink", children: "Contact us →" })
    ] })
  ] });
}
export {
  Landing as component
};
