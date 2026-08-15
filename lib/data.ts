import {
  Truck,
  Car,
  Bus,
  Battery,
  Zap,
  Settings,
  Lightbulb,
  AlertTriangle,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  features: string[];
  keywords: string[];
}

export const services: Service[] = [
  {
    slug: "truck-electrical-repair",
    title: "Truck Electrical Repair",
    shortTitle: "Truck Electrical",
    description:
      "Expert electrical repair services for all types of trucks and heavy commercial vehicles in Daman and nearby areas.",
    longDescription:
      "We provide comprehensive truck electrical repair services including wiring harness repair, battery replacement, alternator repair, starter motor fixing, lighting system repairs, and complete electrical diagnostics for all truck brands. Available on-road and on-site.",
    icon: Truck,
    features: [
      "Wiring harness repair & replacement",
      "Battery & alternator service",
      "Starter motor repair",
      "Lighting & indicator repair",
      "Complete electrical diagnostics",
      "On-road breakdown service",
    ],
    keywords: [
      "truck electrician Daman",
      "truck electrical repair",
      "commercial vehicle electrician",
    ],
  },
  {
    slug: "car-electrical-repair",
    title: "Car Electrical Repair",
    shortTitle: "Car Electrical",
    description:
      "Professional car electrical repair for all car brands. From battery issues to complex wiring faults — we fix it all.",
    longDescription:
      "Our car electrical repair service covers everything from simple battery replacements to complex ECU diagnostics. We service all car brands including Maruti, Hyundai, Tata, Mahindra, Toyota, Honda, and more. On-site service available at your location.",
    icon: Car,
    features: [
      "Battery replacement & charging",
      "Alternator & self motor repair",
      "Wiring fault diagnosis",
      "Light & indicator repair",
      "Power window & central locking",
      "AC electrical repair",
    ],
    keywords: [
      "car electrician Daman",
      "car electrical repair",
      "auto electrician Vapi",
    ],
  },
  {
    slug: "bus-tempo-service",
    title: "Bus & Tempo Electrical Service",
    shortTitle: "Bus & Tempo",
    description:
      "Specialized electrical services for buses, tempos, and passenger vehicles. Keeping public transport running safely.",
    longDescription:
      "We understand the critical nature of bus and tempo electrical systems. Our services ensure passenger safety with reliable lighting, signaling, battery systems, and complete electrical overhauls for all commercial passenger vehicles.",
    icon: Bus,
    features: [
      "Interior & exterior lighting",
      "Battery & charging system",
      "Indicator & brake light repair",
      "Wiring harness overhaul",
      "Emergency electrical support",
      "Fleet maintenance contracts",
    ],
    keywords: [
      "bus electrician Daman",
      "tempo electrical repair",
      "passenger vehicle electrician",
    ],
  },
  {
    slug: "battery-service",
    title: "Battery Problem & Replacement",
    shortTitle: "Battery",
    description:
      "Quick battery testing, jump-start, and replacement service. All major battery brands available.",
    longDescription:
      "Dead battery? We provide instant battery testing, jump-start service, and on-spot battery replacement with warranty. We stock Exide, Amaron, and other major brands for cars, trucks, and commercial vehicles.",
    icon: Battery,
    features: [
      "Free battery testing",
      "Jump-start service",
      "On-spot replacement",
      "All major brands available",
      "Battery warranty support",
      "Terminal cleaning & maintenance",
    ],
    keywords: [
      "battery replacement Daman",
      "car battery service",
      "truck battery repair",
    ],
  },
  {
    slug: "alternator-repair",
    title: "Alternator Repair",
    shortTitle: "Alternator",
    description:
      "Alternator not charging? Get it repaired or replaced by our expert technician at your location.",
    longDescription:
      "A faulty alternator can leave you stranded. We diagnose alternator issues quickly and provide repair or replacement services for all vehicle types. Genuine parts and warranty included.",
    icon: Zap,
    features: [
      "Alternator diagnostics",
      "Brush & bearing replacement",
      "Voltage regulator repair",
      "Complete alternator replacement",
      "Belt replacement",
      "Charging system test",
    ],
    keywords: [
      "alternator repair Daman",
      "alternator replacement",
      "car alternator service",
    ],
  },
  {
    slug: "self-motor-repair",
    title: "Self Motor (Starter) Repair",
    shortTitle: "Self Motor",
    description:
      "Vehicle not starting? Self motor issues resolved quickly with repair or replacement options.",
    longDescription:
      "The starter motor is crucial for getting your vehicle running. We repair and replace starter motors for cars, trucks, buses, and all commercial vehicles. Quick diagnosis and reliable fixes.",
    icon: Settings,
    features: [
      "Starter motor diagnostics",
      "Solenoid repair",
      "Brush & armature service",
      "Complete starter replacement",
      "Ignition system check",
      "Wiring repair",
    ],
    keywords: [
      "self motor repair Daman",
      "starter motor repair",
      "vehicle not starting",
    ],
  },
  {
    slug: "wiring-repair",
    title: "Wiring & Fault Diagnosis",
    shortTitle: "Wiring",
    description:
      "Complex electrical faults diagnosed and fixed. Short circuits, open circuits, and wiring harness repairs.",
    longDescription:
      "Electrical faults can be tricky to diagnose. Using systematic diagnostic methods, we identify and repair short circuits, open circuits, grounding issues, and complete wiring harness damage in all vehicle types.",
    icon: Lightbulb,
    features: [
      "Short circuit diagnosis",
      "Wiring harness repair",
      "Open circuit tracing",
      "Ground fault repair",
      "Fuse box service",
      "Relay & switch replacement",
    ],
    keywords: [
      "wiring repair Daman",
      "electrical fault diagnosis",
      "vehicle wiring service",
    ],
  },
  {
    slug: "breakdown-service",
    title: "Breakdown Service",
    shortTitle: "Breakdown",
    description:
      "24x7 emergency vehicle breakdown service in Daman, Vapi, Silvassa. We come to you anywhere, anytime.",
    longDescription:
      "Stuck on the road? Our 24x7 breakdown service ensures you're never left stranded. We provide on-road electrical repairs, battery jump-starts, and emergency towing assistance across Daman and surrounding areas.",
    icon: AlertTriangle,
    features: [
      "24x7 emergency response",
      "On-road electrical repair",
      "Battery jump-start",
      "Towing assistance",
      "Quick bike response",
      "Highway breakdown support",
    ],
    keywords: [
      "breakdown service Daman",
      "emergency mechanic",
      "on road mechanic",
    ],
  },
];

export const reviews = [
  {
    name: "Rajesh Patel",
    rating: 5,
    text: "Fast response and excellent electrical work on my truck. Mr Sahid reached within 30 minutes and fixed the alternator issue on the spot. Highly recommended!",
    vehicle: "Tata Truck",
    date: "2 weeks ago",
  },
  {
    name: "Mohammed Khan",
    rating: 5,
    text: "My car battery died at midnight near Vapi. Called Mr Sahid and he came immediately with a new battery. Very professional service at reasonable price.",
    vehicle: "Honda City",
    date: "1 month ago",
  },
  {
    name: "Suresh Gupta",
    rating: 5,
    text: "Best vehicle electrician in Daman. Fixed the wiring fault in my bus that 2 other mechanics couldn't diagnose. Expert work!",
    vehicle: "Ashok Leyland Bus",
    date: "1 month ago",
  },
  {
    name: "Amit Shah",
    rating: 5,
    text: "Called for tempo electrical repair. Quick service, affordable pricing, and genuine parts. Will definitely call again for any vehicle electrical issues.",
    vehicle: "Mahindra Tempo",
    date: "2 months ago",
  },
];

export const faqs = [
  {
    question: "Do you provide on-road service?",
    answer:
      "Yes, Mr Sahid Mechanic provides on-site vehicle electrical repair services. We come to your location — whether you're at home, office, or stranded on the road.",
  },
  {
    question: "Do you repair trucks and heavy vehicles?",
    answer:
      "Absolutely. We specialize in truck electrical repair, bus electrical service, and all types of commercial vehicles including tempos and pickups.",
  },
  {
    question: "Do you provide emergency service at night?",
    answer:
      "Yes, emergency and on-road service is available up to 12:00 AM, subject to availability. For night breakdowns, please call or WhatsApp us immediately.",
  },
  {
    question: "Do you have a fixed shop or garage?",
    answer:
      "We operate as a mobile mechanic service. There is no fixed shop — the mechanic travels directly to the customer's location, saving you time and towing costs.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We primarily serve Daman (Nani Daman, Moti Daman, Industrial areas), Vapi, Silvassa, Dadra & Nagar Haveli, and nearby highway areas.",
  },
  {
    question: "What types of payment do you accept?",
    answer:
      "We accept cash, UPI (Google Pay, PhonePe, Paytm), and bank transfers. Payment is collected after the service is completed.",
  },
  {
    question: "Do you provide warranty on repairs?",
    answer:
      "Yes, we provide warranty on parts replaced and workmanship. Warranty duration depends on the type of repair and parts used.",
  },
];

export const serviceAreas = [
  {
    name: "Daman",
    areas: ["Nani Daman", "Moti Daman", "Industrial Area", "Daman Ganga", "Coastal Highway"],
  },
  {
    name: "Vapi",
    areas: ["GIDC Vapi", "Dungra", "Chanod", "Pardi", "Highway NH-48"],
  },
  {
    name: "Silvassa",
    areas: ["Silvassa Town", "Amli", "Samarvarni", "Vasona", "Khanvel Road"],
  },
  {
    name: "Nearby",
    areas: ["Dadra & Nagar Haveli", "Naroli", "Dadra", "Madhya Pradesh Border", "Gujarat Border"],
  },
];

export const galleryItems = [
  { title: "Truck Repair", category: "Truck" },
  { title: "Battery Replacement", category: "Battery" },
  { title: "Alternator Repair", category: "Alternator" },
  { title: "Wiring Work", category: "Wiring" },
  { title: "Self Motor Fix", category: "Self Motor" },
  { title: "Night Breakdown", category: "Breakdown" },
  { title: "On-Road Service", category: "Service" },
  { title: "Customer Vehicle", category: "Car" },
];