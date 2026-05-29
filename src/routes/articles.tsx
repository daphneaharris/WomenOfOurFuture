import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/articles")({
  head: () => ({
    meta: [
      { title: "Favorite Articles · Women of Our Future" },
      { name: "description", content: "A reading list of feminist articles we love." },
    ],
  }),
  component: Page,
});

const articles = [
  { title: "From Suffrage Movements to #MeToo: The Enduring Global Fight for Gender Equality", source: "Global Affairs Review", url: "https://www.google.com/search?q=From+Suffrage+Movements+to+%23MeToo+The+Enduring+Global+Fight+for+Gender+Equality" },
  { title: "Feminism's Journey: From Equality to the Erasure of Womanhood", source: "Essay", url: "https://www.google.com/search?q=Feminism%27s+Journey+From+Equality+to+the+Erasure+of+Womanhood" },
  { title: "History, Feminism and the Feeling Woman", source: "History Workshop Journal · Oxford Academic", url: "https://academic.oup.com/hwj" },
  { title: "Women's Work Is Devalued Under Capitalism", source: "Essay", url: "https://www.google.com/search?q=Women%27s+Work+Is+Devalued+Under+Capitalism" },
];

function Page() {
  return (
    <PageShell eyebrow="The reading list" title="must reads">
      <p className="font-typewriter text-sm mb-10 max-w-xl">
        ★ A curated stack of writing that has informed and challenged us ★
      </p>
      <ol className="space-y-5">
        {articles.map((a, i) => (
          <li key={a.title}>
            <a
              href={a.url}
              target="_blank"
              rel="noreferrer"
              className={`group block paper p-6 ${i % 2 === 0 ? "-rotate-1" : "rotate-1"} hover:rotate-0 hover:bg-secondary transition-all`}
            >
              <div className="flex items-start gap-4">
                <span className="font-script text-5xl text-hot-pink leading-none shrink-0">
                  {i + 1}.
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-xl md:text-2xl leading-snug">
                    {a.title}
                  </h3>
                  <p className="mt-2 font-typewriter text-xs tracking-[0.2em] uppercase text-ink/60">
                    {a.source}
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 mt-2 opacity-60" />
              </div>
            </a>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
