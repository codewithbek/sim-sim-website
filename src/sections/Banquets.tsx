import { ArrowRight, Building2, CakeSlice, UsersRound } from "lucide-react";

const features = [
  "Weddings and engagement dinners",
  "Birthdays and family celebrations",
  "Corporate dinners and private events",
  "Large halls and private rooms",
];

export function Banquets() {
  return (
    <section id="banquets" className="relative overflow-hidden bg-brown py-24 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,162,74,0.22),transparent_34rem),radial-gradient(circle_at_85%_65%,rgba(110,31,42,0.2),transparent_30rem)]" />
      <div className="absolute inset-0 oriental-pattern opacity-[0.08]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="relative min-h-[540px] overflow-hidden rounded-[2rem] border border-gold/25 shadow-elegant">
          <img
            src="/images/simsim/banquet-hall.jpg"
            alt="Banquet hall placeholder"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-deep via-brown/45 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-7">
            <div className="rounded-2xl border border-gold/45 bg-brown-deep/86 p-6 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">Private Events</p>
              <p className="mt-3 font-serif text-3xl font-semibold leading-tight text-ivory">
                A warm, elegant setting for the moments your family will remember.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            Banquets & Celebrations
          </p>
          <h2 className="text-4xl font-semibold leading-tight text-ivory md:text-6xl">
            Celebrations with oriental grandeur
          </h2>
          <p className="mt-6 text-lg leading-8 text-ivory/76">
            From intimate family dinners to full wedding evenings, Sim Sim can be positioned as a
            premium venue where guests arrive, gather, dine, and celebrate in a palace-like
            atmosphere.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 rounded-xl border border-gold/30 bg-ivory/10 px-4 py-4 backdrop-blur"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold/12 text-gold">
                  {feature.includes("Wedding") ? (
                    <CakeSlice className="size-4" />
                  ) : feature.includes("Corporate") ? (
                    <Building2 className="size-4" />
                  ) : (
                    <UsersRound className="size-4" />
                  )}
                </span>
                <span className="text-sm font-medium text-ivory/88">{feature}</span>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-9 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-brown shadow-gold transition hover:bg-gold-hover"
          >
            Plan Your Celebration
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
