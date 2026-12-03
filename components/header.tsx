"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Bara de sus. Transparentă peste cerul de noapte de la începutul fiecărei
 * pagini, apoi o „bulă” albă când derulezi. Se ascunde la derulare în jos și
 * revine la orice derulare în sus.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > window.innerHeight * 0.9 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setHidden(false);
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 px-3 pt-3 transition-transform duration-500 ease-[var(--ease-bounce)] md:px-6",
        hidden && "-translate-y-[130%]",
      )}
      style={{ viewTransitionName: "site-header" }}
    >
      <a href="#continut" className="btn btn-aur sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50">
        Sari la conținut
      </a>
      <div
        className={cn(
          "mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-3 rounded-full pr-2 pl-3 transition-[background-color,box-shadow] duration-300",
          scrolled ? "bg-hartie/90 shadow-[0_14px_40px_-18px_rgb(43_35_80/0.45)] backdrop-blur-md" : "bg-transparent",
        )}
      >
        <Link href="/" aria-label="Licurici, acasă" className="focus-ring shrink-0 rounded-2xl">
          <Logo light={!scrolled} />
        </Link>

        <nav aria-label="Pagini" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.slice(0, 3).map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "focus-ring relative flex h-11 items-center rounded-full px-4 text-[0.98rem] font-extrabold transition-colors",
                      scrolled ? "text-cerneala hover:bg-aur-soft" : "text-white/90 hover:bg-white/10 hover:text-white",
                      current && (scrolled ? "bg-noapte text-aur hover:bg-noapte" : "bg-white/15 text-aur"),
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/inscrieri" className="btn btn-aur hidden h-12 min-h-0 px-5 sm:inline-flex">
            Programează o vizită
          </Link>
          <MobileMenu light={!scrolled} />
        </div>
      </div>
    </header>
  );
}
