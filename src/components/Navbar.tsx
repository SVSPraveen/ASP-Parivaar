"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface NavItem {
  href: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Our Team" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/workstation", label: "Workstation" },
  { href: "/newsx", label: "ASP NewsX" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      aria-label="Main navigation"
      className="bg-white border-b border-gray-200 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-20 items-center gap-4">
          <Link href="/" className="flex-shrink-0 flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Ajeevan Samarpan Parivaar Logo"
              className="h-12 lg:h-14 w-auto object-contain py-1"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "text-green-700 font-semibold border-b-2 border-green-700 pb-1 whitespace-nowrap text-sm"
                      : "text-gray-700 hover:text-green-700 font-medium transition-colors whitespace-nowrap text-sm"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/donate"
              className="bg-green-700 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-green-800 transition-colors whitespace-nowrap text-sm"
            >
              Donate Now
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="lg:hidden text-gray-700 hover:text-green-700 focus:outline-none focus:ring-2 focus:ring-green-600 rounded-lg p-2"
          >
            <i
              className={`fas ${isOpen ? "fa-times" : "fa-bars"} text-xl`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-white border-t border-gray-200 absolute w-full shadow-lg z-50"
        >
          <div className="px-4 py-4 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "block px-3 py-2.5 text-green-700 font-semibold bg-green-50 rounded-lg text-sm"
                      : "block px-3 py-2.5 text-gray-700 hover:text-green-700 hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/donate"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 mt-3 text-center text-white bg-green-700 hover:bg-green-800 font-semibold rounded-lg transition-colors text-sm"
            >
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
