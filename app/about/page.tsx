"use client";

import {
  Award,
  Battery,
  Car,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";

const services = [
  "Vehicle Electrical Repair",
  "Battery Checking & Replacement",
  "Alternator Repair",
  "Self Motor / Starter Repair",
  "Vehicle Wiring Repair",
  "Truck & Bus Electrical Service",
  "Car Electrical Service",
  "Roadside Breakdown Assistance",
];

const stats = [
  {
    value: "24/7",
    label: "Roadside Assistance",
    icon: Clock3,
  },
  {
    value: "4+",
    label: "Vehicle Categories",
    icon: Car,
  },
  {
    value: "Local",
    label: "Daman & Nearby",
    icon: MapPin,
  },
  {
    value: "Fast",
    label: "Response",
    icon: Zap,
  },
];

const areas = [
  "Daman",
  "Vapi",
  "Silvassa",
  "Dabhel",
  "Kachigam",
  "Bhimpore",
];

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden bg-neutral-950 text-white">
      {/* =========================================================
          GLOBAL BACKGROUND
      ========================================================= */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[10%] top-[5%] h-72 w-72 rounded-full bg-amber-400/10 blur-[120px]" />
        <div className="absolute right-[5%] top-[30%] h-96 w-96 rounded-full bg-orange-500/5 blur-[140px]" />
        <div className="absolute bottom-[10%] left-[35%] h-80 w-80 rounded-full bg-yellow-400/5 blur-[130px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative min-h-[720px] flex items-center overflow-hidden">
        {/* 3D floor/grid */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-[360px] w-[900px] -translate-x-1/2 [transform:perspective(600px)_rotateX(60deg)] opacity-30">
          <div className="h-full w-full bg-[linear-gradient(rgba(251,191,36,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(251,191,36,0.16)_1px,transparent_1px)] bg-[size:50px_50px]" />
        </div>

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-2 text-sm text-amber-400 backdrop-blur-xl">
                <Sparkles className="h-4 w-4" />
                About Mr Sahid Mechanic
              </div>

              <h1 className="mt-7 text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
                We Keep
                <br />

                <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                  Your Vehicle
                </span>

                <br />

                Moving.
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-relaxed text-neutral-400">
                Professional vehicle electrical repair and roadside
                assistance for cars, trucks, buses and commercial vehicles
                across Daman, Vapi, Silvassa and nearby areas.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/916201410213"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-bold text-black shadow-[0_0_35px_rgba(251,191,36,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_0_45px_rgba(251,191,36,0.25)]"
                >
                  <MessageCircle className="h-5 w-5 transition-transform group-hover:rotate-6" />
                  WhatsApp Us
                </a>

                <a
                  href="tel:+916201410213"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-white/[0.03] px-6 py-3.5 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/[0.06]"
                >
                  <Wrench className="h-5 w-5 text-amber-400" />
                  Call Mechanic
                </a>
              </div>
            </div>

            {/* RIGHT 3D OBJECT */}
            <div className="relative flex min-h-[480px] items-center justify-center [perspective:1200px]">

              {/* Glow */}
              <div className="absolute h-72 w-72 rounded-full bg-amber-400/10 blur-[100px]" />

              {/* Main 3D Card */}
              <div className="relative h-[360px] w-[290px] sm:h-[410px] sm:w-[330px] [transform:rotateY(-12deg)_rotateX(7deg)] transition-transform duration-700 hover:[transform:rotateY(0deg)_rotateX(0deg)]">

                {/* Back layer */}
                <div className="absolute inset-0 translate-x-8 translate-y-8 rounded-[30px] border border-amber-400/10 bg-amber-400/[0.02]" />

                {/* Main glass */}
                <div className="absolute inset-0 overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.045] p-7 shadow-[0_35px_100px_rgba(0,0,0,0.6)] backdrop-blur-2xl">

                  {/* Shine */}
                  <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl" />

                  <div className="relative flex h-full flex-col justify-between">

                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10">
                          <Wrench className="h-7 w-7 text-amber-400" />
                        </div>

                        <span className="rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1 text-xs text-green-400">
                          AVAILABLE
                        </span>
                      </div>

                      <h2 className="mt-8 text-3xl font-black">
                        Mr Sahid
                        <br />
                        <span className="text-amber-400">
                          Mechanic
                        </span>
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                        Vehicle Electrical
                        <br />
                        & Roadside Assistance
                      </p>
                    </div>

                    {/* Mini icons */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center">
                        <Battery className="mx-auto h-5 w-5 text-amber-400" />
                        <span className="mt-2 block text-[10px] text-neutral-500">
                          Battery
                        </span>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center">
                        <Zap className="mx-auto h-5 w-5 text-amber-400" />
                        <span className="mt-2 block text-[10px] text-neutral-500">
                          Electrical
                        </span>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center">
                        <Truck className="mx-auto h-5 w-5 text-amber-400" />
                        <span className="mt-2 block text-[10px] text-neutral-500">
                          Heavy
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -left-14 top-16 rounded-2xl border border-white/10 bg-neutral-900/80 px-4 py-3 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-amber-400" />
                    <div>
                      <p className="text-xs font-bold">
                        Trusted Service
                      </p>
                      <p className="text-[10px] text-neutral-500">
                        Local Assistance
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating location */}
                <div className="absolute -bottom-7 -right-10 rounded-2xl border border-white/10 bg-neutral-900/80 px-4 py-3 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-amber-400" />
                    <div>
                      <p className="text-xs font-bold">
                        Daman
                      </p>
                      <p className="text-[10px] text-neutral-500">
                        & Nearby Areas
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
          STATS
      ========================================================= */}

      <section className="relative border-y border-white/[0.06] bg-white/[0.015] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-white/[0.06] bg-white/[0.025] p-5 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/20 hover:bg-amber-400/[0.03]"
                >
                  <Icon className="mx-auto h-5 w-5 text-amber-400" />

                  <div className="mt-3 text-2xl font-black">
                    {stat.value}
                  </div>

                  <p className="mt-1 text-xs text-neutral-500">
                    {stat.label}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* =========================================================
          STORY
      ========================================================= */}

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
                Who We Are
              </p>

              <h2 className="mt-4 text-4xl md:text-5xl font-black">
                More Than Just
                <br />
                <span className="text-neutral-500">
                  A Mechanic.
                </span>
              </h2>

              <div className="mt-7 space-y-5 text-neutral-400 leading-relaxed">
                <p>
                  Vehicle problems can happen at the worst possible time.
                  A dead battery, starter failure, alternator problem or
                  damaged wiring can leave you stuck on the road.
                </p>

                <p>
                  Mr Sahid Mechanic focuses on practical vehicle electrical
                  repair and roadside assistance, helping drivers diagnose
                  and solve common electrical and starting problems.
                </p>

                <p>
                  Our service covers cars, trucks, buses and commercial
                  vehicles across Daman, Vapi, Silvassa and surrounding
                  areas.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl border border-amber-400/20 bg-amber-400/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-amber-400" />
                </div>

                <div>
                  <p className="font-bold">
                    Practical. Fast. Local.
                  </p>

                  <p className="text-sm text-neutral-500">
                    Focused on getting your vehicle moving again.
                  </p>
                </div>
              </div>
            </div>

            {/* 3D Feature Stack */}
            <div className="relative [perspective:1000px]">

              <div className="relative mx-auto max-w-md [transform:rotateX(5deg)_rotateY(-7deg)]">

                <div className="absolute -inset-4 rounded-3xl bg-amber-400/5 blur-2xl" />

                <div className="relative rounded-3xl border border-white/10 bg-white/[0.035] p-5 shadow-2xl backdrop-blur-xl">

                  <div className="grid gap-4">

                    <div className="rounded-2xl border border-white/[0.07] bg-neutral-900/80 p-5 transition-transform duration-500 hover:translate-x-2">
                      <div className="flex gap-4">
                        <div className="h-11 w-11 shrink-0 rounded-xl bg-amber-400/10 flex items-center justify-center">
                          <Zap className="h-5 w-5 text-amber-400" />
                        </div>

                        <div>
                          <h3 className="font-bold">
                            Electrical Expertise
                          </h3>

                          <p className="mt-1 text-sm text-neutral-500">
                            Diagnosis and repair of common vehicle electrical
                            problems.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="ml-6 rounded-2xl border border-white/[0.07] bg-neutral-900/80 p-5 transition-transform duration-500 hover:translate-x-2">
                      <div className="flex gap-4">
                        <div className="h-11 w-11 shrink-0 rounded-xl bg-amber-400/10 flex items-center justify-center">
                          <Battery className="h-5 w-5 text-amber-400" />
                        </div>

                        <div>
                          <h3 className="font-bold">
                            Battery & Starting
                          </h3>

                          <p className="mt-1 text-sm text-neutral-500">
                            Battery, starter and charging-system assistance.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="ml-12 rounded-2xl border border-white/[0.07] bg-neutral-900/80 p-5 transition-transform duration-500 hover:translate-x-2">
                      <div className="flex gap-4">
                        <div className="h-11 w-11 shrink-0 rounded-xl bg-amber-400/10 flex items-center justify-center">
                          <Truck className="h-5 w-5 text-amber-400" />
                        </div>

                        <div>
                          <h3 className="font-bold">
                            Roadside Assistance
                          </h3>

                          <p className="mt-1 text-sm text-neutral-500">
                            Help when your vehicle stops working on the road.
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
          SERVICES
      ========================================================= */}

      <section className="relative py-24 bg-neutral-900/20 border-y border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
              Our Expertise
            </p>

            <h2 className="mt-4 text-4xl md:text-5xl font-black">
              What We
              <span className="text-amber-400"> Handle</span>
            </h2>

            <p className="mt-5 text-neutral-400 leading-relaxed">
              A range of vehicle electrical and roadside services designed
              to solve common breakdown and electrical problems.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {services.map((service, index) => (
              <div
                key={service}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-amber-400/30 hover:bg-amber-400/[0.025]"
              >
                <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-amber-400/5 blur-2xl transition-all group-hover:bg-amber-400/10" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-neutral-600">
                      0{index + 1}
                    </span>

                    <CheckCircle2 className="h-5 w-5 text-amber-400/70" />
                  </div>

                  <h3 className="mt-10 font-bold leading-snug">
                    {service}
                  </h3>

                  <div className="mt-5 h-px w-10 bg-amber-400/50 transition-all duration-500 group-hover:w-full" />
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* =========================================================
          SERVICE AREAS
      ========================================================= */}

      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10">
            <MapPin className="h-6 w-6 text-amber-400" />
          </div>

          <p className="mt-6 text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
            Service Coverage
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-black">
            Serving Your Area
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-neutral-400">
            Providing vehicle electrical repair and roadside assistance
            around Daman and nearby locations.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <div
                key={area}
                className="group flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-5 py-3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/30"
              >
                <MapPin className="h-4 w-4 text-amber-400" />

                <span className="text-sm text-neutral-300">
                  {area}
                </span>
              </div>
            ))}
          </div>

          <a
            href="https://www.google.com/maps/search/Daman,+Daman+and+Diu"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-neutral-300 backdrop-blur-xl transition-all hover:border-amber-400/30 hover:text-white"
          >
            <MapPin className="h-4 w-4 text-amber-400" />
            Open Google Maps
          </a>

        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}

      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.08),transparent_45%)]" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[30px] border border-amber-400/20 bg-white/[0.025] p-8 md:p-14 text-center backdrop-blur-xl">

            <div className="absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-amber-400/10 blur-[80px]" />

            <div className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10">
                <Wrench className="h-7 w-7 text-amber-400" />
              </div>

              <h2 className="mt-7 text-4xl md:text-5xl font-black">
                Vehicle Trouble?
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-neutral-400">
                Contact Mr Sahid Mechanic for vehicle electrical repair,
                battery problems, alternator issues, self motor problems
                and roadside assistance.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href="https://wa.me/916201410213"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-7 py-3.5 font-bold text-black transition-all hover:-translate-y-1 hover:bg-amber-300"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Now
                </a>

                <a
                  href="tel:+916201410213"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-7 py-3.5 font-bold transition-all hover:-translate-y-1 hover:border-amber-400/30"
                >
                  <Wrench className="h-5 w-5 text-amber-400" />
                  +91 62014 10213
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}