import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Sticker } from "@/components/Decor";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/organizations")({
  head: () => ({
    meta: [
      { title: "Organizations We Support · Women of Our Future" },
      { name: "description", content: "The organizations fighting for women's equality that we stand behind." },
    ],
  }),
  component: Page,
});

const orgs = [
  { name: "Women for Women International", desc: "Supporting women survivors of war to rebuild their lives.", url: "https://www.womenforwomen.org/" },
  { name: "World Women Organization (UNWWO)", desc: "A global network advocating for women's rights worldwide.", url: "https://unwwo.org/" },
  { name: "Dress for Success", desc: "Empowering women to achieve economic independence.", url: "https://dressforsuccess.org/" },
  { name: "Houston Area Women's Center", desc: "Local Houston resource, accepting in-kind donations.", url: "https://hawc.org/in-kind-non-monetary-donations/" },
];

function Page() {
  return (
    <PageShell eyebrow="Causes we stand with" title="orgs we love">
      <Sticker rotate={-2} bg="pink" className="mb-10">
        <p className="font-typewriter text-sm">
          ✶ These orgs are doing the on-the-ground work, learn from them, donate to them, share them ✶
        </p>
      </Sticker>

      <ul className="space-y-5">
        {orgs.map((o, i) => (
          <li key={o.name}>
            <a
              href={o.url}
              target="_blank"
              rel="noreferrer"
              className={`group block paper p-6 hover:bg-secondary transition-colors ${i % 2 === 0 ? "-rotate-1" : "rotate-1"} hover:rotate-0`}
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-script text-3xl md:text-4xl text-hot-pink group-hover:text-ink transition-colors">
                    {o.name}
                  </h3>
                  <p className="mt-2 font-typewriter text-sm">{o.desc}</p>
                </div>
                <ExternalLink className="h-5 w-5 mt-2 shrink-0 opacity-60 group-hover:opacity-100" />
              </div>
            </a>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
