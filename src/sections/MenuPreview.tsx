import { SectionHeading } from "@/components/SectionHeading";

const categories = [
  {
    title: "Uzbek Classics",
    note: "Traditional dishes for the table",
    items: ["Wedding plov", "Manti with herbs", "Lagman house style"],
  },
  {
    title: "Grill & Kebabs",
    note: "Charcoal aroma and generous portions",
    items: ["Lamb shashlik", "Chicken kebab", "Mixed grill platter"],
  },
  {
    title: "European Dishes",
    note: "Comforting favorites for every guest",
    items: ["Tenderloin with sauce", "Seasonal salad", "Creamy pasta"],
  },
  {
    title: "Desserts & Tea",
    note: "A warm finish to the evening",
    items: ["Oriental sweets", "House cake slice", "Green tea ceremony"],
  },
];

export function MenuPreview() {
  return (
    <section id="menu" className="relative overflow-hidden bg-beige py-24 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(201,162,74,0.18),transparent_26rem)]" />
      <div className="absolute inset-0 oriental-pattern opacity-[0.06]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Menu Preview"
          title="Uzbek soul, European refinement"
          description="A polished preview menu for the demo concept. Final dishes, pricing, and photography can be updated after receiving the restaurant's official menu."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-4">
          {categories.map((category, index) => (
            <article
              key={category.title}
              className="rounded-2xl border border-gold/40 bg-ivory/88 p-6 shadow-elegant transition hover:border-gold/70 hover:bg-white"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px w-16 bg-gold/45" />
              </div>
              <h3 className="text-3xl font-semibold text-brown">{category.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{category.note}</p>
              <div className="mt-6 space-y-4">
                {category.items.map((item) => (
                  <div key={item} className="flex items-center justify-between gap-4">
                    <span className="text-sm text-brown/86">{item}</span>
                    <span className="text-xs font-semibold text-gold">from 45k</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
