import { Heart, Music2, Sparkles, Utensils } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const experiences = [
  {
    title: "Family Dinners",
    description:
      "Comfortable tables, warm service, and an atmosphere made for unhurried evenings together.",
    image: "/images/simsim/gallery-dining.jpg",
    icon: Heart,
  },
  {
    title: "Uzbek Cuisine",
    description:
      "Signature Uzbek classics served with refined plating, generous portions, and familiar warmth.",
    image: "/images/simsim/uzbek-cuisine.jpg",
    icon: Utensils,
  },
  {
    title: "Banquets & Weddings",
    description:
      "Elegant halls for weddings, birthdays, corporate dinners, and milestone celebrations.",
    image: "/images/simsim/banquet-hall.jpg",
    icon: Sparkles,
  },
  {
    title: "Live Atmosphere",
    description:
      "Soft evening energy, music, glowing interiors, and a dining room designed for memories.",
    image: "/images/simsim/gallery-celebration.jpg",
    icon: Music2,
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-background py-24 sm:py-28">
      <div className="absolute inset-0 oriental-pattern opacity-[0.08]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(201,162,74,0.2),transparent_28rem),radial-gradient(circle_at_85%_70%,rgba(110,31,42,0.08),transparent_24rem)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Signature Experience"
          title="A refined place for meaningful evenings"
          description="Sim Sim brings oriental luxury into a warm family restaurant setting, balancing polished service with the generous spirit of Uzbek hospitality."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {experiences.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-gold/35 bg-card shadow-elegant transition duration-300 hover:-translate-y-1 hover:border-gold/70"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.title} placeholder`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown/86 via-brown/12 to-transparent" />
                <div className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-full border border-gold/45 bg-brown/82 text-gold backdrop-blur">
                  <item.icon className="size-5" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-brown">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
