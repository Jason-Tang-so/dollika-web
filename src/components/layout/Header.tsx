'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/cats", label: "Cats" },
  { href: "/kittens", label: "Kittens" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/ai", label: "AI" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-baseline gap-2 text-zinc-900"
          aria-label="Dollika home"
        >
          <span className="text-xl font-semibold tracking-[0.18em] uppercase">
            Dollika
          </span>
          <span className="text-xs font-medium tracking-[0.25em] uppercase text-zinc-500">
            Ragdolls
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-zinc-700 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  isActive ? "text-zinc-900" : "hover:text-zinc-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-800 transition-colors hover:bg-zinc-50 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span className="sr-only">Menu</span>
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 h-[1.5px] w-full bg-zinc-900 transition-transform ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-full bg-zinc-900 transition-all ${
                open ? "opacity-0" : "top-1.5 opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-full bg-zinc-900 transition-transform ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`md:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`fixed inset-0 bg-black/10 transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`fixed inset-y-0 right-0 w-72 max-w-full border-l border-zinc-200 bg-white/95 px-6 pb-8 pt-24 shadow-sm transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav className="flex flex-col gap-5 text-sm text-zinc-800">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between py-1 transition-colors ${
                    isActive ? "text-zinc-900" : "hover:text-zinc-900"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="h-[1px] flex-1 rounded-full bg-zinc-200" />
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}

