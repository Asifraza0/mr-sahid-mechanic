"use client";

import { useEffect, useMemo, useState } from "react";
import { Star, Quote, Send, User, Car } from "lucide-react";

type Review = {
  id: number;
  name: string;
  vehicle: string;
  text: string;
  rating: number;
  emoji: string;
  date: string;
  isUser?: boolean;
};

const staticReviews: Review[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    vehicle: "Truck",
    text: "Excellent electrical service. Mechanic reached very quickly.",
    rating: 5,
    emoji: "🤩",
    date: "Recently",
  },
  {
    id: 2,
    name: "Amit Patel",
    vehicle: "Car",
    text: "Very professional and helpful mechanic.",
    rating: 5,
    emoji: "😍",
    date: "Recently",
  },
  {
    id: 3,
    name: "Mohammed Asif",
    vehicle: "Tempo",
    text: "Battery problem solved quickly. Very good service.",
    rating: 5,
    emoji: "👍",
    date: "Recently",
  },
  {
    id: 4,
    name: "Suresh Yadav",
    vehicle: "Truck",
    text: "Called at night and received very fast roadside assistance.",
    rating: 5,
    emoji: "🔥",
    date: "Recently",
  },
  {
    id: 5,
    name: "Vikas Sharma",
    vehicle: "Car",
    text: "Good behaviour and reasonable service.",
    rating: 5,
    emoji: "😊",
    date: "Recently",
  },
  {
    id: 6,
    name: "Rahul Singh",
    vehicle: "Bus",
    text: "Electrical wiring issue fixed perfectly.",
    rating: 5,
    emoji: "👏",
    date: "Recently",
  },
  {
    id: 7,
    name: "Imran Khan",
    vehicle: "Truck",
    text: "Very experienced mechanic. Highly recommended.",
    rating: 5,
    emoji: "💯",
    date: "Recently",
  },
  {
    id: 8,
    name: "Deepak Verma",
    vehicle: "Car",
    text: "Alternator problem fixed on the spot.",
    rating: 5,
    emoji: "⚡",
    date: "Recently",
  },

  // Add your remaining static reviews here
];

const emojis = [
  "😍",
  "🤩",
  "😊",
  "👍",
  "👏",
  "🔥",
  "💯",
  "⚡",
  "❤️",
  "🚗",
];

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(staticReviews);
  const [name, setName] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("mr-sahid-user-reviews");

    if (saved) {
      try {
        const userReviews: Review[] = JSON.parse(saved);

        setReviews([...userReviews, ...staticReviews]);
      } catch {
        console.log("Invalid saved reviews");
      }
    }
  }, []);

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !text.trim()) return;

    const newReview: Review = {
      id: Date.now(),
      name: name.trim(),
      vehicle: vehicle.trim() || "Customer",
      text: text.trim(),
      rating,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      date: "Just now",
      isUser: true,
    };

    /*
      FIFO LOGIC

      New review goes to the beginning.
      Maximum 50 user reviews are stored locally.
    */

    const existingUserReviews = reviews.filter(
      (review) => review.isUser
    );

    const updatedUserReviews = [
      newReview,
      ...existingUserReviews,
    ].slice(0, 50);

    localStorage.setItem(
      "mr-sahid-user-reviews",
      JSON.stringify(updatedUserReviews)
    );

    setReviews([
      ...updatedUserReviews,
      ...staticReviews,
    ]);

    setName("");
    setVehicle("");
    setText("");
    setRating(5);

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  /*
    Duplicate cards so the CSS marquee can loop continuously.
  */

  const marqueeReviews = useMemo(
    () => [...reviews, ...reviews],
    [reviews]
  );

  return (
    <section className="min-h-screen bg-neutral-950 py-16 overflow-hidden">

      {/* HEADER */}

      <div className="max-w-7xl mx-auto px-4 text-center mb-12">

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-400 text-sm mb-4">
          ⭐ Real Customer Feedback
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-white">
          What Our Customers
          <span className="text-amber-400"> Say</span>
        </h1>

        <p className="text-neutral-400 mt-4 max-w-2xl mx-auto">
          Your feedback helps us improve our roadside vehicle electrical
          service.
        </p>

      </div>


      {/* CONTINUOUS REVIEW SCROLLER */}

      <div className="relative w-full overflow-hidden">

        {/* LEFT FADE */}

        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-neutral-950 to-transparent z-10 pointer-events-none" />

        {/* RIGHT FADE */}

        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-neutral-950 to-transparent z-10 pointer-events-none" />

        <div className="review-marquee flex gap-5 w-max">

          {marqueeReviews.map((review, index) => (

            <div
              key={`${review.id}-${index}`}
              className="
                w-[280px]
                md:w-[320px]
                shrink-0
                rounded-2xl
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-xl
                p-6
                shadow-2xl
                hover:border-amber-400/30
                hover:bg-white/[0.06]
                transition-all
                duration-300
              "
            >

              {/* TOP */}

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-3">

                  <div className="
                    w-11 h-11
                    rounded-full
                    bg-amber-400/10
                    border border-amber-400/20
                    flex items-center justify-center
                    text-xl
                  ">
                    {review.emoji}
                  </div>

                  <div>
                    <h3 className="font-bold text-white text-sm">
                      {review.name}
                    </h3>

                    <div className="flex items-center gap-1 text-xs text-neutral-500">
                      <Car className="w-3 h-3" />
                      {review.vehicle}
                    </div>
                  </div>

                </div>

                <Quote className="w-7 h-7 text-amber-400/20" />

              </div>


              {/* STARS */}

              <div className="flex gap-1 mt-5">

                {Array.from({ length: 5 }).map((_, i) => (

                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? "text-amber-400 fill-amber-400"
                        : "text-neutral-700"
                    }`}
                  />

                ))}

              </div>


              {/* REVIEW */}

              <p className="text-neutral-300 text-sm leading-relaxed mt-4 min-h-[72px]">
                "{review.text}"
              </p>


              {/* FOOTER */}

              <div className="mt-5 pt-4 border-t border-white/5 flex justify-between">

                <span className="text-xs text-neutral-600">
                  {review.date}
                </span>

                {review.isUser && (
                  <span className="text-[10px] text-green-400 uppercase tracking-wider">
                    Customer
                  </span>
                )}

              </div>

            </div>

          ))}

        </div>

      </div>


      {/* REVIEW FORM */}

      <div className="max-w-2xl mx-auto px-4 mt-20">

        <div className="
          rounded-3xl
          border border-white/10
          bg-white/[0.035]
          backdrop-blur-xl
          p-6 md:p-8
          shadow-2xl
        ">

          <div className="text-center mb-8">

            <div className="
              mx-auto
              w-14 h-14
              rounded-2xl
              bg-amber-400/10
              flex items-center justify-center
              mb-4
            ">
              <User className="text-amber-400" />
            </div>

            <h2 className="text-2xl font-black text-white">
              Share Your Experience
            </h2>

            <p className="text-neutral-500 text-sm mt-2">
              Tell other customers about your experience.
            </p>

          </div>


          {submitted && (

            <div className="
              mb-6
              rounded-xl
              border border-green-400/20
              bg-green-400/10
              text-green-400
              px-4 py-3
              text-sm
              text-center
            ">
              🎉 Thank you! Your feedback has been added.
            </div>

          )}


          <form onSubmit={submitReview} className="space-y-5">

            {/* NAME */}

            <div>

              <label className="text-sm text-neutral-400">
                Your Name
              </label>

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="
                  mt-2
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-black/30
                  px-4 py-3
                  text-white
                  outline-none
                  focus:border-amber-400/50
                "
                required
              />

            </div>


            {/* VEHICLE */}

            <div>

              <label className="text-sm text-neutral-400">
                Vehicle
              </label>

              <input
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                placeholder="Example: Car, Truck, Bus"
                className="
                  mt-2
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-black/30
                  px-4 py-3
                  text-white
                  outline-none
                  focus:border-amber-400/50
                "
              />

            </div>


            {/* RATING */}

            <div>

              <label className="text-sm text-neutral-400">
                Rating
              </label>

              <div className="flex gap-2 mt-3">

                {Array.from({ length: 5 }).map((_, i) => (

                  <button
                    type="button"
                    key={i}
                    onClick={() => setRating(i + 1)}
                    className="transition-transform hover:scale-125"
                  >

                    <Star
                      className={`w-7 h-7 ${
                        i < rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-neutral-700"
                      }`}
                    />

                  </button>

                ))}

              </div>

            </div>


            {/* MESSAGE */}

            <div>

              <label className="text-sm text-neutral-400">
                Your Feedback
              </label>

              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write your experience..."
                rows={4}
                maxLength={300}
                className="
                  mt-2
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-black/30
                  px-4 py-3
                  text-white
                  outline-none
                  resize-none
                  focus:border-amber-400/50
                "
                required
              />

            </div>


            {/* SUBMIT */}

            <button
              type="submit"
              className="
                w-full
                flex
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-amber-400
                hover:bg-amber-300
                text-black
                font-bold
                py-3.5
                transition-all
                hover:scale-[1.01]
              "
            >

              <Send className="w-4 h-4" />

              Send Feedback

            </button>

          </form>

        </div>

      </div>

    </section>
  );
}