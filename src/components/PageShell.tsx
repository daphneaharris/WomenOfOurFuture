import { ReactNode } from "react";
import { SocialIcons } from "./SocialIcons";
import { Starburst } from "./Decor";

export function PageShell({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen pt-28 pb-24 px-6 md:px-12 max-w-5xl mx-auto">
      <div className="relative mb-12">
        {eyebrow && (
          <p className="font-typewriter text-xs tracking-[0.25em] uppercase text-hot-pink mb-3 animate-fade-up">
            ✶ {eyebrow}
          </p>
        )}
        <h1 className="font-script text-6xl md:text-8xl leading-[0.95] text-hot-pink animate-fade-up">
          {title}
        </h1>
        <div className="hidden md:block absolute -top-6 -right-4 animate-float">
          <Starburst size={120} rotate={12} color="baby-blue">
            <span className="font-display text-ink text-sm leading-tight">
              empowered
              <br />
              women!
            </span>
          </Starburst>
        </div>
      </div>
      <div className="border-t-2 border-dashed border-ink mb-12" />
      <div className="animate-fade-up" style={{ animationDelay: "120ms" }}>
        {children}
      </div>
      <footer className="mt-24 pt-6 border-t-2 border-dashed border-ink flex flex-col md:flex-row gap-4 items-center justify-between font-typewriter text-xs uppercase">
        <span>★ Based in Houston, Texas ★</span>
        <SocialIcons />
      </footer>
    </div>
  );
}
