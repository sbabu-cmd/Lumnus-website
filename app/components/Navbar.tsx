"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeMenu = () => menu.current?.close();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeMenu);
    return () => {
      desktop.removeEventListener("change", closeMenu);
      document.body.style.overflow = overflow;
    };
  }, [menuOpen]);

  const isActive = (path: string) => pathname === path;

  const navItems = [
    ["/services", "Services"],
    ["/projects", "Projects"],
    ["/about", "About"],
    ["/insights", "Insights"],
    ["/recruitment", "Join the team"],
    ["/sponsor", "Sponsor"],
    ["/contact", "Contact"],
  ];

  return (
    <>
      <nav aria-label="Main" className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
        <div
          className={`w-max max-w-[calc(100%-1rem)] flex items-center gap-1 lg:gap-2 rounded-full border border-white/10 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            scrolled
              ? "bg-background/85 shadow-lg shadow-black/20 px-3 py-2 lg:px-4 lg:py-2.5"
              : "bg-background/60 shadow-md shadow-black/10 px-3 py-2 lg:px-5 lg:py-3"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="relative shrink-0 hover:opacity-80 transition-opacity w-[92px] h-8 lg:w-[104px] lg:h-9 mr-1 lg:mr-2"
          >
            <Image
              src="/LumnusConsulting-logo.png"
              alt="Lumnus Consulting"
              fill
              sizes="104px"
              className="object-contain object-left"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5 text-sm font-medium">
            {navItems.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`relative px-3.5 py-1.5 rounded-full transition-colors duration-300 ${
                  href === "/contact" ? "bg-brand text-brand-foreground hover:bg-white" : isActive(href)
                    ? "bg-white/10 text-foreground"
                    : "text-text-secondary hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label="Open menu"
            className="lg:hidden grid size-11 place-items-center"
            onClick={() => {
              menu.current?.showModal();
              setMenuOpen(true);
            }}
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>
      <dialog
        ref={menu}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        onClose={() => setMenuOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-background text-foreground"
      >
        <div className="mx-auto max-w-lg px-7 py-6">
          <button
            aria-label="Close menu"
            onClick={() => menu.current?.close()}
            className="ml-auto grid size-11 place-items-center rounded-full border border-white/30"
          >
            <X size={22} />
          </button>
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            {[["/", "Home"], ...navItems].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                onClick={() => menu.current?.close()}
                className="flex items-center justify-between border-b border-white/15 py-4 font-heading text-2xl aria-[current=page]:text-text-secondary"
              >
                {label}
                <span aria-hidden="true">{isActive(href) ? "●" : "↗"}</span>
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
