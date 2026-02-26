import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-zinc-500">
          © {currentYear} Ishvaalabs. All rights reserved.
        </p>
        <div className="flex gap-8">
          <Link
            href="#services"
            className="text-sm text-zinc-500 transition-colors hover:text-white"
          >
            Services
          </Link>
          <Link
            href="#about"
            className="text-sm text-zinc-500 transition-colors hover:text-white"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="text-sm text-zinc-500 transition-colors hover:text-white"
          >
            Contact
          </Link>
        </div>
        <a
          href="mailto:ishvalabs@gmail.com"
          className="text-sm text-zinc-500 transition-colors hover:text-cyan-400"
        >
          ishvalabs@gmail.com
        </a>
      </div>
    </footer>
  );
}
