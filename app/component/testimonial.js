import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Jordan Blake",
    role: "Regular Client",
    text: "SharpCuts is the only place I trust with my fade. The attention to detail is crazy—every visit feels like a reset.",
    rating: 5,
    image:
      "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    name: "Marcus Hill",
    role: "Entrepreneur",
    text: "I book every two weeks. Clean cuts, no waiting around, and the vibe in the shop is unmatched. Professional from start to finish.",
    rating: 5,
    image:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    name: "Ethan Cole",
    role: "First-time Visitor",
    text: "Came in on a recommendation and left with the best haircut I’ve had in years. They actually listened to what I wanted.",
    rating: 4,
    image:
      "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full bg-zinc-950 border-t border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Client Stories
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Trusted fades.  
              <span className="block text-zinc-400">
                Real people, real results.
              </span>
            </h2>
          </div>

          <div className="max-w-md text-sm text-zinc-400">
            <p>
              Every cut that leaves the chair is a reflection of our standard.
              Here’s what our clients say after sitting in it.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <article
              key={index}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.65)] transition hover:-translate-y-1 hover:border-emerald-500/70 hover:bg-zinc-900/70"
            >
              <FaQuoteLeft className="mb-4 text-emerald-500/80 text-xl" />

              <p className="text-sm leading-relaxed text-zinc-200">
                {item.text}
              </p>

              <div className="mt-6 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 overflow-hidden rounded-full border border-zinc-700">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-zinc-400">{item.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      className={`h-4 w-4 ${
                        i < item.rating
                          ? "text-emerald-400"
                          : "text-zinc-600"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 via-transparent opacity-0 transition group-hover:opacity-100" />
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-6 text-sm text-zinc-400 sm:flex-row">
          <p>
            Over{" "}
            <span className="font-semibold text-emerald-400">
              500+ appointments
            </span>{" "}
            booked with SharpCuts in the last 6 months.
          </p>
          <button className="inline-flex items-center gap-2 rounded-full border border-emerald-500/70 bg-emerald-500/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-emerald-300 transition hover:bg-emerald-500/20">
            Join the client list
          </button>
        </div>
      </div>
    </section>
  );
}
