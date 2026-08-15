import { serviceAreas } from "@/lib/data";
import { MapPin } from "lucide-react";

export default function ServiceAreas() {
  return (
    <section className="py-12 md:py-16 bg-neutral-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-neutral-800" />
          <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider whitespace-nowrap">
            Service Areas
          </h2>
          <div className="h-px flex-1 bg-neutral-800" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {serviceAreas.map((area) => (
            <div
              key={area.name}
              className="bg-neutral-900 border border-neutral-800 rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-amber-400" />
                <h3 className="font-bold text-amber-400">{area.name}</h3>
              </div>
              <ul className="space-y-1.5">
                {area.areas.map((subArea) => (
                  <li
                    key={subArea}
                    className="text-sm text-neutral-400 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                    {subArea}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Google Maps Button */}
        <div className="mt-8 text-center">
          <a
            href="https://www.google.com/maps/search/Daman,+Daman+and+Diu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 px-6 py-3 rounded-lg text-sm font-medium transition-colors"
          >
            <MapPin className="w-4 h-4" />
            Find Our Service Area on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}