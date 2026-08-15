"use client";
import { Wrench } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname } from "next/navigation";

type NavigationContextType = {
  loading: boolean;
  startLoading: () => void;
};

const NavigationContext =
  createContext<NavigationContextType | null>(null);

export function NavigationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const [loading, setLoading] = useState(false);

  const startLoading = () => {
    setLoading(true);
  };

  useEffect(() => {
    if (loading) {
      // Give Next.js a moment to render the new page
      const timer = setTimeout(() => {
        setLoading(false);
      }, 600);

      return () => clearTimeout(timer);
    }
  }, [pathname, loading]);

  return (
    <NavigationContext.Provider
      value={{
        loading,
        startLoading,
      }}
    >
      {children}

      {loading && (
        <NavigationOverlay />
      )}
    </NavigationContext.Provider>
  );
}

export function useNavigationLoader() {
  const context = useContext(NavigationContext);

  if (!context) {
    throw new Error(
      "useNavigationLoader must be used inside NavigationProvider"
    );
  }

  return context;
}

function NavigationOverlay() {
  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-neutral-950">

      <div className="absolute h-[400px] w-[400px] rounded-full bg-amber-400/10 blur-[130px]" />

      <div className="relative flex flex-col items-center">

        <div className="relative h-36 w-36">

          <div className="absolute inset-0 animate-[spin_5s_linear_infinite] rounded-full border border-amber-400/10" />

          <div className="absolute inset-3 animate-[spin_3s_linear_infinite_reverse] rounded-full border border-dashed border-amber-400/30" />

          <div className="absolute inset-7 animate-[spin_2s_linear_infinite] rounded-full border border-amber-400/20" />

          <div className="absolute inset-0 animate-[spin_2.5s_linear_infinite]">
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,.9)]" />
          </div>

          <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-amber-400/20 bg-white/[0.04] items-center justify-center backdrop-blur-xl">

            <Wrench className="h-9 w-9 animate-pulse text-amber-400" />

          </div>

        </div>

        <h2 className="mt-7 text-xl font-black">
          Mr Sahid
          <span className="text-amber-400"> Mechanic</span>
        </h2>

        <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-neutral-500">
          Loading
        </p>

      </div>
    </div>
  );
}