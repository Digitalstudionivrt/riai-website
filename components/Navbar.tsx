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
      <div className="mx-auto flex h-[180px] max-w-[1100px] items-center justify-between px-6">
        <Link href="/" className="font-lora text-[1.35rem] tracking-[0.02em]">
          <Image
            src="/images/logo.png"
            alt="Ria is our Happiness"
            width={150}
            height={150}
            priority
          />
        </Link>
        <ul className="flex list-none gap-8 text-[0.95rem] tracking-[0.08em] max-[720px]:gap-[1.2rem] max-[720px]:text-[0.8rem]">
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
