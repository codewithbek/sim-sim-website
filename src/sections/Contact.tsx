import { Clock, MapPin, MessageCircle, Navigation, Phone, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { CONTACT } from "@/lib/contact";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-beige py-24 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_8%,rgba(201,162,74,0.22),transparent_28rem)]" />
      <div className="absolute inset-0 oriental-pattern opacity-[0.06]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Reservation"
          title="Reserve a table or plan a celebration"
          description="Use the public phone numbers and address as the demo contact layer. Exact working hours, Telegram username, and map embed can be finalized with the restaurant owner."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-gold/40 bg-ivory/88 p-6 shadow-elegant sm:p-8">
            <div className="space-y-5">
              <Info
                icon={MapPin}
                label="Address"
                value={CONTACT.address}
                helper={CONTACT.landmark}
              />
              <Info
                icon={Phone}
                label="Phone"
                value={CONTACT.phoneDisplay}
                helper={CONTACT.secondaryPhoneDisplay}
              />
              <Info
                icon={Clock}
                label="Working hours"
                value={CONTACT.hours}
                helper="Placeholder until confirmed"
              />
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <a
                href={`tel:${CONTACT.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-brown transition hover:bg-gold-hover"
              >
                <Phone className="size-4" />
                Call Now
              </a>
              <a
                href={CONTACT.telegram}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/45 bg-ivory/65 px-5 py-3 text-sm font-bold text-brown transition hover:border-gold hover:bg-white hover:text-gold"
              >
                <MessageCircle className="size-4" />
                Reserve via Telegram
              </a>
              <a
                href={CONTACT.maps}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/45 bg-ivory/65 px-5 py-3 text-sm font-bold text-brown transition hover:border-gold hover:bg-white hover:text-gold"
              >
                <Navigation className="size-4" />
                Get Directions
              </a>
            </div>
          </div>

          <a
            href={CONTACT.maps}
            className="group relative min-h-[420px] overflow-hidden rounded-[2rem] border border-gold/40 bg-brown shadow-elegant"
          >
            <div className="absolute inset-0 oriental-pattern opacity-25" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_32%,rgba(201,162,74,0.34),transparent_20rem),linear-gradient(135deg,rgba(45,91,79,0.42),rgba(43,26,18,0.9))]" />
            <div className="relative flex h-full min-h-[420px] flex-col justify-between p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                  Map Placeholder
                </p>
                <h3 className="mt-4 max-w-md text-4xl font-semibold leading-tight text-ivory">
                  Mukimi Street, Tashkent
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-ivory/74">
                  Replace this card with the verified Google Maps embed once the exact listing URL
                  is confirmed.
                </p>
              </div>
              <div className="rounded-2xl border border-gold/35 bg-brown-deep/72 p-5 backdrop-blur">
                <div className="flex items-center gap-3 text-gold">
                  <Navigation className="size-5" />
                  <span className="text-sm font-bold uppercase tracking-[0.18em]">
                    Open Directions
                  </span>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

function Info({
  icon: Icon,
  label,
  value,
  helper,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  helper?: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-gold/25 bg-white/55 p-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/12 text-gold">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/80">{label}</p>
        <p className="mt-1 text-lg font-semibold text-brown">{value}</p>
        {helper ? <p className="mt-1 text-sm text-muted-foreground">{helper}</p> : null}
      </div>
    </div>
  );
}
