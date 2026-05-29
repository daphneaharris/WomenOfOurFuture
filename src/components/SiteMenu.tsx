import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Instagram } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/organizations", label: "Organizations We Support" },
  { to: "/projects", label: "Our Projects" },
  { to: "/articles", label: "Favorite Articles" },
  { to: "/interviews", label: "Interviews" },
  { to: "/past", label: "The Past" },
  { to: "/join", label: "Join Our Movement" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="fixed top-5 left-5 z-40 paper-pink p-2 hover:scale-110 transition-transform"
      >
        <Menu className="h-5 w-5 text-ink" />
      </button>

      <Link
        to="/"
        className="fixed top-5 right-5 z-40 paper px-3 py-1.5 font-typewriter text-xs tracking-[0.2em] uppercase hover:rotate-2 transition-transform"
      >
        WOOF
      </Link>

      {open && (
        <div className="fixed inset-0 z-50 bg-hot-pink animate-fade-in overflow-auto">
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="absolute top-5 right-5 paper p-2 hover:rotate-90 transition-transform duration-300"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="min-h-screen flex flex-col items-center justify-center gap-5 px-8 py-20">
            <p className="font-script text-5xl text-cream-paper -rotate-3 mb-2">
              Women of Our Future
            </p>
            <div className="border-t-2 border-dashed border-cream-paper w-32 mb-4" />
            {links.map((l, i) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="font-display text-3xl md:text-4xl text-cream-paper hover:text-baby-blue hover:scale-110 transition-all animate-pop"
                style={{
                  animationDelay: `${i * 50}ms`,
                  ['--rot' as string]: `${(i % 2 === 0 ? -1 : 1) * 2}deg`,
                  transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 2}deg)`,
                }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://instagram.com/womenofourfuture"
              target="_blank"
              rel="noreferrer"
              className="mt-8 paper p-3 hover:scale-110 transition-transform"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
