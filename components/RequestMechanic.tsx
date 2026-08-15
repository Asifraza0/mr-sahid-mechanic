"use client";

import { useState } from "react";
import { MessageCircle, AlertTriangle } from "lucide-react";

interface FormData {
  name: string;
  mobile: string;
  vehicleType: string;
  problem: string;
  location: string;
}

export default function RequestMechanic() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    mobile: "",
    vehicleType: "",
    problem: "",
    location: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Mr Sahid Mechanic,

I need emergency vehicle repair service.

Name: ${formData.name}
Mobile: ${formData.mobile}
Vehicle: ${formData.vehicleType}
Problem: ${formData.problem}
Location: ${formData.location}

Please contact me as soon as possible.`;

    const url = `https://wa.me/916201410213?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto">
          <div className="bg-gradient-to-br from-red-500/10 to-amber-500/10 border border-red-500/20 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Request Mechanic
                </h2>
                <p className="text-xs text-neutral-400">
                  Fill details and send via WhatsApp
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Number"
                required
                pattern="[0-9]{10}"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
              <select
                name="vehicleType"
                required
                value={formData.vehicleType}
                onChange={handleChange}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-sm text-neutral-400 focus:outline-none focus:border-amber-400 transition-colors appearance-none"
              >
                <option value="">Select Vehicle Type</option>
                <option value="Truck">Truck</option>
                <option value="Car">Car</option>
                <option value="Bus/Tempo">Bus / Tempo</option>
                <option value="Pickup">Pickup</option>
                <option value="Other">Other</option>
              </select>
              <select
                name="problem"
                required
                value={formData.problem}
                onChange={handleChange}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-sm text-neutral-400 focus:outline-none focus:border-amber-400 transition-colors appearance-none"
              >
                <option value="">Select Problem</option>
                <option value="Vehicle Not Starting">Vehicle Not Starting</option>
                <option value="Battery Problem">Battery Problem</option>
                <option value="Alternator Issue">Alternator Issue</option>
                <option value="Self Motor">Self Motor</option>
                <option value="Wiring Fault">Wiring Fault</option>
                <option value="Lights/Indicator">Lights / Indicator</option>
                <option value="Other Electrical">Other Electrical</option>
              </select>
              <input
                type="text"
                name="location"
                placeholder="Current Location (e.g., Nani Daman, Highway)"
                required
                value={formData.location}
                onChange={handleChange}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-400 text-white py-3.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/40 active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                Send Request on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}