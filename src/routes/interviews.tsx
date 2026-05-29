import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Starburst } from "@/components/Decor";

export const Route = createFileRoute("/interviews")({
  head: () => ({
    meta: [
      { title: "Interviews · Women of Our Future" },
      { name: "description", content: "Conversations with women shaping our future, coming soon." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell eyebrow="In conversation" title="interviews">
      <div className="py-20 text-center">
        <div className="inline-block animate-float" style={{ ['--rot' as string]: '4deg' }}>
          <Starburst size={280} rotate={4} color="baby-blue">
            <span className="font-script text-ink text-5xl block">coming soon</span>
          </Starburst>
        </div>
        <p className="mt-10 font-typewriter text-sm max-w-md mx-auto">
          ★ We haven't done any yet, but we're lining up voices we can't wait for you to hear ★
        </p>
      </div>
    </PageShell>
  );
}
