"use client";

import { Phone, MessageCircle, Clock, MapPin } from "lucide-react";

export default function HeroSection() {
  const whatsappUrl =
    "https://wa.me/916201410213?text=Hello%20Mr%20Sahid%2C%20I%20need%20vehicle%20repair%20service.%20My%20vehicle%20is%20in%20Daman.";

  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-900 via-neutral-950 to-neutral-950" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="max-w-3xl mx-auto text-center">
          {/* Emergency Badge */}
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-1.5 rounded-full text-xs font-bold mb-6 animate-pulse">
            <span className="w-2 h-2 bg-red-500 rounded-full" />
            VEHICLE BREAKDOWN?
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-5xl md:text-7xl font-black text-white mb-1 tracking-tight">
            MR SAHID
          </h1>
          <h2 className="font-display text-4xl md:text-6xl font-black text-amber-400 mb-6 tracking-tight">
            MECHANIC
          </h2>

          <p className="text-neutral-300 text-lg md:text-xl mb-2 font-medium">
            Vehicle Electrical Repair & On-Road Breakdown Service
          </p>
          <p className="text-amber-400/90 text-sm md:text-base font-bold uppercase tracking-widest mb-4">
            Truck • Car • Bus • Tempo • Commercial Vehicles
          </p>

          <div className="flex items-center justify-center gap-2 text-neutral-500 text-sm mb-10">
            <MapPin className="w-4 h-4" />
            <span>Daman | Vapi | Silvassa & Nearby Areas</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-8">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white py-4 px-8 rounded-xl font-bold text-lg shadow-lg shadow-green-500/20 hover:shadow-green-500/40 transition-all active:scale-95"
            >
              <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
              WhatsApp Now
            </a>
            <a
              href="tel:+916201410213"
              className="group flex items-center justify-center gap-3 bg-amber-400 hover:bg-amber-300 text-black py-4 px-8 rounded-xl font-bold text-lg shadow-lg shadow-amber-400/20 hover:shadow-amber-400/40 transition-all active:scale-95"
            >
              <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">Call: </span>+91 62014 10213
            </a>
          </div>

          {/* Service Till Badge */}
          <div className="inline-flex items-center gap-3 bg-amber-400/10 border border-amber-400/30 px-6 py-3 rounded-full">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
            </span>
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400 font-bold text-sm md:text-base">
              SERVICE AVAILABLE TILL 12:00 AM
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}