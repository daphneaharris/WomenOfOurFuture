import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Sticker } from "@/components/Decor";

export const Route = createFileRoute("/past")({
  head: () => ({
    meta: [
      { title: "The Past · Women of Our Future" },
      { name: "description", content: "An archive of everything we've covered." },
    ],
  }),
  component: Page,
});

const archive = [
  { week: "Week 03", topic: "Equal pay & the global wage gap" },
  { week: "Week 02", topic: "Maternal healthcare access in rural communities" },
  { week: "Week 01", topic: "Why women's voices are missing from leadership" },
];

function Page() {
  return (
    <PageShell eyebrow="The archive" title="the past">
      <Sticker rotate={-2} bg="pink" className="mb-10">
        <p className="font-typewriter text-sm">★ Everything we have already talked about ★</p>
      </Sticker>
      <ul className="space-y-4">
        {archive.map((a, i) => (
          <li
            key={a.week}
            className={`paper p-6 ${i % 2 === 0 ? "-rotate-1" : "rotate-1"} flex flex-col md:flex-row md:items-baseline gap-4`}
          >
            <span className="paper-pink px-3 py-1 font-typewriter text-xs tracking-[0.2em] uppercase shrink-0">
              {a.week}
            </span>
            <h3 className="font-display text-2xl md:text-3xl">{a.topic}</h3>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
