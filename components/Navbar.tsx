import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-hairline bg-white backdrop-blur-[10px]">
      <div className="mx-auto flex h-[180px] max-w-[1100px] items-center justify-between px-6">
        <Link
          href="/"
          className="font-lora text-[1.35rem] tracking-[0.02em]"
        >
          <Image
            src="/images/logo.png"
            alt="Ria is our Happiness"
            width={150}
            height={150}
            priority
          />
        </Link>
        <ul className="flex list-none gap-8 text-[0.95rem] uppercase tracking-[0.08em] max-[720px]:gap-[1.2rem] max-[720px]:text-[0.8rem]">
          <li>
            <Link
              href="/"
              className="text-muted transition-colors hover:text-fg"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/blog"
              className="text-muted transition-colors hover:text-fg"
            >
              Blog
            </Link>
          </li>
          <li>
            <Link
              href="/gallery"
              className="text-muted transition-colors hover:text-fg"
            >
              Gallery
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
