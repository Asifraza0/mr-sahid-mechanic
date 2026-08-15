import { Check, Wrench, Timer, Banknote, Clock } from "lucide-react";

const features = [
  {
    icon: Wrench,
    title: "On-Site Service",
    description: "We come to your location — home, office, or roadside",
  },
  {
    icon: Timer,
    title: "Experienced Mechanic",
    description: "10+ years of hands-on vehicle electrical expertise",
  },
  {
    icon: Clock,
    title: "Quick Response",
    description: "Bike response available for faster reach",
  },
  {
    icon: Banknote,
    title: "Affordable Pricing",
    description: "Best rates in Daman with no hidden charges",
  },
  {
    icon: Check,
    title: "Service Till 12 AM",
    description: "Late night emergency support available",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-neutral-800" />
          <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider whitespace-nowrap">
            Why Choose Us
          </h2>
          <div className="h-px flex-1 bg-neutral-800" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 bg-neutral-900 border border-neutral-800 p-5 rounded-xl hover:border-amber-400/20 transition-colors"
            >
              <div className="w-10 h-10 bg-amber-400/10 rounded-lg flex items-center justify-center text-amber-400 shrink-0">
                <feature.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-neutral-200 mb-1">
                  {feature.title}
                </h3>
                <p className="text-xs text-neutral-500">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}