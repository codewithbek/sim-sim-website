import { Flame, Music, Sparkles } from "lucide-react";

export function Atmosphere() {
  return (
    <section className="relative overflow-hidden bg-brown py-24 sm:py-28">
      <div className="absolute inset-0">
        <img
          src="/images/simsim/gallery-celebration.jpg"
          alt="Evening restaurant atmosphere placeholder"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(43,26,18,0.95),rgba(43,26,18,0.76),rgba(43,26,18,0.42)),linear-gradient(0deg,rgba(28,18,11,0.96),rgba(201,162,74,0.12),rgba(28,18,11,0.94))]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            Live Atmosphere
          </p>
          <h2 className="text-4xl font-semibold leading-tight text-ivory md:text-6xl">
            Evenings made for conversation, music, and warm light
          </h2>
          <p className="mt-6 text-lg leading-8 text-ivory/82">
            The Sim Sim concept is built around a cinematic dining mood: soft lighting, oriental
            interior details, family-friendly tables, and a relaxed evening atmosphere that works
            for both dinner and celebration.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            { title: "Warm Lighting", icon: Flame },
            { title: "Music & Mood", icon: Music },
            { title: "Oriental Detail", icon: Sparkles },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-gold/35 bg-ivory/12 p-6 backdrop-blur"
            >
              <item.icon className="size-6 text-gold" />
              <h3 className="mt-5 text-2xl font-semibold text-ivory">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory/72">
                A premium detail layer that helps the restaurant feel memorable before guests even
                arrive.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
