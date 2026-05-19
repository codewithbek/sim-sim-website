import { CONTACT } from "@/lib/contact";

const links = ["Home", "Experience", "Menu", "Banquets", "Gallery", "Contact"];

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-brown py-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full border border-gold/45 bg-gold/10 font-serif text-lg font-semibold text-gold">
              S
            </span>
            <div>
              <p className="font-serif text-2xl font-semibold text-ivory">Sim Sim Restaurant</p>
              <p className="text-xs uppercase tracking-[0.28em] text-gold/80">Tashkent</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-ivory/72">
            Premium Uzbek and European dining for family dinners, banquets, weddings, and warm
            oriental evenings on Mukimi Street.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">Navigation</p>
          <div className="mt-4 grid gap-2">
            {links.map((link) => (
              <a
                key={link}
                href={link === "Home" ? "#home" : `#${link.toLowerCase()}`}
                className="text-sm text-ivory/72 transition hover:text-gold"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">Social</p>
          <div className="mt-4 grid gap-2">
            <a
              className="text-sm text-ivory/72 transition hover:text-gold"
              href={CONTACT.instagram}
            >
              Instagram
            </a>
            <a className="text-sm text-ivory/72 transition hover:text-gold" href={CONTACT.telegram}>
              Telegram
            </a>
            <a className="text-sm text-ivory/72 transition hover:text-gold" href={CONTACT.facebook}>
              Facebook
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-gold/15 px-4 pt-6 text-sm text-ivory/60 sm:px-6 lg:px-8">
        © 2026 Sim Sim Restaurant. Demo website concept.
      </div>
    </footer>
  );
}
