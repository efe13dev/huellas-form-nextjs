"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const links = [
  { href: "/list", label: "Animales" },
  { href: "/news-list", label: "Noticias" },
];

export function Header() {
  const pathname = usePathname();

  const isCurrent = (href: string) =>
    href === "/list"
      ? pathname === "/list" || pathname === "/"
      : pathname === "/news-list" || pathname === "/news";

  return (
    <header className="border-b border-border bg-white">
      <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto_1fr] items-center px-4 py-2 sm:px-6">
        <Link
          href="/list"
          aria-label="Huellas"
          className="flex items-center gap-2 justify-self-start"
        >
          <Image src="/logo-huellas-opt.png" alt="" width={32} height={32} />
          <span className="hidden text-base font-extrabold text-foreground sm:inline">Huellas</span>
        </Link>
        <nav className="flex items-center gap-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? "page" : undefined}
              className={`rounded-sm py-2 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isCurrent(link.href)
                  ? "font-bold text-foreground underline underline-offset-4"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => signOut({ redirectTo: "/login" })}
          className="justify-self-end rounded-sm py-2 text-base text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Salir
        </button>
      </div>
    </header>
  );
}
