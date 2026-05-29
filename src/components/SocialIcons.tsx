import { Instagram } from "lucide-react";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.94a8.16 8.16 0 0 0 4.77 1.52V7a4.85 4.85 0 0 1-1.84-.31z" />
    </svg>
  );
}

export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      <a
        href="https://instagram.com/womenofourfuture"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="hover:text-accent transition-colors"
      >
        <Instagram className="h-5 w-5" />
      </a>
      <a
        href="https://tiktok.com/@womenofourfuture"
        target="_blank"
        rel="noreferrer"
        aria-label="TikTok"
        className="hover:text-accent transition-colors"
      >
        <TikTokIcon className="h-5 w-5" />
      </a>
    </div>
  );
}
