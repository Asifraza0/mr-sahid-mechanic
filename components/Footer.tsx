"use client";
import NavigationLink from "@/components/NavigationLink";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Wrench,
} from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About Us" },
  { href: "/service-area/", label: "Service Areas" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/reviews/", label: "Reviews" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];

const services = [
  "Truck Electrical",
  "Car Electrical",
  "Bus & Tempo",
  "Battery Service",
  "Alternator Repair",
  "Self Motor",
  "Wiring Repair",
  "Breakdown Service",
];

export default function Footer() {
  const router = useRouter();

  const navigateWithLoader = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();

    // Same page - don't show loader
    if (window.location.pathname === href) {
      return;
    }

    // Tell UniversalLoader to start
    window.dispatchEvent(
      new Event("mr-sahid-navigation-start")
    );

    // Navigate
    setTimeout(() => {
      router.push(href);
    }, 150);
  };

  return (
    <footer className="bg-neutral-900 border-t border-neutral-800 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* BRAND */}
          <div>
            <Link
              href="/"
              onClick={(e) => navigateWithLoader(e, "/")}
              className="flex items-center gap-3 mb-4 group"
            >
              <div className="w-10 h-10 bg-amber-400 rounded-lg flex items-center justify-center">
                <Wrench className="w-6 h-6 text-black" />
              </div>

              <div>
                <div className="text-sm font-black text-amber-400 tracking-wider">
                  DAMAN 24x7
                </div>

                <div className="text-[10px] text-neutral-400 uppercase tracking-widest">
                  Vehicle Electrical
                </div>
              </div>
            </Link>

            <p className="text-neutral-400 text-sm leading-relaxed">
              Professional on-road vehicle electrical repair services in
              Daman, Vapi, Silvassa and nearby areas. Available 24x7 till
              12:00 AM.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>

            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <NavigationLink
                    href={link.href}
                    onClick={(e) =>
                      navigateWithLoader(e, link.href)
                    }
                    className="text-neutral-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {link.label}
                  </NavigationLink>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Services
            </h4>

            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <NavigationLink
                    href="/services/"
                    onClick={(e) =>
                      navigateWithLoader(e, "/services/")
                    }
                    className="text-neutral-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {service}
                  </NavigationLink>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Contact
            </h4>

            <ul className="space-y-3">

              {/* PHONE - NO LOADER */}
              <li>
                <a
                  href="tel:+916201410213"
                  className="flex items-center gap-3 text-neutral-400 hover:text-amber-400 text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  +91 62014 10213
                </a>
              </li>

              {/* WHATSAPP - NO LOADER */}
              <li>
                <a
                  href="https://wa.me/916201410213?text=Hello%20Mr%20Sahid%2C%20I%20need%20vehicle%20repair%20service."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-400 hover:text-green-400 text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  WhatsApp Us
                </a>
              </li>

              {/* LOCATION */}
              <li className="flex items-start gap-3 text-neutral-400 text-sm">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />

                <span>
                  Daman, Vapi, Silvassa & Nearby Areas
                </span>
              </li>

              {/* TIME */}
              <li className="flex items-center gap-3 text-neutral-400 text-sm">
                <Clock className="w-4 h-4 shrink-0" />

                <span>
                  Service till 12:00 AM
                </span>
              </li>

            </ul>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-10 pt-8 border-t border-neutral-800 text-center">
          <p className="text-neutral-500 text-sm">
            &copy; {new Date().getFullYear()} Mr Sahid Mechanic.
            All rights reserved. Daman 24x7 Vehicle Electrical Service.
          </p>
        </div>

      </div>
    </footer>
  );
}