import { FaCut, FaUserTie } from "react-icons/fa";
import { TbRazor } from "react-icons/tb";

const services = [
  { icon: <FaCut />, title: "Haircut" },
  { icon: <TbRazor />, title: "Shaving" },
  { icon: <FaUserTie />, title: "Styling" },
];

export default function Services() {
  return (
    <section id="services" className="relative py-32 px-6 bg-[#0c0c0c] overflow-hidden">

      {/* Gold glow background */}
      <div className="absolute inset-0 opacity-10 bg-gradient-to-b from-[#d4af37]/10 to-transparent pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        {/* Section Label */}
        <span className="block text-center uppercase tracking-[0.3em] text-[#d4af37] text-sm font-semibold">
          What We Offer
        </span>

        {/* Title */}
        <h2 className="text-center mt-4 text-5xl md:text-6xl font-extrabold text-white">
          Our Services
        </h2>

        {/* Divider */}
        <div className="mx-auto mt-6 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        {/* Services Grid */}
        <div className="mt-16 grid md:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-[#111111] border border-white/10 p-10 rounded-2xl text-center transition-all hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.15)]"
            >
              {/* Icon Container */}
              <div className="mx-auto mb-6 w-20 h-20 flex items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37] text-4xl group-hover:bg-[#d4af37]/20 transition-all">
                {s.icon}
              </div>

              {/* Title */}
              <h3 className="font-semibold text-xl text-white tracking-wide">
                {s.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                Premium {s.title.toLowerCase()} service crafted with precision and care.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
