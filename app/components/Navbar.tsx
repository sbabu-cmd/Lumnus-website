"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

const items = [
  {
    label: "Our Work",
    links: [
      ["Services", "/services"],
      ["Client projects", "/projects"],
    ],
  },
  {
    label: "About",
    links: [
      ["Our story", "/about"],
      ["Members", "/about#members"],
      ["Alumni", "/#alumni"],
    ],
  },
  { label: "Insights", href: "/insights" },
  {
    label: "Get Involved",
    links: [
      ["Join the team", "/recruitment"],
      ["Sponsor", "/sponsor"],
    ],
  },
  { label: "Contact", href: "/contact" },
];

function Navigation({
  mobile = false,
  close,
}: {
  mobile?: boolean;
  close?: () => void;
}) {
  const path = usePathname();
  const [open, setOpen] = useState("");
  const [hash, setHash] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const pinned = useRef("");
  function reset() {
    pinned.current = "";
    setOpen("");
  }
  useEffect(() => {
    const sync = () => {
      setHash(location.hash);
      reset();
    };
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) reset();
    };
    const escape = (event: KeyboardEvent) => {
      if (!mobile && event.key === "Escape") {
        root.current
          ?.querySelector<HTMLButtonElement>("button[aria-expanded=true]")
          ?.focus();
        reset();
      }
    };
    const size = matchMedia("(min-width: 64rem)");
    const frame = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    size.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      size.removeEventListener("change", reset);
    };
  }, [path, mobile]);
  const current = path + (["#members", "#alumni"].includes(hash) ? hash : "");
  const row = mobile
    ? "flex w-full items-center justify-between py-4 text-2xl font-heading"
    : "flex items-center gap-1.5 rounded-full px-3.5 py-2 transition-colors hover:text-white";
  const follow = () => {
    reset();
    close?.();
    requestAnimationFrame(() => setHash(location.hash));
  };
  return (
    <div
      ref={root}
      className={
        mobile
          ? "divide-y divide-white/15"
          : "hidden lg:flex items-center gap-1 text-sm font-medium"
      }
    >
      {items.map(({ label, href, links }, index) => {
        const id = (mobile ? "mobile-" : "desktop-") + index;
        const active = links
          ? links.some(([, url]) => current === url)
          : current === href;
        const expanded = open === label;
        const color =
          active || expanded
            ? "text-white " + (mobile ? "" : "bg-white/10")
            : "text-slate-300";
        if (!links)
          return (
            <Link
              key={label}
              href={href}
              onClick={follow}
              aria-current={active ? "page" : undefined}
              onPointerEnter={(e) => {
                if (!mobile && e.pointerType === "mouse") reset();
              }}
              className={
                row +
                " " +
                (!mobile && href === "/contact"
                  ? "bg-brand text-background hover:text-background! hover:bg-white"
                  : color)
              }
            >
              {label}
              {mobile && <ArrowUpRight aria-hidden size={20} />}
            </Link>
          );
        return (
          <div
            key={label}
            className="relative"
            onBlur={(e) => {
              if (
                !mobile &&
                !e.currentTarget.contains(e.relatedTarget) &&
                expanded
              )
                reset();
            }}
            onPointerEnter={(e) => {
              if (!mobile && e.pointerType === "mouse" && !pinned.current)
                setOpen(label);
            }}
            onPointerLeave={() => {
              if (!mobile && !pinned.current && expanded) reset();
            }}
          >
            <button
              aria-expanded={expanded}
              aria-controls={id}
              className={row + " cursor-pointer " + color}
              onClick={() => {
                if (pinned.current === label) reset();
                else {
                  pinned.current = label;
                  setOpen(label);
                }
              }}
            >
              {label}
              <ChevronDown
                aria-hidden
                size={mobile ? 20 : 14}
                className={
                  "motion-safe:transition-transform " +
                  (expanded ? "rotate-180" : "")
                }
              />
            </button>
            <div
              id={id}
              hidden={!expanded}
              className={
                mobile
                  ? "pb-3"
                  : "absolute left-1/2 top-full w-52 -translate-x-1/2 pt-5"
              }
            >
              <div
                className={
                  mobile
                    ? "border-l border-white/20 pl-3"
                    : "rounded-2xl border border-white/15 bg-background/95 p-1.5 shadow-xl shadow-black/30"
                }
              >
                {links.map(([text, url]) => (
                  <Link
                    key={url}
                    href={url}
                    onClick={follow}
                    aria-current={current === url ? "page" : undefined}
                    className="group flex items-center justify-between rounded-xl px-3 py-3 text-slate-300 hover:bg-white/10 hover:text-white focus-visible:bg-white/10 aria-[current=page]:text-white"
                  >
                    {text}
                    {current === url ? (
                      <span aria-hidden>●</span>
                    ) : (
                      <ArrowUpRight
                        aria-hidden
                        size={15}
                        className="opacity-60 motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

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

  return (
    <>
      <nav
        aria-label="Main"
        className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4 md:pt-6"
      >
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

          <Navigation />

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
            <Link
              href="/"
              onClick={() => menu.current?.close()}
              className="border-b border-white/15 py-4 text-2xl font-heading"
            >
              Home
            </Link>
            {menuOpen && (
              <Navigation mobile close={() => menu.current?.close()} />
            )}
          </nav>
        </div>
      </dialog>
    </>
  );
}
