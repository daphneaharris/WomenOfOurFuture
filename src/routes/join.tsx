import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Sticker } from "@/components/Decor";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "Join Our Movement · Women of Our Future" },
      { name: "description", content: "Open positions for hardworking individuals 15+ who want to help." },
    ],
  }),
  component: Page,
});

const positions = [
  { title: "Member", desc: "Repost our posts, give us suggestions, come to and support our projects, and just engage with us.", reqs: "Must have social media and stay up to date on current topics affecting women." },
  { title: "Graphic Designer", desc: "Help design graphics, write captions, and post them.", reqs: "Knows Canva, strong team work ethic, writes with correct spelling and grammar." },
  { title: "TikTok / Reel Creators", desc: "Create reels and TikToks for us, staying up to date with trends and ideas to grow engagement.", reqs: "Has TikTok and Instagram, comfortable on camera, strong speaking skills." },
  { title: "Authors", desc: "We want to publish YOUR articles. Email us a copy at WomenOfOurFuture@gmail.com, we'll give you full credit.", reqs: "Topic relates to our cause, open to constructive criticism, skilled writer." },
];

function Page() {
  return (
    <PageShell eyebrow="Open call" title="join the movement">
      <div className="paper-pink p-6 md:p-8 mb-12 -rotate-1">
        <p className="font-display text-xl md:text-2xl leading-relaxed">
          Before you apply, really take a second and think, are you willing to take the
          time out of your day to do what your position would entail? We're looking for
          hardworking individuals who can work in a team setting.
        </p>
        <Sticker rotate={3} bg="paper" className="mt-5">
          <p className="font-typewriter text-xs tracking-[0.3em] uppercase text-hot-pink">
            ✶ Must be 15+ for all positions ✶
          </p>
        </Sticker>
      </div>

      <div className="space-y-6">
        {positions.map((p, i) => (
          <article
            key={p.title}
            className={`paper p-6 md:p-8 ${i % 2 === 0 ? "-rotate-1" : "rotate-1"}`}
          >
            <div className="flex items-baseline gap-4 mb-4">
              <span className="font-script text-5xl text-hot-pink leading-none">
                {i + 1}.
              </span>
              <h3 className="font-display text-2xl md:text-4xl">{p.title}</h3>
            </div>
            <p className="font-typewriter text-base leading-relaxed mb-4">{p.desc}</p>
            <div className="border-t-2 border-dashed border-ink/30 pt-3">
              <p className="font-typewriter text-sm">
                <span className="text-hot-pink tracking-[0.2em] uppercase mr-2 text-xs">
                  ★ Reqs:
                </span>
                {p.reqs}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 text-center bg-hot-pink text-cream-paper border-2 border-ink p-10 -rotate-1" style={{ boxShadow: "6px 6px 0 0 var(--ink)" }}>
        <p className="font-typewriter text-xs tracking-[0.3em] uppercase opacity-80 mb-3">
          ✶ Questions or new ideas? ✶
        </p>
        <h3 className="font-script text-5xl md:text-7xl mb-5">get in touch</h3>
        <a
          href="mailto:WomenOfOurFuture@gmail.com"
          className="font-typewriter text-base md:text-lg underline underline-offset-4 hover:text-baby-blue transition-colors break-all"
        >
          WomenOfOurFuture@gmail.com
        </a>
      </div>
    </PageShell>
  );
}
