import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Starburst } from "@/components/Decor";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Our Projects · Women of Our Future" },
      { name: "description", content: "Projects from Women of Our Future, coming soon." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell eyebrow="In the works" title="our projects">
      <div className="py-20 text-center relative">
        <div className="inline-block animate-float" style={{ ['--rot' as string]: '-6deg' }}>
          <Starburst size={300} rotate={-6} color="hot-pink">
            <span className="font-script text-cream-paper text-5xl md:text-6xl block">
              coming
              <br />
              soon!
            </span>
          </Starburst>
        </div>
        <p className="mt-10 font-typewriter text-sm max-w-md mx-auto">
          ★ We're cooking up something meaningful. Follow along on Instagram to be the first to know ★
        </p>
      </div>
    </PageShell>
  );
}
