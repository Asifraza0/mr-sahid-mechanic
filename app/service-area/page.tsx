import type { Metadata } from "next"
import ServiceAreas from "@/components/ServiceAreas"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Service Area | Mr Sahid Mechanic — Daman, Vapi, Silvassa",
  description:
    "Mr Sahid Mechanic provides on-road vehicle electrical repair across Daman, Vapi, Silvassa, Dadra & Nagar Haveli and nearby highway areas.",
}

export default function ServiceAreaPage() {
  return (
    <>
      <div className="pt-24 pb-12 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">SERVICE AREAS</h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              We travel to your location across Daman and nearby regions. No fixed shop needed.
            </p>
          </div>
        </div>
      </div>
      <ServiceAreas />
      <Footer />
    </>
  )
}