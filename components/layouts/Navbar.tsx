

"use client";

import { NAV_LINKS } from "@/const/Link";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-light-100">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <Image src="/logo.svg" alt="Nike" width={28} height={28} className="invert" />
        </Link>

        {/* DESKTOP NAV LINKS */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((i) => (
            <li key={i.id}>
              <Link href={i.href} className="text-body text-dark-900 transition-colors hover:text-dark-700">
                {i.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* DESKTOP BUTTONS */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-body text-dark-900 transition-colors hover:text-dark-700">Search</button>
          <button className="text-body text-dark-900 transition-colors hover:text-dark-700">My Cart (2)</button>
        </div>

        {/* MOBILE HAMBURGER */}
        <button type="button" className="md:hidden inline-flex flex-col justify-center items-center gap-1 p-2" aria-controls="mobile-menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span className="sr-only">Toggle navigation</span>

          <span className={`block h-0.5 w-6 bg-dark-900 transition-all ${open ? "translate-y-1.5 rotate-45" : ""}`} />

          <span className={`block h-0.5 w-6 bg-dark-900 transition-all ${open ? "opacity-0" : ""}`} />

          <span className={`block h-0.5 w-6 bg-dark-900 transition-all ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div id="mobile-menu" className={`md:hidden overflow-hidden border-t border-light-300 transition-all duration-300 ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <ul className="px-4 py-3 space-y-2">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <Link href={l.href} className="block py-2 text-body text-dark-900 hover:text-dark-700" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}

          <li className="flex items-center justify-between pt-2 border-t border-light-300 mt-2">
            <button className="text-body">Search</button>
            <button className="text-body">My Cart (2)</button>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
