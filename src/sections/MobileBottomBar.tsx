import { MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "@/lib/contact";

export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-3 gap-2 rounded-2xl border border-gold/35 bg-brown/92 p-2 shadow-elegant backdrop-blur lg:hidden">
      <a
        href={`tel:${CONTACT.phone}`}
        className="flex flex-col items-center gap-1 rounded-xl bg-gold px-2 py-2 text-[0.7rem] font-bold text-brown"
      >
        <Phone className="size-4" />
        Call
      </a>
      <a
        href={CONTACT.telegram}
        className="flex flex-col items-center gap-1 rounded-xl border border-gold/30 px-2 py-2 text-[0.7rem] font-bold text-ivory"
      >
        <MessageCircle className="size-4 text-gold" />
        Telegram
      </a>
      <a
        href={CONTACT.maps}
        className="flex flex-col items-center gap-1 rounded-xl border border-gold/30 px-2 py-2 text-[0.7rem] font-bold text-ivory"
      >
        <MapPin className="size-4 text-gold" />
        Maps
      </a>
    </div>
  );
}
