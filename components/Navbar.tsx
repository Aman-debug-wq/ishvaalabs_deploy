"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(
    scrollY,
    [0, 50],
    ["rgba(10, 10, 15, 0.8)", "rgba(10, 10, 15, 0.95)"]
  );
  const navBorder = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0.05)", "rgba(255, 255, 255, 0.08)"]
  );

  const closeMobile = () => setMobileOpen(false);

  return (
    <motion.nav
      style={{
        backgroundColor: navBg,
        borderBottomWidth: "1px",
        borderBottomStyle: "solid",
        borderBottomColor: navBorder,
      }}
      className="fixed left-0 right-0 top-0 z-50 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#">
          <motion.span
            className="block text-xl font-semibold tracking-tight text-white"
            whileHover={{ color: "#22d3ee" }}
          >
            Ishvaalabs
          </motion.span>
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>
                <motion.span
                  className="block text-sm font-medium text-zinc-400"
                  whileHover={{ color: "#ffffff" }}
                >
                  {link.label}
                </motion.span>
              </Link>
            </li>
          ))}
        </ul>
        <motion.button
          type="button"
          aria-label="Toggle menu"
          className="rounded-lg p-2 text-zinc-400 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.05)", color: "#ffffff" }}
          whileTap={{ scale: 0.95 }}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </motion.button>
      </div>
      {mobileOpen && (
        <div className="border-t border-white/5 bg-[#0a0a0f] px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                  onClick={closeMobile}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.nav>
  );
}
