import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { SocialIcons } from "@/components/SocialIcons";
import { Mail } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Women of Our Future" },
      { name: "description", content: "Reach Women of Our Future via Instagram or email." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell eyebrow="Say hello" title="contact us">
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <a
          href="mailto:WomenOfOurFuture@gmail.com"
          className="paper p-8 -rotate-2 hover:rotate-0 hover:bg-secondary transition-all block"
        >
          <Mail className="h-8 w-8 mb-6 text-hot-pink" />
          <p className="font-typewriter text-xs tracking-[0.3em] uppercase mb-2">★ Email ★</p>
          <p className="font-script text-3xl md:text-4xl text-hot-pink break-all leading-tight">
            WomenOfOurFuture
            <br />
            @gmail.com
          </p>
        </a>

        <a
          href="https://instagram.com/womenofourfuture"
          target="_blank"
          rel="noreferrer"
          className="bg-hot-pink text-cream-paper border-2 border-ink p-8 rotate-2 hover:rotate-0 transition-all block"
          style={{ boxShadow: "5px 5px 0 0 var(--ink)" }}
        >
          <div className="mb-6">
            <SocialIcons />
          </div>
          <p className="font-typewriter text-xs tracking-[0.3em] uppercase opacity-80 mb-2">
            ★ Socials ★
          </p>
          <p className="font-script text-4xl md:text-5xl">@womenofourfuture</p>
          <p className="mt-2 font-typewriter text-xs">Instagram + TikTok</p>
        </a>
      </div>
    </PageShell>
  );
}
