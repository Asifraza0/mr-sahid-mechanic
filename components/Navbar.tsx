"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Wrench } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/mechanic-card/", label: "Our Card" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const handleNavigation = () => {
    // Loader ko show karne ke liye event
    window.dispatchEvent(
      new Event("mr-sahid-navigation-start")
    );

    // IMPORTANT:
    // router.push() ya window.location.href nahi hai.
    // Next.js <Link> automatically client-side navigation karega.
  };

  return (
    <nav className="sticky top-0 z-50 bg-neutral-900/95 backdrop-blur-md border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href="/"
            onClick={handleNavigation}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-amber-400 rounded-lg flex items-center justify-center shadow-lg shadow-amber-400/20 group-hover:shadow-amber-400/40 transition-all">
              <Wrench className="w-6 h-6 text-black" />
            </div>

            <div className="hidden sm:block">
              <div className="text-sm font-black text-amber-400 tracking-wider leading-tight">
                DAMAN 24x7
              </div>

              <div className="text-[10px] text-neutral-400 uppercase tracking-widest leading-tight">
                Vehicle Electrical
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleNavigation}
                className={`text-sm font-medium transition-colors hover:text-amber-400 ${
                  pathname === link.href
                    ? "text-amber-400"
                    : "text-neutral-300"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Call */}
            <a
              href="tel:+916201410213"
              className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-amber-400/20 hover:shadow-amber-400/40"
            >
              <Phone className="w-4 h-4" />

              <span className="hidden lg:inline">
                Call Now
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-neutral-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-neutral-900 border-t border-neutral-800">
          <div className="px-4 py-4 space-y-3">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  handleNavigation();
                  setIsOpen(false);
                }}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-amber-400/10 text-amber-400"
                    : "text-neutral-300 hover:bg-neutral-800 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Call */}
            <a
              href="tel:+916201410213"
              className="flex items-center justify-center gap-2 bg-amber-400 text-black px-4 py-3 rounded-lg text-sm font-bold mt-3"
              onClick={() => setIsOpen(false)}
            >
              <Phone className="w-4 h-4" />
              +91 62014 10213
            </a>

          </div>
        </div>
      )}
    </nav>
  );
}