"use client";

import { useEffect, useState } from "react";
import { Star, Quote, Send, User, Car } from "lucide-react";

type Review = {
  id: string;
  name: string;
  vehicle: string;
  rating: number;
  text: string;
  date: string;
};

const defaultReviews: Review[] = [
  {
    id: "1",
    name: "Raj Kumar",
    vehicle: "Truck",
    rating: 5,
    text: "Excellent service. Mechanic reached quickly and fixed the electrical problem.",
    date: "Customer Review",
  },
  {
    id: "2",
    name: "Amit Patel",
    vehicle: "Car",
    rating: 5,
    text: "Very helpful and professional service. Highly recommended.",
    date: "Customer Review",
  },
];

const STORAGE_KEY = "mr-sahid-mechanic-reviews";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(defaultReviews);

  const [name, setName] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  const [submitted, setSubmitted] = useState(false);

  // Load saved reviews
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed: Review[] = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setReviews(parsed);
        }
      }
    } catch (error) {
      console.error("Failed to load reviews:", error);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!vehicle.trim()) {
      alert("Please enter your vehicle.");
      return;
    }

    if (!text.trim()) {
      alert("Please write your feedback.");
      return;
    }

    if (text.trim().length < 10) {
      alert("Please write at least 10 characters.");
      return;
    }

    const newReview: Review = {
      id: crypto.randomUUID(),
      name: name.trim(),
      vehicle: vehicle.trim(),
      rating,
      text: text.trim(),
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    // Newest review first
    let updatedReviews = [newReview, ...reviews];

    // Keep only latest 100 reviews
    if (updatedReviews.length > 100) {
      updatedReviews = updatedReviews.slice(0, 100);
    }

    setReviews(updatedReviews);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedReviews)
    );

    // Reset form
    setName("");
    setVehicle("");
    setRating(5);
    setText("");

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="py-16 md:py-20">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= TITLE ================= */}

        <div className="flex items-center gap-3 mb-10">

          <div className="h-px flex-1 bg-neutral-800" />

          <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider whitespace-nowrap">
            Customer Reviews
          </h2>

          <div className="h-px flex-1 bg-neutral-800" />

        </div>

        {/* ================= FEEDBACK FORM ================= */}

        <div className="mb-12">

          <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 p-6 md:p-8">

            {/* Glow */}

            <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl" />

            <div className="relative">

              <div className="mb-6">

                <h3 className="text-xl font-bold text-white">
                  Share Your Experience
                </h3>

                <p className="mt-1 text-sm text-neutral-500">
                  Tell other customers about your experience with Mr Sahid
                  Mechanic.
                </p>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* Name + Vehicle */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  {/* Name */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-neutral-300">
                      Your Name
                    </label>

                    <div className="relative">

                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />

                      <input
                        type="text"
                        value={name}
                        onChange={(e) =>
                          setName(e.target.value)
                        }
                        placeholder="Enter your name"
                        maxLength={50}
                        className="w-full rounded-xl border border-neutral-800 bg-neutral-950 py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-amber-400"
                      />

                    </div>

                  </div>

                  {/* Vehicle */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-neutral-300">
                      Vehicle
                    </label>

                    <div className="relative">

                      <Car className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />

                      <input
                        type="text"
                        value={vehicle}
                        onChange={(e) =>
                          setVehicle(e.target.value)
                        }
                        placeholder="e.g. Tata Truck"
                        maxLength={40}
                        className="w-full rounded-xl border border-neutral-800 bg-neutral-950 py-3 pl-10 pr-4 text-sm text-white outline-none transition focus:border-amber-400"
                      />

                    </div>

                  </div>

                </div>

                {/* Rating */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-neutral-300">
                    Your Rating
                  </label>

                  <div className="flex gap-2">

                    {[1, 2, 3, 4, 5].map((value) => (

                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        className="transition-transform hover:scale-110"
                        aria-label={`${value} star`}
                      >

                        <Star
                          className={`h-7 w-7 ${
                            value <= rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-neutral-700"
                          }`}
                        />

                      </button>

                    ))}

                  </div>

                </div>

                {/* Feedback */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-neutral-300">
                    Your Feedback
                  </label>

                  <textarea
                    value={text}
                    onChange={(e) =>
                      setText(e.target.value)
                    }
                    placeholder="Tell us about your experience..."
                    rows={5}
                    maxLength={500}
                    className="w-full resize-none rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-400"
                  />

                  <div className="mt-1 text-right text-xs text-neutral-600">
                    {text.length}/500
                  </div>

                </div>

                {/* Success */}

                {submitted && (

                  <div className="rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
                    ✓ Thank you! Your feedback has been added.
                  </div>

                )}

                {/* Submit */}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-300 active:scale-95"
                >

                  <Send className="h-4 w-4" />

                  Send Feedback

                </button>

              </form>

            </div>

          </div>

        </div>

        {/* ================= REVIEWS ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {reviews.map((review) => (

            <div
              key={review.id}
              className="relative rounded-xl border border-neutral-800 bg-neutral-900 p-6 transition hover:border-neutral-700"
            >

              <Quote className="absolute right-4 top-4 h-8 w-8 text-amber-400/20" />

              {/* Stars */}

              <div className="mb-3 flex items-center gap-1">

                {Array.from({
                  length: review.rating,
                }).map((_, i) => (

                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />

                ))}

              </div>

              {/* Text */}

              <p className="mb-4 text-sm leading-relaxed text-neutral-300">
                {review.text}
              </p>

              {/* User */}

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm font-bold text-white">
                    {review.name}
                  </p>

                  <p className="text-xs text-neutral-500">
                    {review.vehicle}
                  </p>

                </div>

                <span className="text-xs text-neutral-600">
                  {review.date}
                </span>

              </div>

            </div>

          ))}

        </div>

        {/* Review count */}

        <div className="mt-6 text-center">

          <p className="text-xs text-neutral-600">
            Showing {reviews.length} customer review
            {reviews.length !== 1 ? "s" : ""}
          </p>

        </div>

      </div>

    </section>
  );
}