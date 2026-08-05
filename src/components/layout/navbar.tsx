"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/lib/guild-data";
import { cn } from "@/lib/utils";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/enhancement", label: "Enhancement Rate" },
  { href: "/members", label: "Members" },
  { href: "/news", label: "News" },
  { href: "/gallery", label: "Gallery" },
  { href: "/rules", label: "Rules" },
  { href: "/faq", label: "FAQ" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "glass-strong border-neon-cyan/15 shadow-[0_4px_30px_rgba(0,0,0,0.45)]"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <Image
            src="/logo.svg"
            alt="Raise Guild logo"
            width={38}
            height={38}
            className="transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_var(--neon-cyan)]"
          />
          <span className="font-heading text-lg font-extrabold tracking-[0.25em] text-foreground">
            RAISE
          </span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-md px-3 py-2 text-sm font-semibold tracking-wide uppercase transition-colors",
                isActive(link.href)
                  ? "text-neon-cyan"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute inset-x-3 -bottom-0.5 h-px bg-linear-to-r from-neon-cyan to-neon-purple shadow-[0_0_8px_var(--neon-cyan)]" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            size="lg"
            className="hidden bg-linear-to-r from-neon-blue to-neon-purple font-semibold tracking-wider text-white uppercase hover:opacity-90 sm:inline-flex"
            render={
              // biome-ignore lint/a11y/useAnchorContent: content comes from Button children
              <a
                href={site.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Join Discord
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-lg"
                  className="lg:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="glass-strong w-72 border-neon-cyan/20"
            >
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 font-heading tracking-[0.25em]">
                  <Image src="/logo.svg" alt="" width={28} height={28} />
                  RAISE
                </SheetTitle>
              </SheetHeader>
              <nav
                className="flex flex-col gap-1 px-4"
                aria-label="Mobile navigation"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2.5 text-sm font-semibold tracking-wide uppercase transition-colors",
                      isActive(link.href)
                        ? "neon-border-cyan bg-neon-cyan/10 text-neon-cyan"
                        : "text-muted-foreground hover:bg-muted/40 hover:text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href={site.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 rounded-md bg-linear-to-r from-neon-blue to-neon-purple px-3 py-2.5 text-center text-sm font-bold tracking-wider text-white uppercase"
                >
                  Join Discord
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
