"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function UniversalLoader() {
  const pathname = usePathname();

  const [loading, setLoading] = useState(true);
  const [navigationStarted, setNavigationStarted] = useState(false);

  // Initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  // Navigation start
  useEffect(() => {
    const handleNavigationStart = () => {
      setNavigationStarted(true);
      setLoading(true);
    };

    window.addEventListener(
      "mr-sahid-navigation-start",
      handleNavigationStart
    );

    return () => {
      window.removeEventListener(
        "mr-sahid-navigation-start",
        handleNavigationStart
      );
    };
  }, []);

  // Detect route change
  useEffect(() => {
    if (navigationStarted) {
      const timer = setTimeout(() => {
        setLoading(false);
        setNavigationStarted(false);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [pathname, navigationStarted]);

  return (
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center bg-neutral-950 transition-opacity duration-500 ${
        loading
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="relative flex items-center justify-center">

        <div className="absolute h-40 w-40 rounded-full bg-amber-400/20 blur-3xl animate-pulse" />

        <div className="relative h-24 w-24 rounded-full border border-amber-400/20">

          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-amber-400 border-r-amber-400 animate-spin" />

          <div className="absolute inset-4 rounded-full border border-neutral-700">

            <div className="absolute inset-0 rounded-full border-2 border-transparent border-b-amber-400 animate-spin [animation-duration:1.5s]" />

          </div>

          <div className="absolute inset-0 flex items-center justify-center">

            <div className="h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.9)] animate-pulse" />

          </div>

        </div>

        <div className="absolute top-32 whitespace-nowrap text-center">

          <p className="text-xs font-bold tracking-[0.3em] text-amber-400 uppercase">
            Mr Sahid Mechanic
          </p>

          <p className="mt-1 text-[10px] text-neutral-500 tracking-widest uppercase">
            Loading...
          </p>

        </div>

      </div>
    </div>
  );
}