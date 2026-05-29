import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { SocialIcons } from "@/components/SocialIcons";
import { Starburst, Tape, Sticker, Polaroid } from "@/components/Decor";
import megaphoneWoman from "@/assets/megaphone-woman.png";
import whisperWoman from "@/assets/whisper-woman.png";
import lips from "@/assets/lips.png";
import popSpeakerGirl from "@/assets/pop-speaker-girl.png";
import mailbox from "@/assets/mailbox.png";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  const [stage, setStage] = useState<"splash" | "intro" | "home">("splash");

  if (stage === "splash") return <Splash onEnter={() => setStage("intro")} />;
  if (stage === "intro") return <Intro onContinue={() => setStage("home")} />;
  return <Home />;
}

/* ---------- SPLASH ---------- */
function Splash({ onEnter }: { onEnter: () => void }) {
  return (
    <button
      onClick={onEnter}
      className="fixed inset-0 w-screen h-screen overflow-hidden flex flex-col items-center justify-center text-center px-6 cursor-pointer group"
      aria-label="Enter site"
    >
      {/* Decorative bursts */}
      <div className="absolute top-10 left-10 animate-float" style={{ ['--rot' as string]: '-15deg' }}>
        <Starburst size={140} rotate={-15} color="hot-pink">
          <span className="font-script text-cream-paper text-3xl">hello!</span>
        </Starburst>
      </div>
      <div className="absolute bottom-32 right-10 animate-float" style={{ ['--rot' as string]: '12deg', animationDelay: '0.5s' }}>
        <Starburst size={110} rotate={12} color="baby-blue">
          <span className="font-display text-ink text-xs leading-tight">
            est.
            <br />
            2026
          </span>
        </Starburst>
      </div>
      <img
        src={popSpeakerGirl}
        alt=""
        className="absolute top-16 right-16 w-44 object-contain animate-wiggle hidden md:block"
        loading="eager"
      />
      <img
        src={whisperWoman}
        alt=""
        className="absolute bottom-10 left-10 w-40 object-contain hidden md:block"
        style={{ transform: "rotate(-6deg)" }}
        loading="eager"
      />

      <div className="animate-pop relative">
        <p className="font-typewriter text-xs md:text-sm tracking-[0.4em] uppercase text-hot-pink mb-6">
          ✶ ✶ ✶ Welcome to ✶ ✶ ✶
        </p>
        <h1 className="font-script text-7xl md:text-9xl text-ink leading-[0.9]">
          Women Of
          <br />
          <span className="text-hot-pink italic">Our Future</span>
        </h1>
        <div className="mt-10 inline-block paper px-6 py-2 -rotate-2">
          <p className="font-typewriter text-xs tracking-[0.3em] uppercase">
            Tap anywhere to enter →
          </p>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-3">
        <SocialIcons />
        <p className="font-typewriter text-[11px] tracking-[0.3em] uppercase">
          ★ Based in Houston, Texas ★
        </p>
      </div>
    </button>
  );
}

/* ---------- INTRO ---------- */
function Intro({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 relative">
      <div className="absolute bottom-20 left-4 hidden lg:block animate-float" style={{ ['--rot' as string]: '-10deg' }}>
        <Starburst size={200} rotate={-10} color="hot-pink">
          <span className="font-script text-cream-paper text-2xl">speak up!</span>
        </Starburst>
      </div>

      <div className="max-w-3xl relative">
        <div className="flex justify-center mb-8">
          <Sticker rotate={-1} bg="pink">
            <p className="font-typewriter text-base tracking-[0.3em] uppercase px-2 py-1">★ Who we are ★</p>
          </Sticker>
        </div>

        <div className="paper p-8 md:p-12 relative animate-fade-up" style={{ animationDelay: "100ms" }}>
          <Tape className="-top-5 left-12" rotate={-8} color="blue" width={150} />
          <Tape className="-top-5 right-16" rotate={6} color="pink" width={150} />

          <p className="font-display text-2xl md:text-4xl leading-[1.25] text-ink">
            We are a <span className="text-hot-pink">student-led</span> organization
            trying to make an impact on the world by advocating and speaking up for the
            women who can't. The new generation is the voice of the people, and we are
            here to make the world we live in better by spreading awareness of women's
            issues and ways{" "}
            <span className="font-script text-hot-pink text-5xl md:text-6xl">YOU</span>{" "}
            can help.
          </p>
          <p className="mt-6 font-typewriter text-sm md:text-base leading-relaxed text-ink/80">
            We stand for equality for everyone around the world, and the first step is
            for half of the world's population to have equality, no matter where they are.
          </p>
        </div>

        <button
          onClick={onContinue}
          className="mt-12 mx-auto flex flex-col items-center gap-2 group"
          aria-label="Continue to home"
        >
          <span className="paper-pink px-6 py-3 font-typewriter text-xs tracking-[0.3em] uppercase group-hover:rotate-3 transition-transform">
            keep going ↓
          </span>
          <ChevronDown className="h-6 w-6 animate-bounce-soft text-hot-pink" />
        </button>
      </div>
    </div>
  );
}

/* ---------- HOME ---------- */
const quotes = [
  {
    text: "Both men and women should feel free to be sensitive. Both men and women should feel free to be strong.",
    author: "Emma Watson",
  },
  {
    text: "I am not my hair, clothes, or body... I am powerful.",
    author: "Nia Shanks",
  },
];

const leaders = [
  {
    name: "Daphne Harris",
    age: 16,
    bio: "I started Women of Our Future because as a woman I have come face to face with misogyny, not only by men but also women. Eventually I asked myself: why am I just sitting here taking it when I could be doing something to help change it?",
    interests: ["Photography", "Singing", "Ballet", "Reading"],
    rotate: -2,
    color: "pink" as const,
  },
  {
    name: "Sophie Gibson",
    age: 16,
    bio: "I'm going into my junior year of high school. I'm passionate about women's rights and want to make a difference, speaking out against the patriarchy and educating others about the challenges women face day to day.",
    interests: ["Painting", "Drawing", "Photography", "Creative Media"],
    rotate: 2,
    color: "blue" as const,
  },
];

function Home() {
  const [suggestion, setSuggestion] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen pt-24 pb-24 px-6 md:px-12 animate-fade-in">
      {/* HEADER */}
      <header className="max-w-7xl mx-auto mb-20 relative">
        <div
          className="border-2 border-ink grid md:grid-cols-[1fr_auto_1fr] gap-6 md:gap-8 items-center px-6 md:px-8 py-5"
          style={{
            background: "oklch(0.78 0.13 0)",
            boxShadow: "5px 5px 0 0 var(--ink)",
          }}
        >
          {/* Left quote */}
          <div className="max-w-xs justify-self-start -rotate-1">
            <p className="font-display text-sm md:text-base leading-snug text-ink">
              "{quotes[0].text}"
            </p>
            <p className="mt-1 font-script text-xl text-ink">— {quotes[0].author}</p>
          </div>

          {/* Title */}
          <div className="text-center px-2">
            <h1 className="font-script text-4xl md:text-6xl leading-[0.85] text-ink">
              Women of
            </h1>
            <h1 className="font-script text-4xl md:text-6xl leading-[0.85] text-ink italic">
              Our Future
            </h1>
          </div>

          {/* Right quote */}
          <div className="max-w-xs justify-self-end rotate-1 text-right">
            <p className="font-display text-sm md:text-base leading-snug text-ink">
              "{quotes[1].text}"
            </p>
            <p className="mt-1 font-script text-xl text-ink">— {quotes[1].author}</p>
          </div>
        </div>

      </header>

      {/* WEEKLY */}
      <section className="max-w-5xl mx-auto mb-16 relative">
        <div className="stripes-pink p-6 md:p-10 border-2 border-ink relative" style={{ boxShadow: "5px 5px 0 0 var(--ink)" }}>
          <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={2} width={120} color="cream" />
          <p className="font-typewriter text-xs tracking-[0.3em] uppercase mb-3">
            ★ This week we're advocating for ★
          </p>
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-script text-5xl md:text-7xl leading-[0.95] text-hot-pink">
              Pressures Girls
              <br />
              Face Online
            </h2>
            <a
              href="https://instagram.com/womenof.ourfuture"
              target="_blank"
              rel="noopener noreferrer"
              className="font-typewriter text-xs tracking-[0.2em] uppercase underline decoration-hot-pink hover:text-hot-pink transition-colors shrink-0 pb-1"
            >
              @womenof.ourfuture
            </a>
          </div>
          <p className="mt-4 font-display text-xl md:text-2xl text-ink">
            & how we can support each other in digital spaces.
          </p>
          <p className="mt-4 font-typewriter text-sm leading-relaxed">
            Every week we focus on one issue affecting women globally. Follow our socials
            for daily posts, resources, and concrete actions you can take.
          </p>
        </div>
      </section>

      {/* PETITION + SUGGESTION MAILBOX */}
      <section className="max-w-4xl mx-auto mb-24 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <a
            href="https://www.change.org/p/harsher-punishments-for-violence-against-women-0f62823a-502b-4aca-9a1f-c30d769080bf/dashboard/decision-maker"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block border-4 border-ink p-6 md:p-7 bg-hot-pink text-cream-paper overflow-hidden transition-transform hover:-translate-y-1 hover:rotate-[-1deg]"
            style={{
              boxShadow: "8px 8px 0 0 var(--ink)",
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.35) 1.5px, transparent 1.6px)",
              backgroundSize: "10px 10px",
            }}
          >
            <p className="font-typewriter text-[10px] tracking-[0.3em] uppercase bg-cream-paper text-ink inline-block px-2 py-0.5 border-2 border-ink mb-3">
              ✦ Sign the petition
            </p>
            <h3 className="font-display font-black text-2xl md:text-3xl leading-[0.95] uppercase mb-5 drop-shadow-[3px_3px_0_var(--ink)]">
              Harsher<br />Punishments<br />for Violence<br />Against Women!
            </h3>
            <span
              className="inline-block bg-cream-paper text-ink border-2 border-ink font-display font-black text-base md:text-lg uppercase tracking-[0.15em] px-5 py-3 group-hover:bg-baby-blue transition-colors"
              style={{ boxShadow: "4px 4px 0 0 var(--ink)" }}
            >
              Sign on Change.org →
            </span>
          </a>

          <div className="flex flex-col items-center">
            <img
              src={mailbox}
              alt="Suggestion mailbox"
              width={512}
              height={512}
              loading="lazy"
              className="w-44 md:w-52 -mb-2"
            />

            <div className="w-full bg-cream-paper border-2 border-ink p-5 md:p-6 relative" style={{ boxShadow: "5px 5px 0 0 var(--ink)" }}>
              <p className="font-display text-xl md:text-2xl font-semibold text-ink text-center mb-4">
                Suggestion Box
              </p>
              {submitted ? (
                <p className="font-script text-3xl text-hot-pink text-center">thanks babe! ♡</p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (suggestion.trim()) setSubmitted(true);
                  }}
                  className="space-y-3"
                >
                  <textarea
                    value={suggestion}
                    onChange={(e) => setSuggestion(e.target.value)}
                    placeholder="What should we cover next?"
                    rows={3}
                    className="w-full bg-background border-2 border-ink p-3 font-typewriter text-sm focus:outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-hot-pink text-cream-paper border-2 border-ink py-2.5 font-typewriter text-xs tracking-[0.3em] uppercase hover:bg-ink transition-colors"
                    style={{ boxShadow: "3px 3px 0 0 var(--ink)" }}
                  >
                    Drop it in ✉
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* LEADERS */}
      <section className="max-w-7xl mx-auto mb-24 relative">
        <div className="text-center mb-16 relative">
          <img
            src={lips}
            alt=""
            className="w-20 mx-auto mb-2 animate-wiggle"
            width={1024}
            height={1024}
            loading="lazy"
          />
          <p className="font-typewriter text-xs tracking-[0.3em] uppercase text-hot-pink mb-2">
            ★ Meet the founders ★
          </p>
          <h2 className="font-script text-6xl md:text-8xl text-ink">who leads it</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          {leaders.map((l, i) => (
            <article
              key={l.name}
              className={`relative ${i % 2 === 0 ? "md:mt-0" : "md:mt-16"}`}
            >
              <Polaroid caption={l.name.split(" ")[0]} rotate={l.rotate}>
                <div className="aspect-[4/5] w-full stripes-pink flex items-center justify-center halftone text-hot-pink/30">
                  <span className="font-script text-9xl text-hot-pink/60">
                    {l.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
              </Polaroid>

              <div
                className={`paper p-6 mt-6 ${i % 2 === 0 ? "-rotate-1" : "rotate-1"}`}
              >
                <h3 className="font-display text-3xl text-hot-pink">{l.name}</h3>
                <p className="font-typewriter text-xs tracking-[0.2em] uppercase text-ink/60 mt-1 mb-4">
                  Co-founder · age {l.age}
                </p>
                <p className="font-typewriter text-sm leading-relaxed">"{l.bio}"</p>
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t-2 border-dashed border-ink/30">
                  {l.interests.map((int) => (
                    <span
                      key={int}
                      className={`text-[10px] tracking-[0.2em] uppercase font-typewriter px-2 py-1 border border-ink ${
                        l.color === "pink" ? "bg-secondary" : "bg-baby-blue"
                      }`}
                    >
                      {int}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SUPPORT CTA */}
      <section className="max-w-3xl mx-auto text-center pt-12 relative">
        <div className="absolute -top-4 left-1/4 hidden md:block animate-float" style={{ ['--rot' as string]: '-10deg' }}>
          <Starburst size={100} rotate={-10} color="baby-blue">
            <span className="font-script text-ink text-xl">join us!</span>
          </Starburst>
        </div>

        <h2 className="font-script text-6xl md:text-8xl text-hot-pink mb-4">
          support us
        </h2>
        <p className="font-typewriter text-sm tracking-wide text-ink/70 mb-10 max-w-md mx-auto">
          Follow, share, listen. Every repost is a voice amplified, every conversation a
          door opened.
        </p>
        <a
          href="https://instagram.com/womenofourfuture"
          target="_blank"
          rel="noreferrer"
          className="inline-block bg-hot-pink text-cream-paper border-2 border-ink px-10 py-5 font-typewriter text-xs tracking-[0.4em] uppercase hover:bg-ink transition-colors"
          style={{ boxShadow: "5px 5px 0 0 var(--ink)" }}
        >
          Follow on Instagram ★
        </a>
      </section>

      <footer className="mt-32 pt-6 border-t-2 border-dashed border-ink max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between font-typewriter text-xs uppercase">
        <span>★ Based in Houston, Texas ★</span>
        <SocialIcons />
        <Link to="/contact" className="hover:text-hot-pink">
          Contact us →
        </Link>
      </footer>
    </div>
  );
}
