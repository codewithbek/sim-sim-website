import { SectionHeading } from "@/components/SectionHeading";

const images = [
  { src: "/images/simsim/gallery-lounge.jpg", label: "Oriental lounge" },
  { src: "/images/simsim/gallery-dining.jpg", label: "Family dining" },
  { src: "/images/simsim/gallery-table.jpg", label: "Set tables" },
  { src: "/images/simsim/gallery-celebration.jpg", label: "Celebration hall" },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-background py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interior Gallery"
          title="Warm light, gold details, oriental depth"
          description="A luxury gallery structure prepared for real Sim Sim photography. The current images are placeholders and can be swapped without changing the layout."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-[1.18fr_0.82fr]">
          <a
            href={images[0].src}
            className="group relative min-h-[420px] overflow-hidden rounded-[2rem] border border-gold/40 shadow-elegant"
          >
            <img
              src={images[0].src}
              alt={images[0].label}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/88 via-transparent to-transparent" />
            <span className="absolute bottom-6 left-6 rounded-full border border-gold/40 bg-brown-deep/75 px-4 py-2 text-sm font-medium text-gold backdrop-blur">
              {images[0].label}
            </span>
          </a>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {images.slice(1).map((image) => (
              <a
                key={image.src}
                href={image.src}
                className="group relative min-h-[160px] overflow-hidden rounded-2xl border border-gold/40 shadow-elegant"
              >
                <img
                  src={image.src}
                  alt={image.label}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/82 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full border border-gold/40 bg-brown-deep/75 px-3 py-1.5 text-xs font-medium text-gold backdrop-blur">
                  {image.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
