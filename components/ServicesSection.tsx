import { services } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import ServiceCard from "./ServiceCard";

export default function ServicesSection() {
  return (
    <section className="py-12 md:py-16 bg-neutral-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Services"
          subtitle="Comprehensive vehicle electrical solutions for all types of vehicles"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {services.map((service) => (
            <ServiceCard
              key={service.slug}
              slug={service.slug}
              title={service.title}
              shortTitle={service.shortTitle}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}