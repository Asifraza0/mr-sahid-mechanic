import type { Metadata } from "next"
import FAQ from "@/components/FAQ"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "FAQ | Mr Sahid Mechanic — Vehicle Repair Questions",
  description:
    "Frequently asked questions about Mr Sahid Mechanic services. On-road repair, truck electrician, car electrical, battery service in Daman.",
}

export default function FAQPage() {
  return (
    <>
      <div className="pt-24 pb-12 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">FAQ</h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Common questions about our vehicle electrical repair services.
            </p>
          </div>
        </div>
      </div>
      <FAQ />

    </>
  )
}