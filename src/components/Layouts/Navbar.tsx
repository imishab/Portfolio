"use client";

import {
  House,
  CircleUserRound,
  Layers,
  Award,
  Phone,
  ArrowRight,
  Ellipsis,
  Moon,
  Sun,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const mobileLinks = [
  { label: "Home", href: "/", icon: House },
  { label: "About", href: "/about", icon: CircleUserRound },
  { label: "Services", href: "/services", icon: Wrench },
  { label: "Projects", href: "/projects", icon: Layers },
  { label: "Achievements", href: "/achievements", icon: Award },
  { label: "Contact", href: "/contact", icon: Phone },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50">
        <div className="">
          <div className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-lg dark:bg-black dark:shadow-dark">
            {/* Logo */}
            <Link
              href="/"
              className="inline-flex items-center gap-3 px-3 text-2xl font-semibold text-black dark:text-white"
            >
              <img src="/images/icons/M.png" className="w-6" alt="" />
              <span className="text-black">
                {" "}
                Mis<span className="text-primary">hab</span>{" "}
              </span>
            </Link>
            {/* Navigation menu */}
            <ul className="hidden flex-1 flex-wrap items-center justify-center lg:flex">
              <li className="group/menu-item active">
                <Link
                  href="/"
                  className="group inline-flex items-center gap-2 rounded-lg px-3 py-2 text-center text-base font-medium text-muted transition hover:bg-light hover:text-black "
                >
                  <House size={20} />
                  <span>Home</span>
                </Link>
              </li>
              <li className="group/menu-item ">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-lg px-3 py-2 text-center text-base font-medium text-muted transition hover:bg-light hover:text-black"
                >
                  <CircleUserRound size={20} />
                  <span>About</span>
                </Link>
              </li>
              <li className="group/menu-item ">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-lg px-3 py-2 text-center text-base font-medium text-muted transition hover:bg-light hover:text-black"
                >
                  <Layers size={20} />

                  <span>Projects</span>
                </Link>
              </li>
              <li className="group/menu-item ">
                <Link
                  href="/achievements"
                  className="group inline-flex items-center gap-2 rounded-lg px-3 py-2 text-center text-base font-medium text-muted transition hover:bg-light hover:text-black"
                >
                  <Award size={20} />
                  <span>Achievements</span>
                </Link>
              </li>

              <li className="group/menu-item ">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-lg px-3 py-2 text-center text-base font-medium text-muted transition hover:bg-light hover:text-black"
                >
                  <Phone size={20} />

                  <span>Contact</span>
                </Link>
              </li>
            </ul>
            {/* Header buttons */}
            <div className="hidden items-center gap-4 lg:flex">
              {/* Theme appearance toggler */}
              {/* <div className="">
                <button
                  type="button"
                  className="hs-dark-mode group flex h-10 w-10 items-center justify-center rounded-lg text-center font-medium text-black transition hover:bg-light hs-dark-mode-active:hidden dark:text-gray-400 dark:hover:text-gray-500"
                  data-hs-theme-click-value="dark"
                >
                 <Moon size={20} />
                </button>
                <button
                  type="button"
                  className="hs-dark-mode group hidden h-10 w-10 items-center justify-center rounded-lg text-center font-medium text-black transition hover:bg-light hs-dark-mode-active:flex dark:text-[#FD7E41] dark:hover:bg-dark dark:hover:text-[#FD7E41]"
                  data-hs-theme-click-value="light"
                >
                  <Sun size={20} />
                </button>
              </div> */}
              <Link
                href="/pdf/mishab-new-cv.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 rounded-lg bg-dark px-6 py-3 text-center text-base font-semibold leading-tight text-white transition hover:bg-primary dark:bg-dark-2 dark:text-white dark:hover:bg-primary dark:hover:text-white"
              >
                <span>View My CV</span>
                <ArrowRight size={20} />
              </Link>
            </div>
            {/* Navigation toggler */}
            <button
              type="button"
              className="text-black transition dark:text-white/70 lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation"
            >
              <span className="sr-only">Toggle Navigation</span>
              <Ellipsis size={32} />
            </button>
          </div>
        </div>
      </header>
      {/* Header end */}

      {/* Mobile menu */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className="fixed inset-0 z-[55] bg-black/50 lg:hidden"
        />
      )}
      <div
        id="mobile-menu"
        className={`fixed bottom-0 start-0 top-0 z-[60] h-full w-64 overflow-y-auto bg-white transition-all duration-300 dark:bg-black lg:hidden ${
          menuOpen ? "translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col justify-between gap-5 p-5">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              onClick={closeMenu}
              className="inline-flex items-center gap-3 px-3 text-2xl font-semibold text-black"
            >
              <img src="/images/icons/M.png" className="w-6" alt="" />
              <span>
                Mis<span className="text-primary">hab</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation"
              className="text-black"
            >
              <X size={24} />
            </button>
          </div>
          <ul className="mt-4 flex flex-1 flex-col gap-2">
            {mobileLinks.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeMenu}
                  className="inline-flex w-full items-center gap-2 rounded-lg px-3 py-2 text-base font-medium text-muted transition hover:bg-light hover:text-black"
                >
                  <Icon size={20} />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={closeMenu}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-dark px-6 py-4 text-center text-base font-semibold leading-tight text-white transition hover:bg-primary"
          >
            <span>Let's Talk</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </>
  );
}
