"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories } from "@/data/categories";
import TextSwap from "./TextSwap";
import { MenuIcon } from "@/components/animate-ui/icons/menu";

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-6 sm:px-10">
        <Link
          href="/"
          className="font-[family-name:var(--font-shippori)] text-xs tracking-[0.25em] text-[#ededed]"
          onClick={() => setOpen(false)}
        >
          <TextSwap texts={["ALISON GRASSO", "EDITOR"]} interval={5000} />
        </Link>
      </header>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close menu" : "Open menu"}
        className={`fixed right-6 top-6 z-[60] transition-colors sm:right-10 ${
          open ? "text-menu-fg" : "text-[#ededed]"
        }`}
      >
        <MenuIcon animate={open} size={24} />
      </button>

      <div
        className={`fixed inset-0 z-50 flex flex-col bg-menu-bg font-[family-name:var(--font-shippori)] transition-opacity duration-300 ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6 sm:px-10">
          <span className="font-[family-name:var(--font-shippori)] text-xs tracking-[0.25em] text-menu-fg">
            ALISON GRASSO
          </span>
        </div>

        <nav className="flex flex-1 flex-col items-center justify-center gap-2 sm:gap-3">
          <Link
            href="/work"
            onClick={() => setOpen(false)}
            className="text-[clamp(2rem,7vw,4rem)] font-bold uppercase leading-none tracking-tight text-menu-fg transition-opacity hover:opacity-70"
          >
            All Work
          </Link>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              onClick={() => setOpen(false)}
              className="text-[clamp(2rem,7vw,4rem)] font-bold uppercase leading-none tracking-tight text-menu-fg transition-opacity hover:opacity-70"
            >
              {category.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-1 px-6 pb-10 text-center text-xs tracking-[0.1em] text-menu-fg/80 sm:pb-12">
          <div className="flex gap-4">
            <a
              href="https://instagram.com/alisongrasso"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-menu-fg"
            >
              INSTAGRAM
            </a>
            <a
              href="https://www.linkedin.com/in/alisongrasso"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-menu-fg"
            >
              LINKEDIN
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
