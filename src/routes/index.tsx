import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Wifi,
  Coffee,
  Waves,
  Trees,
  Car,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
} from "lucide-react";

import { Reveal } from "@/components/Reveal";
import hero from "@/assets/hero.jpg";
import roomGarden from "@/assets/room-garden.jpg";
import roomSuite from "@/assets/room-suite.jpg";
import roomFamily from "@/assets/room-family.jpg";
import galleryPool from "@/assets/gallery-pool.jpg";
import galleryGarden from "@/assets/gallery-garden.jpg";
import galleryBreakfast from "@/assets/gallery-breakfast.jpg";
import gallerySunset from "@/assets/gallery-sunset.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Njele Country Park — Country Park & Lodge near Ndola, Zambia" },
      {
        name: "description",
        content:
          "A peaceful boutique country park and lodge near Ndola. Garden rooms, suites and family chalets from K1,450 per night, with breakfast, pool, WiFi and airport transfers.",
      },
      { property: "og:title", content: "Njele Country Park — Country Park & Lodge near Ndola, Zambia" },
      {
        property: "og:description",
        content:
          "Warm hospitality, leafy gardens and quiet nights just outside Ndola. Book your stay at Njele Country Park.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "Njele Country Park",
          telephone: "+260 97 3936455",
          address: {
            "@type": "PostalAddress",
            streetAddress: "2HCV+66",
            addressLocality: "Ndola",
            addressCountry: "ZM",
          },
          checkinTime: "14:00",
          checkoutTime: "10:00",
        }),
      },
    ],
  }),
  component: Home,
});

const rooms = [
  {
    name: "Garden Room",
    image: roomGarden,
    description:
      "A calm double room opening onto the lawn, with en-suite bathroom, desk and morning light through the trees.",
    price: "K 1,450",
  },
  {
    name: "Njele Suite",
    image: roomSuite,
    description:
      "Our most spacious stay: four-poster bed, private verandah and a lounge corner made for slow evenings.",
    price: "K 2,080",
  },
  {
    name: "Family Chalet",
    image: roomFamily,
    description:
      "Two generous beds under a thatched roof, sleeping up to four, with space for luggage and little ones.",
    price: "K 2,450",
  },
];

const amenities = [
  { icon: Wifi, label: "Free WiFi", note: "Throughout the grounds" },
  { icon: Coffee, label: "Breakfast Included", note: "Served 6:30 – 10:00" },
  { icon: Waves, label: "Swimming Pool", note: "Open all day" },
  { icon: Trees, label: "Gardens & Lawns", note: "Two hectares of green" },
  { icon: Car, label: "Airport Transfer", note: "Simon Mwansa Kapwepwe" },
  { icon: ShieldCheck, label: "Secure Parking", note: "24-hour gate security" },
];

const gallery = [
  { src: galleryPool, alt: "Swimming pool surrounded by loungers at Njele Country Park" },
  { src: galleryGarden, alt: "Stone pathway through the lodge gardens" },
  { src: galleryBreakfast, alt: "Breakfast served on the lodge terrace" },
  { src: gallerySunset, alt: "Sunset over the bush near Ndola" },
];

const testimonials = [
  {
    quote:
      "Quiet, green and genuinely warm. The staff remembered our names by the second morning and breakfast on the terrace was the highlight of the trip.",
    name: "Mwape C.",
    origin: "Lusaka",
  },
  {
    quote:
      "We stayed three nights on business and it felt nothing like a hotel. Fast WiFi, spotless rooms and an easy transfer to the airport.",
    name: "Sarah B.",
    origin: "Johannesburg",
  },
  {
    quote:
      "The family chalet gave the kids room to spread out and the pool did the rest. We're already planning the next visit.",
    name: "Daniel & Grace M.",
    origin: "Kitwe",
  },
];

const eyebrow = "text-[0.6875rem] uppercase tracking-[0.4em] text-accent";
const heading = "font-display mt-6 text-[2rem] font-normal leading-[1.15] tracking-tight sm:text-[2.75rem]";

function Home() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="bg-background text-foreground font-sans">
      <header className="absolute inset-x-0 top-0 z-20">
        <nav className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-8 sm:flex sm:justify-between">
          <span className="font-display truncate text-xl font-normal tracking-[0.18em] uppercase text-primary-foreground">
            Njele
          </span>
          <div className="hidden items-center gap-10 text-[0.75rem] uppercase tracking-[0.2em] text-primary-foreground/75 md:flex">
            <a href="#about" className="transition-colors hover:text-primary-foreground">About</a>
            <a href="#rooms" className="transition-colors hover:text-primary-foreground">Rooms</a>
            <a href="#gallery" className="transition-colors hover:text-primary-foreground">Gallery</a>
            <a href="#contact" className="transition-colors hover:text-primary-foreground">Contact</a>
          </div>
          <a
            href="#contact"
            className="btn-base btn-outline shrink-0 px-6 py-2.5 text-primary-foreground hover:bg-primary-foreground/10 md:hidden"
          >
            Book
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden">
        <img
          src={hero}
          alt="Njele Country Park at golden hour with thatched roofs and green trees"
          width={1920}
          height={1088}
          className="absolute inset-0 -z-10 h-full w-full scale-105 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-foreground/70 via-foreground/45 to-foreground/80" />
        <div className="mx-auto max-w-4xl px-6 py-40 text-center">
          <p className="text-[0.6875rem] uppercase tracking-[0.5em] text-primary-foreground/70">
            Ndola · Zambia
          </p>
          <h1 className="font-display mt-8 text-5xl font-light leading-[1.05] tracking-tight text-primary-foreground sm:text-7xl md:text-8xl">
            Njele Country Park
          </h1>
          <p className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            Boutique rooms, leafy gardens and unhurried mornings — a few minutes from
            Ndola, and a world away from it.
          </p>
          <div className="mt-12 flex justify-center">
            <a
              href="#contact"
              className="btn-base btn-primary hover:-translate-y-0.5 hover:shadow-2xl"
            >
              Book Now
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-5xl px-6 py-32 md:py-48">
        <Reveal className="grid gap-16 md:grid-cols-[1fr_1.15fr] md:items-start">
          <div>
            <p className={eyebrow}>Our story</p>
            <h2 className={heading}>Zambian hospitality, kept simple</h2>
          </div>
          <div className="space-y-6 text-[0.975rem] leading-[1.85] text-muted-foreground">
            <p>
              Njele Country Park began as a family home on the edge of Ndola, shaded by old msasa
              trees and surrounded by two hectares of garden. Over the years it grew into a
              small lodge — but the feeling never changed.
            </p>
            <p>
              There are only a handful of rooms, so mornings are unhurried and evenings are
              quiet. Breakfast is cooked to order, the pool is always warm, and the Copperbelt's
              markets, mines and airport are all a short drive away.
            </p>
            <p>
              Whether you're here for a week of meetings or a weekend of doing nothing at all,
              you'll be looked after by people who live here.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Rooms */}
      <section id="rooms" className="bg-secondary/60 py-32 md:py-48">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="max-w-xl">
            <p className={eyebrow}>Accommodation</p>
            <h2 className={heading}>Rooms & chalets</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Every stay includes breakfast, WiFi and secure parking. Check-in from 2:00 pm,
              check-out by 10:00 am.
            </p>
          </Reveal>
          <div className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room, i) => (
              <Reveal
                as="article"
                key={room.name}
                delay={i * 120}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-border/70 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_-30px_rgba(0,0,0,0.45)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-72 w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105 lg:h-80"
                  />
                </div>
                <div className="flex grow flex-col p-8">
                  <h3 className="font-display text-2xl font-normal tracking-tight">{room.name}</h3>
                  <p className="mt-4 grow text-sm leading-[1.8] text-muted-foreground">
                    {room.description}
                  </p>
                  <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                    <span className="font-display text-xl text-primary">
                      {room.price}
                      <span className="ml-1.5 font-sans text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                        / night
                      </span>
                    </span>
                    <a
                      href="#contact"
                      className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-accent transition-opacity hover:opacity-70"
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="mx-auto max-w-7xl px-6 py-32 md:py-48">
        <Reveal className="max-w-xl">
          <p className={eyebrow}>Included</p>
          <h2 className={heading}>Everything you need</h2>
        </Reveal>
        <div className="mt-20 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map(({ icon: Icon, label, note }, i) => (
            <Reveal key={label} delay={i * 80} className="flex items-start gap-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 pt-1.5">
                <h3 className="font-display text-lg font-normal">{label}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-secondary/60 py-32 md:py-48">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="max-w-xl">
            <p className={eyebrow}>Gallery</p>
            <h2 className={heading}>Around the lodge</h2>
          </Reveal>
          <div className="mt-20 grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
            {gallery.map((img, i) => (
              <Reveal key={img.alt} delay={i * 100} className="overflow-hidden rounded-3xl">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="aspect-square w-full object-cover transition-transform duration-[900ms] ease-out hover:scale-105"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials + Contact */}
      <section id="contact" className="py-32 md:py-48">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="max-w-xl">
            <p className={eyebrow}>Guest reviews</p>
            <h2 className={heading}>Rated 4.1 by 611 guests</h2>
          </Reveal>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal as="figure" key={t.name} delay={i * 120} className="flex h-full flex-col">
                <div className="flex gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-6 grow text-[0.95rem] leading-[1.9] text-muted-foreground">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-8 text-[0.7rem] font-medium uppercase tracking-[0.2em]">
                  {t.name}
                  <span className="ml-3 font-normal normal-case tracking-normal text-muted-foreground">
                    {t.origin}
                  </span>
                </figcaption>
              </Reveal>
            ))}
          </div>

          <div className="mt-28 grid gap-16 border-t border-border pt-24 lg:grid-cols-2">
            <Reveal>
              <p className={eyebrow}>Visit us</p>
              <h2 className={heading}>Location & contact</h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                We're a short drive from central Ndola and the airport. Call ahead and we'll
                arrange your transfer.
              </p>
              <dl className="mt-14 space-y-8 text-sm">
                <div className="flex gap-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="font-medium">Address</dt>
                    <dd className="mt-1 text-muted-foreground">2HCV+66, Ndola, Zambia</dd>
                  </div>
                </div>
                <div className="flex gap-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="font-medium">Phone</dt>
                    <dd className="mt-1">
                      <a href="tel:+260973936455" className="text-muted-foreground transition-colors hover:text-accent">
                        097 3936455
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="font-medium">Email</dt>
                    <dd className="mt-1">
                      <a
                        href="mailto:stay@njelelodge.com"
                        className="break-all text-muted-foreground transition-colors hover:text-accent"
                      >
                        stay@njelelodge.com
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="font-medium">Check-in / Check-out</dt>
                    <dd className="mt-1 text-muted-foreground">2:00 pm / 10:00 am</dd>
                  </div>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={120}>
              <form
                onSubmit={onSubmit}
                className="rounded-3xl bg-card p-8 ring-1 ring-border/70 sm:p-12"
              >
                <h3 className="font-display text-2xl font-normal tracking-tight">Send an enquiry</h3>
                <div className="mt-8 space-y-6">
                  <div>
                    <label htmlFor="name" className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      className="mt-3 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/25"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="mt-3 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/25"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="mt-3 w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/25"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-base btn-primary w-full hover:-translate-y-0.5 hover:shadow-2xl"
                  >
                    Send enquiry
                  </button>
                  {sent && (
                    <p className="text-sm text-primary" role="status">
                      Thank you — we'll reply within one business day.
                    </p>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="min-w-0">
            <p className="font-display text-xl tracking-[0.18em] uppercase">Njele</p>
            <p className="mt-2 text-sm text-primary-foreground/65">Ndola, Zambia</p>
          </div>
          <div className="flex gap-8 text-[0.7rem] uppercase tracking-[0.2em] text-primary-foreground/75">
            <a href="https://facebook.com" className="transition-colors hover:text-primary-foreground">Facebook</a>
            <a href="https://instagram.com" className="transition-colors hover:text-primary-foreground">Instagram</a>
            <a href="https://wa.me/260973936455" className="transition-colors hover:text-primary-foreground">
              WhatsApp
            </a>
          </div>
        </div>
        <p className="mx-auto mt-14 max-w-7xl px-6 text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} Njele Country Park. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
