import { ArrowRight, CalendarDays, ChefHat, Gem, MapPin } from "lucide-react";
import { CONTACT } from "@/lib/contact";

const trustItems = [
  { label: "Uzbek & European Cuisine", icon: ChefHat },
  { label: "Banquets & Celebrations", icon: Gem },
  { label: "Family Restaurant", icon: CalendarDays },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-brown pt-20">
      <div className="absolute inset-0">
        <img
          src="/images/simsim/hero-palace.jpg"
          alt="Elegant oriental restaurant interior placeholder"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(43,26,18,0.94),rgba(43,26,18,0.74)_42%,rgba(43,26,18,0.3)),linear-gradient(0deg,rgba(28,18,11,0.93),rgba(110,31,42,0.14)_48%,rgba(28,18,11,0.84))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_34%,rgba(201,162,74,0.26),transparent_26rem)]" />
        <div className="absolute inset-0 oriental-pattern opacity-20" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.72fr] lg:px-8">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-brown-deep/58 px-4 py-2 text-sm text-ivory/86 backdrop-blur">
            <MapPin className="size-4 text-gold" />
            {CONTACT.address}
          </div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            Modern Oriental Luxury
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] text-ivory sm:text-6xl lg:text-8xl">
            Taste the Spirit of the East
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ivory/82 sm:text-xl">
            A warm oriental restaurant in Tashkent for family dinners, celebrations, and
            unforgettable evenings.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-brown shadow-gold transition hover:bg-gold-hover"
            >
              Reserve a Table
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full border border-gold/50 bg-ivory/10 px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-ivory transition hover:border-gold hover:bg-ivory/18 hover:text-gold"
            >
              Explore Menu
            </a>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {trustItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-lg border border-gold/30 bg-brown-deep/54 px-4 py-3 backdrop-blur"
              >
                <item.icon className="size-5 shrink-0 text-gold" />
                <span className="text-sm font-medium leading-5 text-ivory/86">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="hidden rounded-[2rem] border border-gold/35 bg-ivory/14 p-5 shadow-elegant backdrop-blur lg:block">
          <img
            src="/images/simsim/banquet-hall.jpg"
            alt="Banquet hall placeholder"
            className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
          />
          <div className="-mt-24 ml-6 mr-6 rounded-2xl border border-gold/45 bg-brown-deep/88 p-5 shadow-elegant backdrop-blur">
            <p className="text-xs uppercase tracking-[0.28em] text-gold">Celebrations</p>
            <p className="mt-2 font-serif text-3xl font-semibold text-ivory">
              Palace-like evenings for family occasions.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
