"use client";

import { Phone, MessageCircle, MapPin } from "lucide-react";

export default function StickyBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-neutral-900/95 backdrop-blur-lg border-t border-neutral-800 p-3 flex justify-around items-center z-50 md:hidden">
      <a
        href="https://wa.me/916201410213?text=Hello%20Mr%20Sahid%2C%20I%20need%20vehicle%20repair%20service."
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-green-500 hover:text-green-400 transition-colors active:scale-95"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="text-[10px] font-bold">WhatsApp</span>
      </a>

      <a
        href="tel:+916201410213"
        className="flex flex-col items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors active:scale-95"
      >
        <Phone className="w-6 h-6" />
        <span className="text-[10px] font-bold">Call</span>
      </a>

      <a
        href="/contact/"
        className="flex flex-col items-center gap-1 text-red-500 hover:text-red-400 transition-colors active:scale-95"
      >
        <MapPin className="w-6 h-6" />
        <span className="text-[10px] font-bold">Help</span>
      </a>
    </div>
  );
}