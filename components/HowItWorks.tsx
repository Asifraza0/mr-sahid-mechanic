    import { Phone, MapPin, User, Wrench } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Call / WhatsApp",
    description: "Reach us instantly via call or WhatsApp",
  },
  {
    icon: MapPin,
    title: "Share Location",
    description: "Send your location via WhatsApp",
  },
  {
    icon: User,
    title: "Mechanic Reaches You",
    description: "Quick bike response to your location",
  },
  {
    icon: Wrench,
    title: "Vehicle Repaired",
    description: "Get back on the road safely",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-12 md:py-16 bg-neutral-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-neutral-800" />
          <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider whitespace-nowrap">
            How It Works
          </h2>
          <div className="h-px flex-1 bg-neutral-800" />
        </div>
        <div className="max-w-2xl mx-auto">
          {steps.map((step, index) => (
            <div key={step.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-amber-400 text-black rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                  {index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-12 bg-neutral-700 my-1" />
                )}
              </div>
              <div className={`pb-8 ${index === steps.length - 1 ? "pb-0" : ""}`}>
                <div className="flex items-center gap-2 mb-1">
                  <step.icon className="w-4 h-4 text-amber-400" />
                  <h3 className="font-bold text-sm text-neutral-200">
                    {step.title}
                  </h3>
                </div>
                <p className="text-xs text-neutral-500">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}