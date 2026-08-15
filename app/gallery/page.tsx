"use client";

import {
  Camera,
  Image as ImageIcon,
  MessageCircle,
  Wrench,
} from "lucide-react";

const gallery = [
  {
    src: "/images/gallery/mechanic-1.jpg",
    title: "Vehicle Electrical Repair",
  },
  {
    src: "/images/gallery/mechanic-2.jpg",
    title: "Battery Service",
  },
  {
    src: "/images/gallery/mechanic-3.jpg",
    title: "Vehicle Wiring",
  },
  {
    src: "/images/gallery/mechanic-4.jpg",
    title: "Roadside Assistance",
  },
  {
    src: "/images/gallery/mechanic-5.jpg",
    title: "Truck Electrical Service",
  },
  {
    src: "/images/gallery/mechanic-6.jpg",
    title: "Electrical Diagnosis",
  },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">

      {/* HERO */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-amber-400/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-2 text-sm text-amber-400">
              <Camera className="h-4 w-4" />
              Our Work
            </div>

            <h1 className="mt-6 text-5xl font-black md:text-6xl">
              Service
              <span className="text-amber-400"> Gallery</span>
            </h1>

            <p className="mt-5 text-lg text-neutral-400">
              Take a look at our vehicle electrical repair, roadside
              assistance and service work.
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <div
              key={item.src}
              className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-neutral-900 ${
                index === 0 ? "lg:row-span-2" : ""
              }`}
            >
              <div
                className={`relative ${
                  index === 0 ? "h-full min-h-[500px]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-70" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 text-amber-400">
                    <Wrench className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Service
                    </span>
                  </div>

                  <h2 className="mt-2 text-xl font-bold">
                    {item.title}
                  </h2>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EMPTY GALLERY FALLBACK */}
      <section className="pb-20">
        <div className="mx-auto max-w-xl px-4 text-center">
          <ImageIcon className="mx-auto h-8 w-8 text-neutral-600" />

          <p className="mt-4 text-sm text-neutral-500">
            Add your actual workshop and service photos inside
            <span className="text-amber-400">
              {" "}public/images/gallery/
            </span>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/[0.05] py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-black md:text-4xl">
            Need Our Service?
          </h2>

          <p className="mt-4 text-neutral-400">
            Contact us directly for vehicle electrical repair and roadside
            assistance.
          </p>

          <a
            href="https://wa.me/916201410213"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-7 py-3.5 font-bold text-black hover:bg-amber-300"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp Now
          </a>
        </div>
      </section>
    </main>
  );
}