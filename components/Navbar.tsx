"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-hairline bg-white backdrop-blur-[10px]">
      <div className="mx-auto flex h-20 max-w-[1100px] items-center justify-between px-4 sm:h-28 sm:px-6 md:h-[140px] lg:h-[180px]">
        <Link href="/" className="font-lora tracking-[0.02em]">
          <Image
            src="/images/logo.png"
            alt="Ria is our Happiness"
            width={150}
            height={150}
            priority
            className="h-12 w-auto sm:h-16 md:h-24 lg:h-[150px]"
          />
        </Link>
        <ul className="flex list-none items-center gap-4 text-[0.8rem] tracking-[0.08em] sm:gap-6 sm:text-[0.9rem] md:gap-8 md:text-[0.95rem]">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-fg underline-offset-[6px] transition-all hover:underline ${
                    active ? "underline" : "no-underline"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
