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
      { title: "Njele Lodge — Boutique Lodge near Ndola, Zambia" },
      {
        name: "description",
        content:
          "A peaceful boutique lodge near Ndola. Garden rooms, suites and family chalets from K1,450 per night, with breakfast, pool, WiFi and airport transfers.",
      },
      { property: "og:title", content: "Njele Lodge — Boutique Lodge near Ndola, Zambia" },
      {
        property: "og:description",
        content:
          "Warm hospitality, leafy gardens and quiet nights just outside Ndola. Book your stay at Njele Lodge.",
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
          "@type": "Lodging Business".replace(" ", ""),
          name: "Njele Lodge",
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
  { src: galleryPool, alt: "Swimming pool surrounded by loungers at Njele Lodge" },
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

function Home() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="bg-background text-foreground font-sans">
      <header className="absolute inset-x-0 top-0 z-20">
        <nav className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-6 sm:flex sm:justify-between">
          <span className="font-display truncate text-lg font-semibold tracking-wide text-primary-foreground">
            Njele Lodge
          </span>
          <div className="hidden items-center gap-8 text-sm text-primary-foreground/85 md:flex">
            <a href="#about" className="hover:text-primary-foreground">About</a>
            <a href="#rooms" className="hover:text-primary-foreground">Rooms</a>
            <a href="#gallery" className="hover:text-primary-foreground">Gallery</a>
            <a href="#contact" className="hover:text-primary-foreground">Contact</a>
          </div>
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 md:hidden"
          >
            Book
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative isolate flex min-h-[92vh] items-center justify-center overflow-hidden">
        <img
          src={hero}
          alt="Njele Lodge at golden hour with thatched roofs and green trees"
          width={1920}
          height={1088}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-foreground/55" />
        <div className="mx-auto max-w-3xl px-6 py-32 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-primary-foreground/80">
            Ndola · Zambia
          </p>
          <h1 className="font-display mt-5 text-4xl font-semibold leading-tight text-primary-foreground sm:text-5xl md:text-6xl">
            A quiet place to land
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-primary-foreground/85 sm:text-lg">
            Boutique rooms, leafy gardens and unhurried mornings — a few minutes from
            Ndola, and a world away from it.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-accent px-8 py-3 text-sm font-medium text-accent-foreground shadow-lg transition-colors hover:bg-accent/90"
            >
              Book Now
            </a>
            <a
              href="#rooms"
              className="rounded-full border border-primary-foreground/40 px-8 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              View rooms
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-5xl px-6 py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Our story</p>
            <h2 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">
              Zambian hospitality, kept simple
            </h2>
          </div>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Njele Lodge began as a family home on the edge of Ndola, shaded by old msasa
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
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="bg-secondary/50 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Accommodation</p>
            <h2 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">
              Rooms & chalets
            </h2>
            <p className="mt-4 text-muted-foreground">
              Every stay includes breakfast, WiFi and secure parking. Check-in from 2:00 pm,
              check-out by 10:00 am.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <article
                key={room.name}
                className="group overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border transition-shadow hover:shadow-md"
              >
                <img
                  src={room.image}
                  alt={room.name}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold">{room.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{room.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="font-display text-lg font-semibold text-primary">
                      {room.price}
                      <span className="ml-1 text-xs font-normal text-muted-foreground">
                        / night
                      </span>
                    </span>
                    <a
                      href="#contact"
                      className="text-sm font-medium text-accent hover:underline"
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Included</p>
          <h2 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">
            Everything you need
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map(({ icon: Icon, label, note }) => (
            <div
              key={label}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display font-semibold">{label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-secondary/50 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Gallery</p>
            <h2 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">
              Around the lodge
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {gallery.map((img) => (
              <img
                key={img.alt}
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={1024}
                height={1024}
                className="aspect-square w-full rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Guest reviews</p>
          <h2 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">
            Rated 4.1 by 611 guests
          </h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-7"
            >
              <div className="flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 grow text-sm leading-relaxed text-muted-foreground">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 text-sm font-medium">
                {t.name}
                <span className="ml-2 font-normal text-muted-foreground">{t.origin}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-secondary/50 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Visit us</p>
            <h2 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">
              Location & contact
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              We're a short drive from central Ndola and the airport. Call ahead and we'll
              arrange your transfer.
            </p>
            <dl className="mt-10 space-y-6 text-sm">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="font-medium">Address</dt>
                  <dd className="text-muted-foreground">2HCV+66, Ndola, Zambia</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="font-medium">Phone</dt>
                  <dd>
                    <a href="tel:+260973936455" className="text-muted-foreground hover:text-accent">
                      097 3936455
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="font-medium">Email</dt>
                  <dd>
                    <a
                      href="mailto:stay@njelelodge.com"
                      className="break-all text-muted-foreground hover:text-accent"
                    >
                      stay@njelelodge.com
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="font-medium">Check-in / Check-out</dt>
                  <dd className="text-muted-foreground">2:00 pm / 10:00 am</dd>
                </div>
              </div>
            </dl>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-border bg-card p-7 sm:p-9"
          >
            <h3 className="font-display text-xl font-semibold">Send an enquiry</h3>
            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="mt-2 w-full resize-y rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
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
        </div>
      </section>

      <footer className="bg-primary py-14 text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold">Njele Lodge</p>
            <p className="mt-1 text-sm text-primary-foreground/70">Ndola, Zambia</p>
          </div>
          <div className="flex gap-6 text-sm text-primary-foreground/80">
            <a href="https://facebook.com" className="hover:text-primary-foreground">Facebook</a>
            <a href="https://instagram.com" className="hover:text-primary-foreground">Instagram</a>
            <a href="https://wa.me/260973936455" className="hover:text-primary-foreground">
              WhatsApp
            </a>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-6 text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Njele Lodge. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
