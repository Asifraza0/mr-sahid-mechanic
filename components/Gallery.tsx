import { galleryItems } from "@/lib/data";
import { Camera } from "lucide-react";

export default function Gallery() {
  return (
    <section className="py-12 md:py-16 bg-neutral-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-neutral-800" />
          <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider whitespace-nowrap">
            Our Work
          </h2>
          <div className="h-px flex-1 bg-neutral-800" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-square bg-neutral-800 rounded-xl overflow-hidden border border-neutral-700 hover:border-amber-400/30 transition-colors"
            >
              {/* Placeholder - Replace with actual image */}
              <div className="absolute inset-0 flex items-center justify-center bg-neutral-800">
                <Camera className="w-8 h-8 text-neutral-600 group-hover:text-amber-400/50 transition-colors" />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-xs font-bold text-white">{item.title}</p>
                <p className="text-[10px] text-neutral-400">{item.category}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-neutral-500 mt-6">
          Replace placeholders with actual work photos in{" "}
          <code className="text-amber-400">public/images/</code>
        </p>
      </div>
    </section>
  );
}