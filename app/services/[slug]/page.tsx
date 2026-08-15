import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Phone,
  Wrench,
} from "lucide-react";
import Link from "next/link";

type Props = {
  params: {
    slug: string;
  };
};

// IMPORTANT for output: "export"
export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServiceDetailPage({ params }: Props) {
  const service = services.find(
    (item) => item.slug === params.slug
  );

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  return (
    <main className="min-h-screen bg-neutral-950 text-white">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-neutral-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(251,191,36,0.12),transparent_45%)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

          <Link
            href="/services/"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-amber-400 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>

          <div className="max-w-4xl">

            <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-6">
              <Icon className="w-8 h-8 text-amber-400" />
            </div>

            <h1 className="text-4xl md:text-6xl font-black">
              {service.title}
            </h1>

            <p className="mt-6 text-lg text-neutral-400 leading-relaxed">
              {service.longDescription}
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <a
                href="tel:+916201410213"
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-black px-6 py-3 font-bold"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>

              <a
                href="https://www.google.com/maps/search/Daman,+Daman+and+Diu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-6 py-3 font-semibold"
              >
                <MapPin className="w-4 h-4" />
                Find Service Area
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2">

            <div className="rounded-3xl border border-neutral-800 bg-neutral-900/60 p-6 md:p-8">

              <h2 className="text-2xl font-bold mb-6">
                What We Provide
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">

                {service.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-neutral-800 bg-neutral-950/60 p-4"
                  >
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />

                    <span className="text-neutral-300 text-sm">
                      {feature}
                    </span>
                  </div>
                ))}

              </div>

            </div>

            <div className="mt-8 rounded-3xl border border-neutral-800 bg-neutral-900/60 p-6 md:p-8">

              <h2 className="text-xl font-bold mb-5">
                Service Information
              </h2>

              <div className="flex flex-wrap gap-2">
                {service.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="px-3 py-1.5 rounded-full bg-neutral-800 border border-neutral-700 text-xs text-neutral-400"
                  >
                    {keyword}
                  </span>
                ))}
              </div>

            </div>

          </div>

          {/* Contact */}
          <div>

            <div className="rounded-3xl border border-amber-400/20 bg-amber-400/[0.04] p-6 sticky top-24">

              <div className="w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center mb-5">
                <Wrench className="w-6 h-6 text-amber-400" />
              </div>

              <h3 className="text-xl font-bold">
                Need {service.shortTitle}?
              </h3>

              <p className="text-sm text-neutral-400 mt-3 leading-relaxed">
                Contact Mr Sahid Mechanic for on-road vehicle electrical
                assistance in Daman, Vapi, Silvassa and nearby areas.
              </p>

              <a
                href="tel:+916201410213"
                className="mt-6 flex items-center justify-center gap-2 w-full rounded-xl bg-amber-400 hover:bg-amber-300 text-black py-3 font-bold"
              >
                <Phone className="w-4 h-4" />
                +91 62014 10213
              </a>

              <a
                href="https://wa.me/916201410213"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 w-full rounded-xl bg-green-500 hover:bg-green-400 text-white py-3 font-bold"
              >
                WhatsApp
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}