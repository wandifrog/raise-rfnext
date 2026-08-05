import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/guild-data";

const footerLinks = [
  { href: "/events", label: "Events" },
  { href: "/enhancement", label: "Enhancement" },
  { href: "/members", label: "Members" },
  { href: "/rules", label: "Rules" },
  { href: "/faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-neon-cyan/15">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-neon-cyan/60 to-transparent"
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.svg"
              alt="Raise Guild logo"
              width={34}
              height={34}
            />
            <span className="font-heading text-lg font-extrabold tracking-[0.25em]">
              RAISE
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            {site.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="font-heading text-xs font-semibold tracking-[0.3em] text-neon-cyan uppercase">
            Navigation
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-neon-cyan"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-heading text-xs font-semibold tracking-[0.3em] text-neon-purple uppercase">
            Community
          </h3>
          <a
            href={site.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-neon-purple"
          >
            Discord Server Guild Raise
            <ExternalLink className="size-3.5" />
          </a>
          <p className="mt-4 text-xs text-muted-foreground/70">
            {site.disclaimer}
          </p>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs tracking-wider text-muted-foreground/70">
        © {new Date().getFullYear()} {site.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
