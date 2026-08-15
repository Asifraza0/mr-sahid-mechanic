import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";

export default function ContactSection() {
  const whatsappUrl =
    "https://wa.me/916201410213?text=Hello%20Mr%20Sahid%2C%20I%20need%20vehicle%20repair%20service.";

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-neutral-800" />
          <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider whitespace-nowrap">
            Contact Us
          </h2>
          <div className="h-px flex-1 bg-neutral-800" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="tel:+916201410213"
            className="flex items-center gap-4 bg-neutral-900 border border-neutral-800 p-6 rounded-xl hover:border-amber-400/30 transition-colors group"
          >
            <div className="w-12 h-12 bg-amber-400/10 rounded-lg flex items-center justify-center group-hover:bg-amber-400/20 transition-colors">
              <Phone className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">Call Now</p>
              <p className="font-bold text-white">+91 62014 10213</p>
            </div>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-neutral-900 border border-neutral-800 p-6 rounded-xl hover:border-green-500/30 transition-colors group"
          >
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
              <MessageCircle className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">WhatsApp</p>
              <p className="font-bold text-white">Quick Help</p>
            </div>
          </a>

          <div className="flex items-center gap-4 bg-neutral-900 border border-neutral-800 p-6 rounded-xl">
            <div className="w-12 h-12 bg-amber-400/10 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">Service Area</p>
              <p className="font-bold text-white text-sm">
                Daman, Vapi, Silvassa
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-neutral-900 border border-neutral-800 p-6 rounded-xl">
            <div className="w-12 h-12 bg-amber-400/10 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-neutral-500 mb-1">Availability</p>
              <p className="font-bold text-white">Till 12:00 AM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}