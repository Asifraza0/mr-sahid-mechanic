"use client";

import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import {
  Battery,
  Car,
  CheckCircle2,
  Download,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Share2,
  Settings,
  Sparkles,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";

const PHONE = "+916201410213";
const DISPLAY_PHONE = "+91 62014 10213";

export default function Mechanic3DCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);

  // --------------------------------
  // Generate Image
  // --------------------------------

  const generateCardImage = async () => {
    if (!cardRef.current) {
      throw new Error("Card not found");
    }

    const canvas = await html2canvas(cardRef.current, {
      scale: 3,
      useCORS: true,
      backgroundColor: "#09090b",
      logging: false,
    });

    return canvas;
  };

  // --------------------------------
  // Download PNG
  // --------------------------------

  const downloadCard = async () => {
    try {
      setDownloading(true);

      const canvas = await generateCardImage();

      const image = canvas.toDataURL("image/png", 1.0);

      const link = document.createElement("a");

      link.download = "Mr-Sahid-Mechanic-Card.png";
      link.href = image;

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setDownloading(false);
    }
  };

  // --------------------------------
  // Share Image
  // --------------------------------

  const shareCard = async () => {
    try {
      setSharing(true);

      const canvas = await generateCardImage();

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, "image/png", 1);
      });

      if (!blob) {
        throw new Error("Unable to create image");
      }

      const file = new File(
        [blob],
        "Mr-Sahid-Mechanic-Card.png",
        {
          type: "image/png",
        }
      );

      // Mobile browsers supporting image sharing
      if (
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({
          files: [file],
        })
      ) {
        await navigator.share({
          title: "Mr Sahid Mechanic",
          text: "Mr Sahid Mechanic - Vehicle Electrical & Roadside Assistance",
          files: [file],
        });

        return;
      }

      // Fallback
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "Mr-Sahid-Mechanic-Card.png";

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      alert(
        "Image sharing is not supported in this browser. The card has been downloaded instead."
      );
    } catch (error) {
      console.error("Share failed:", error);
    } finally {
      setSharing(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-neutral-950 px-4 py-10 text-white sm:py-16">

      {/* Background */}

      <div className="pointer-events-none absolute left-1/2 top-20 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-amber-400/10 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-orange-500/5 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-md">

        {/* Heading */}

        <div className="mb-8 text-center">

          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />
            Digital Business Card
          </div>

          <h1 className="mt-5 text-3xl font-black sm:text-4xl">
            Mr Sahid
            <span className="text-amber-400"> Mechanic</span>
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Share or download this business card
          </p>

        </div>

        {/* =========================================
            IMAGE CARD
            Everything inside this div becomes image
        ========================================= */}

        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111113] shadow-[0_30px_100px_rgba(0,0,0,0.65)]"
        >

          {/* Top Glow */}

          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-400/10 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-orange-500/5 blur-[90px]" />

          {/* Top Border */}

          <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

          <div className="relative p-7 sm:p-8">

            {/* Brand Header */}

            <div className="flex items-start justify-between gap-4">

              <div className="flex items-center gap-4">

                {/* Logo */}

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10">
                  <Wrench className="h-8 w-8 text-amber-400" />
                </div>

                <div>

                  <p className="text-xl font-black tracking-tight">
                    Mr Sahid
                  </p>

                  <p className="mt-0.5 text-sm font-bold text-amber-400">
                    Mechanic
                  </p>

                </div>

              </div>

              {/* Status */}

              <div className="flex items-center gap-1.5 rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1.5">

                <span className="h-2 w-2 rounded-full bg-green-400" />

                <span className="text-[9px] font-bold tracking-wider text-green-400">
                  AVAILABLE
                </span>

              </div>

            </div>

            {/* Main Title */}

            <div className="mt-8">

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500">
                Professional Service
              </p>

              <h2 className="mt-2 text-[27px] font-black leading-tight">
                Vehicle Electrical
                <br />
                <span className="text-amber-400">
                  & Roadside Assistance
                </span>
              </h2>

            </div>

            {/* Phone */}

            <div className="mt-7 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10">
                  <Phone className="h-5 w-5 text-amber-400" />
                </div>

                <div>

                  <p className="text-[10px] uppercase tracking-wider text-neutral-500">
                    Call / WhatsApp
                  </p>

                  <p className="mt-1 text-lg font-black tracking-wide text-white">
                    {DISPLAY_PHONE}
                  </p>

                </div>

              </div>

            </div>

            {/* Service Area */}

            <div className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10">
                  <MapPin className="h-5 w-5 text-amber-400" />
                </div>

                <div>

                  <p className="text-[10px] uppercase tracking-wider text-neutral-500">
                    Service Area
                  </p>

                  <p className="mt-1 text-sm font-bold text-white">
                    Daman • Vapi • Silvassa
                  </p>

                </div>

              </div>

            </div>

            {/* Services */}

            <div className="mt-6">

              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                Our Services
              </p>

              <div className="grid grid-cols-2 gap-2">

                <ImageService
                  icon={<Battery />}
                  label="Battery Service"
                />

                <ImageService
                  icon={<Zap />}
                  label="Electrical Repair"
                />

                <ImageService
                  icon={<Car />}
                  label="Car Electrical"
                />

                <ImageService
                  icon={<Truck />}
                  label="Truck Service"
                />

                <ImageService
                  icon={<Settings />}
                  label="Wiring & Alternator"
                />

                <ImageService
                  icon={<Wrench />}
                  label="Roadside Assistance"
                />

              </div>

            </div>

            {/* Bottom Branding */}

            <div className="mt-7 border-t border-white/[0.07] pt-5 text-center">

              <p className="text-xs font-bold text-neutral-300">
                Reliable • Fast • Professional
              </p>

              <p className="mt-1 text-[10px] text-neutral-600">
                Vehicle Electrical & Roadside Assistance
              </p>

            </div>

          </div>
        </div>

        {/* =========================================
            WEBSITE ACTIONS
            These DO NOT appear in downloaded image
        ========================================= */}

        <div className="mt-5 grid grid-cols-2 gap-3">

          <a
            href={`tel:${PHONE}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3.5 text-sm font-black text-black transition hover:bg-amber-300"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>

          <a
            href={`https://wa.me/${PHONE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm font-bold text-white transition hover:border-amber-400/30"
          >
            <MessageCircle className="h-4 w-4 text-amber-400" />
            WhatsApp
          </a>

        </div>

        <a
          href="https://www.google.com/maps/search/Daman,+Daman+and+Diu"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm font-bold text-neutral-300 transition hover:border-amber-400/30 hover:text-white"
        >
          <Navigation className="h-4 w-4 text-amber-400" />
          Open Google Maps
        </a>

        {/* Download */}

        <button
          onClick={downloadCard}
          disabled={downloading}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3.5 text-sm font-bold text-amber-400 transition hover:bg-amber-400/10 disabled:cursor-not-allowed disabled:opacity-50"
        >

          {downloading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
              Creating Image...
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              Download Card as Image
            </>
          )}

        </button>

        {/* Share */}

        <button
          onClick={shareCard}
          disabled={sharing}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-sm font-black text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
        >

          {sharing ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
              Preparing Image...
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4" />
              Share Card as Image
            </>
          )}

        </button>

        <p className="mt-5 text-center text-[11px] leading-relaxed text-neutral-600">
          Download or share the card image with your customers,
          friends and contacts.
        </p>

      </div>
    </main>
  );
}


/* =========================================
   Image Card Service Item
========================================= */

function ImageService({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-black/20 px-3 py-3">

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-400">
        <span className="[&>svg]:h-4 [&>svg]:w-4">
          {icon}
        </span>
      </div>

      <span className="text-[11px] font-semibold leading-tight text-neutral-300">
        {label}
      </span>

    </div>
  );
}