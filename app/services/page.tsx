import {
  Battery,
  Car,
  Cog,
  Lightbulb,
  MapPin,
  MessageCircle,
  Settings,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Vehicle Electrical Repair",
    description:
      "Complete electrical diagnosis and repair for cars, trucks, buses and other commercial vehicles.",
  },
  {
    icon: Battery,
    title: "Battery Service",
    description:
      "Battery checking, charging, replacement and roadside battery assistance.",
  },
  {
    icon: Settings,
    title: "Alternator Repair",
    description:
      "Alternator testing and repair for charging system problems and battery-drain issues.",
  },
  {
    icon: Cog,
    title: "Self Motor Repair",
    description:
      "Starter and self motor diagnosis and repair when your vehicle is not starting properly.",
  },
  {
    icon: Lightbulb,
    title: "Vehicle Wiring",
    description:
      "Wiring inspection, repair and troubleshooting for vehicle electrical systems.",
  },
  {
    icon: Truck,
    title: "Truck & Bus Electrical",
    description:
      "Electrical repair and breakdown assistance for heavy commercial vehicles.",
  },
  {
    icon: Car,
    title: "Car Electrical Service",
    description:
      "Electrical troubleshooting for cars including lights, starting, charging and wiring.",
  },
  {
    icon: Wrench,
    title: "On-Road Breakdown Service",
    description:
      "On-site mechanical and electrical assistance when your vehicle breaks down on the road.",
  },
];

const serviceAreas = [
  "Daman",
  "Vapi",
  "Silvassa",
  "Dabhel",
  "Kachigam",
  "Bhimpore",
  "Nearby Industrial Areas",
];

export default function ServicesPage() {
  return (
    <main className="bg-neutral-950 text-white">
      {/* Hero */}
      <section className="relative py-16 md:py-24 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 text-amber-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <ShieldCheck className="w-4 h-4" />
              Professional Vehicle Electrical Service
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Our{" "}
              <span className="text-amber-400">Services</span>
            </h1>

            <p className="mt-5 text-lg text-neutral-400 max-w-2xl leading-relaxed">
              Reliable vehicle electrical repair and roadside assistance for
              cars, trucks, buses and commercial vehicles in Daman, Vapi,
              Silvassa and nearby areas.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a
                href="https://wa.me/916201410213"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-black px-6 py-3 rounded-lg font-bold transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>

              <a
                href="tel:+916201410213"
                className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                <Wrench className="w-5 h-5" />
                Call Mechanic
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px flex-1 bg-neutral-800" />

            <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider whitespace-nowrap">
              What We Do
            </h2>

            <div className="h-px flex-1 bg-neutral-800" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group bg-neutral-900 border border-neutral-800 hover:border-amber-400/40 rounded-xl p-6 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-amber-400" />
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                    {service.description}
                  </p>

                  <a
                    href={`https://wa.me/916201410213?text=${encodeURIComponent(
                      `Hello Mr Sahid Mechanic, I need ${service.title} service.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-amber-400 hover:text-amber-300"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Get Service
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Areas */}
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
                key={area}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-5"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400" />

                  <h3 className="font-bold text-amber-400">
                    {area}
                  </h3>
                </div>

                <p className="mt-2 text-sm text-neutral-500">
                  Vehicle electrical repair and roadside assistance
                  available.
                </p>
              </div>
            ))}
          </div>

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

      {/* Emergency CTA */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-amber-400/20 bg-amber-400/5 p-8 md:p-12 text-center">
            <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl" />

            <div className="relative">
              <Zap className="w-10 h-10 text-amber-400 mx-auto mb-5" />

              <h2 className="text-3xl md:text-4xl font-bold">
                Vehicle Breakdown?
              </h2>

              <p className="mt-4 text-neutral-400 max-w-xl mx-auto">
                Don't stay stranded. Contact Mr Sahid Mechanic for vehicle
                electrical repair and roadside assistance.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
                <a
                  href="https://wa.me/916201410213"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-black px-7 py-3 rounded-lg font-bold transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Now
                </a>

                <a
                  href="tel:+916201410213"
                  className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 px-7 py-3 rounded-lg font-bold transition-colors"
                >
                  Call +91 62014 10213
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}