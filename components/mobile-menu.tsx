"use client";

import { Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Licu } from "@/components/characters/licu";
import { Fireflies } from "@/components/fireflies";
import { lockScroll } from "@/components/smooth-scroll";
import { Stars } from "@/components/stars";
import { nav, site, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Pe telefoane și tablete: butonul „Meniu” deschide tot ecranul într-un cer
 * de noapte, cu un cerc care se lărgește ca la desenele animate.
 * Dialog modal nativ: focusul rămâne înăuntru, Esc închide.
 */
export function MobileMenu({ light }: { light?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const show = () => {
    dialog.current?.showModal();
    document.documentElement.classList.add("menu-open");
    lockScroll(true);
    setOpen(true);
  };
  const hide = () => dialog.current?.close();

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const items = [{ href: "/", label: "Acasă", blurb: "Tărâmul Licurici", color: "var(--lavanda)" }, ...nav];

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cn("btn h-12 min-h-0 px-4 text-base lg:hidden", light ? "btn-sticla" : "btn-violet")}
      >
        <span aria-hidden="true" className="flex w-5 flex-col gap-[4px]">
          <span className="h-[3px] w-5 rounded-full bg-aur" />
          <span className="h-[3px] w-3.5 rounded-full bg-roz" />
          <span className="h-[3px] w-4 rounded-full bg-white" />
        </span>
        Meniu
      </button>

      <dialog
        ref={dialog}
        aria-label="Navigare"
        onClose={() => {
          document.documentElement.classList.remove("menu-open");
          lockScroll(false);
          setOpen(false);
        }}
        className="menu-dialog sheet sky-night h-dvh w-full text-white lg:hidden"
      >
        <Stars count={50} seed={3} />
        {open ? <Fireflies count={18} /> : null}
        <div className="relative flex h-full flex-col">
          <div className="flex h-[calc(var(--header-h)+1.5rem)] shrink-0 items-center justify-between px-5 pt-3">
            <Licu className="h-14 w-14" uid="menu-licu" />
            <button type="button" onClick={hide} className="btn btn-aur h-12 min-h-0 px-4 text-base">
              Închide
              <X aria-hidden="true" className="size-5" strokeWidth={3} />
            </button>
          </div>

          <nav aria-label="Pagini" className="min-h-0 flex-1 overflow-y-auto px-5 py-2">
            <ul>
              {items.map((item, index) => {
                const current = pathname === item.href;
                return (
                  <li key={item.href} className="menu-item border-b border-white/10" style={{ ["--i" as string]: index }}>
                    <Link
                      href={item.href}
                      onClick={hide}
                      aria-current={current ? "page" : undefined}
                      className="group flex items-center justify-between gap-4 py-4 outline-none focus-visible:bg-white/5"
                    >
                      <span>
                        <span
                          className="type-h2 block text-[clamp(2.4rem,9vw,3.6rem)] transition-transform duration-300 group-hover:translate-x-2"
                          style={{ color: current ? item.color : undefined }}
                        >
                          {item.label}
                        </span>
                        <span className="text-sm font-bold text-white/60">{item.blurb}</span>
                      </span>
                      <span aria-hidden="true" className="size-4 rounded-full" style={{ background: item.color, boxShadow: `0 0 18px ${item.color}` }} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 space-y-3 px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <a href={telHref} className="btn btn-roz w-full">
              <Phone aria-hidden="true" className="size-5" />
              Sună-ne: {site.phoneDisplay}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
