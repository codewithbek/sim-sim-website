import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { CONTACT } from "@/lib/contact";

const links = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Menu", href: "#menu" },
  { label: "Banquets", href: "#banquets" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/25 bg-ivory/88 shadow-[0_18px_50px_-34px_rgba(43,26,18,0.55)] backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-11 place-items-center rounded-full border border-gold/45 bg-gold/10 text-lg font-serif font-semibold text-gold shadow-gold">
            S
          </span>
          <span>
            <span className="block font-serif text-xl font-semibold leading-none text-brown">
              Sim Sim
            </span>
            <span className="text-[0.68rem] uppercase tracking-[0.32em] text-gold/80">
              Restaurant
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-brown/78 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${CONTACT.phone}`}
            className="inline-flex size-11 items-center justify-center rounded-full border border-gold/25 text-gold transition hover:border-gold hover:bg-gold/10"
            aria-label="Call Sim Sim Restaurant"
          >
            <Phone className="size-4" />
          </a>
          <a
            href="#contact"
            className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-brown shadow-gold transition hover:bg-gold-hover"
          >
            Reserve Table
          </a>
        </div>

        <button
          className="inline-flex size-11 items-center justify-center rounded-full border border-gold/25 text-gold lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-gold/20 bg-ivory/96 px-4 py-5 shadow-elegant lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-semibold text-brown transition hover:bg-gold/10 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold text-brown transition hover:bg-gold-hover"
            >
              Reserve Table
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
