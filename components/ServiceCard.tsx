import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
}

export default function ServiceCard({
  slug,
  title,
  shortTitle,
  description,
  icon: Icon,
}: ServiceCardProps) {
  return (
    <Link
      href={`/services/${slug}/`}
      className="group block bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700/50 hover:border-amber-400/30 p-5 rounded-xl transition-all active:scale-95"
    >
      <div className="w-12 h-12 bg-amber-400/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-400/20 transition-colors">
        <Icon className="w-6 h-6 text-amber-400" />
      </div>
      <h3 className="font-bold text-neutral-200 mb-1 group-hover:text-amber-400 transition-colors">
        {shortTitle}
      </h3>
      <p className="text-xs text-neutral-500 line-clamp-2">{description}</p>
    </Link>
  );
}