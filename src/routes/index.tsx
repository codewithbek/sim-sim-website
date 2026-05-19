import { createFileRoute } from "@tanstack/react-router";
import { Atmosphere } from "@/sections/Atmosphere";
import { Banquets } from "@/sections/Banquets";
import { Contact } from "@/sections/Contact";
import { Experience } from "@/sections/Experience";
import { Footer } from "@/sections/Footer";
import { Gallery } from "@/sections/Gallery";
import { Hero } from "@/sections/Hero";
import { MenuPreview } from "@/sections/MenuPreview";
import { MobileBottomBar } from "@/sections/MobileBottomBar";
import { Nav } from "@/sections/Nav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sim Sim Restaurant — Oriental Dining in Tashkent" },
      {
        name: "description",
        content:
          "Premium Uzbek and European restaurant in Tashkent for family dinners, banquets, weddings, and celebrations.",
      },
      { property: "og:title", content: "Sim Sim Restaurant — Oriental Dining in Tashkent" },
      {
        property: "og:description",
        content:
          "Premium Uzbek and European restaurant in Tashkent for family dinners, banquets, weddings, and celebrations.",
      },
      { property: "og:type", content: "restaurant" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Experience />
        <MenuPreview />
        <Banquets />
        <Gallery />
        <Atmosphere />
        <Contact />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
