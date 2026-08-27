import Image from "next/image";
import { packages } from "../data/packages";
import { EnquiryForm } from "./enquiry-form";

export default function Home() {
  return (
    <div className="min-h-full">
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-white">
          <a href="/" className="font-[family-name:var(--font-fraunces)] text-xl tracking-tight">
            Sky Young Holidays
          </a>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#packages" className="hover:text-gold">
              Packages
            </a>
            <a href="#why" className="hover:text-gold">
              Why us
            </a>
            <a href="#enquire" className="rounded-full bg-gold px-4 py-2 font-medium text-navy">
              Plan a trip
            </a>
          </nav>
        </div>
      </header>

      <section className="relative min-h-[88vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80"
          alt="Travellers looking out over a mountain road"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy/55" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-6 pb-20 pt-32 text-white">
          <p className="mb-4 text-sm uppercase tracking-[0.28em] text-gold">
            Travel, planned properly
          </p>
          <h1 className="max-w-3xl font-[family-name:var(--font-fraunces)] text-5xl leading-[1.05] md:text-7xl">
            Holidays that feel considered, not compiled.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            Domestic getaways and international itineraries, built around how you
            actually like to travel.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#packages"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-navy"
            >
              Browse packages
            </a>
            <a
              href="#enquire"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-medium"
            >
              Request a custom plan
            </a>
          </div>
        </div>
      </section>

      <section id="packages" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-gold">Featured</p>
            <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-4xl text-navy">
              Packages worth leaving home for
            </h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-3xl bg-white shadow-[0_18px_50px_rgba(14,36,51,0.08)]"
            >
              <div className="relative h-56">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-fraunces)] text-2xl text-navy">
                    {item.title}
                  </h3>
                  <span className="text-sm text-navy/60">{item.nights}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-navy/70">{item.blurb}</p>
                <p className="mt-5 text-sm font-medium text-navy">
                  From {item.price} per person
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="why" className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-3">
          {[
            {
              title: "Itineraries with room to breathe",
              body: "We plan the transfers, stays, and must-sees — and leave space so the trip does not feel like a checklist.",
            },
            {
              title: "Honest pricing",
              body: "Clear inclusions, no last-minute surprises. You will know what is covered before you pay.",
            },
            {
              title: "Someone on the line",
              body: "A real planner handles your booking from first enquiry through the last airport drop.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="font-[family-name:var(--font-fraunces)] text-2xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/75">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="enquire" className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="font-[family-name:var(--font-fraunces)] text-4xl text-navy">
          Tell us where you want to go
        </h2>
        <p className="mt-3 text-navy/70">
          Share a few details and we will come back with dates, stays, and a
          price that makes sense.
        </p>
        <EnquiryForm />
      </section>

      <footer className="border-t border-navy/10 px-6 py-8 text-sm text-navy/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p>Sky Young Holidays</p>
          <p>Domestic and international holiday planning</p>
        </div>
      </footer>
    </div>
  );
}
