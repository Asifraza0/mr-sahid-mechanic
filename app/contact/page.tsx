"use client";

import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-neutral-950 text-white">

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[10%] top-0 h-96 w-96 rounded-full bg-amber-400/10 blur-[140px]" />

        <div className="absolute bottom-0 right-[5%] h-96 w-96 rounded-full bg-orange-500/5 blur-[140px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* HERO */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-2 text-sm text-amber-400">
              <Sparkles className="h-4 w-4" />
              Contact Mr Sahid Mechanic
            </div>

            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
              Need a
              <br />
              <span className="text-amber-400">
                Mechanic?
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">
              Contact us for vehicle electrical repair, battery service,
              alternator problems, self motor issues and roadside assistance.
            </p>
          </div>

          {/* CONTACT GRID */}
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">

            {/* LEFT CONTACT CARDS */}
            <div className="space-y-4">

              {/* PHONE */}
              <a
                href="tel:+916201410213"
                className="group block rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-amber-400/30"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10">
                    <Phone className="h-6 w-6 text-amber-400" />
                  </div>

                  <div>
                    <p className="text-sm text-neutral-500">
                      Call Us
                    </p>

                    <p className="mt-1 text-xl font-bold">
                      +91 62014 10213
                    </p>
                  </div>
                </div>
              </a>

              {/* WHATSAPP */}
              <a
                href="https://wa.me/916201410213"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-amber-400/30"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10">
                    <MessageCircle className="h-6 w-6 text-amber-400" />
                  </div>

                  <div>
                    <p className="text-sm text-neutral-500">
                      WhatsApp
                    </p>

                    <p className="mt-1 text-xl font-bold">
                      Chat With Us
                    </p>
                  </div>
                </div>
              </a>

              {/* LOCATION */}
              <a
                href="https://www.google.com/maps/search/Daman,+Daman+and+Diu"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-amber-400/30"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10">
                    <MapPin className="h-6 w-6 text-amber-400" />
                  </div>

                  <div>
                    <p className="text-sm text-neutral-500">
                      Service Area
                    </p>

                    <p className="mt-1 text-xl font-bold">
                      Daman & Nearby Areas
                    </p>
                  </div>
                </div>
              </a>

              {/* TIME */}
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 backdrop-blur-xl">
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10">
                    <Clock className="h-6 w-6 text-amber-400" />
                  </div>

                  <div>
                    <p className="text-sm text-neutral-500">
                      Service Timing
                    </p>

                    <p className="mt-1 text-xl font-bold">
                      Available Till 12 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3D CONTACT CARD */}
            <div className="relative flex min-h-[500px] items-center justify-center [perspective:1200px]">

              <div className="absolute h-80 w-80 rounded-full bg-amber-400/10 blur-[110px]" />

              <div className="relative w-full max-w-md [transform:rotateY(-8deg)_rotateX(5deg)] transition-transform duration-700 hover:[transform:rotateY(0deg)_rotateX(0deg)]">

                <div className="absolute -inset-3 rounded-[30px] bg-amber-400/5 blur-xl" />

                <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.045] p-8 shadow-[0_40px_100px_rgba(0,0,0,0.6)] backdrop-blur-2xl">

                  <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-amber-400/10 blur-3xl" />

                  <div className="relative">

                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10">
                        <Wrench className="h-7 w-7 text-amber-400" />
                      </div>

                      <div className="flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1.5 text-xs text-green-400">
                        <span className="h-2 w-2 rounded-full bg-green-400" />
                        Available
                      </div>
                    </div>

                    <h2 className="mt-8 text-3xl font-black">
                      Mr Sahid
                      <br />
                      <span className="text-amber-400">
                        Mechanic
                      </span>
                    </h2>

                    <p className="mt-3 text-neutral-400">
                      Vehicle Electrical
                      <br />
                      & Roadside Assistance
                    </p>

                    <div className="mt-8 space-y-3">
                      <div className="rounded-xl border border-white/[0.07] bg-black/20 p-4">
                        <div className="flex items-center gap-3">
                          <ShieldCheck className="h-5 w-5 text-amber-400" />
                          <span className="text-sm">
                            Professional Service
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/[0.07] bg-black/20 p-4">
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-amber-400" />
                          <span className="text-sm">
                            Daman & Nearby Areas
                          </span>
                        </div>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/916201410213"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 font-bold text-black transition-all hover:bg-amber-300"
                    >
                      <MessageCircle className="h-5 w-5" />
                      Start WhatsApp Chat
                    </a>

                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="relative border-t border-white/[0.05] bg-neutral-900/20 py-20">
        <div className="mx-auto max-w-7xl px-4">

          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
              Find Us
            </p>

            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              Our Service Area
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-neutral-900">
            <iframe
              src="https://www.google.com/maps?q=Daman,Daman%20and%20Diu&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mr Sahid Mechanic Service Area"
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-24">
        <div className="mx-auto max-w-4xl px-4 text-center">

          <Send className="mx-auto h-9 w-9 text-amber-400" />

          <h2 className="mt-6 text-4xl font-black md:text-5xl">
            Your Vehicle Needs Help?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-neutral-400">
            Don't stay stranded. Contact Mr Sahid Mechanic directly.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="https://wa.me/916201410213"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-7 py-4 font-bold text-black hover:bg-amber-300"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Now
            </a>

            <a
              href="tel:+916201410213"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-7 py-4 font-bold"
            >
              <Phone className="h-5 w-5 text-amber-400" />
              Call Now
            </a>
          </div>

        </div>
      </section>
    </main>
  );
}