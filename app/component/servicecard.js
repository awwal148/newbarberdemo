import { FaCut, FaUserTie } from "react-icons/fa";
import { TbRazor } from "react-icons/tb";

const services = [
  {
    icon: <FaCut />,
    title: "Signature Skin Fade",
    price: "£25",
    description:
      "A precision-engineered fade tailored to your head shape, hair texture, and style. Finished with razor detailing and enhancements on request.",
    duration: "45 min",
  },
  {
    icon: <TbRazor />,
    title: "Hot Towel Shave",
    price: "£20",
    description:
      "Traditional wet shave with pre-shave oils, hot towel treatment, and a cold towel finish for maximum smoothness and comfort.",
    duration: "30 min",
  },
  {
    icon: <FaUserTie />,
    title: "Beard Sculpting",
    price: "£15",
    description:
      "Full beard shaping with clippers and razor line‑up. Includes beard oil treatment and tailored grooming advice.",
    duration: "20 min",
  },
  {
    icon: <FaCut />,
    title: "Kids Cut (Under 14)",
    price: "£18",
    description:
      "Clean, stylish cuts for younger clients. Gentle approach, sharp results, and a comfortable experience.",
    duration: "30 min",
  },
  {
    icon: <TbRazor />,
    title: "Razor Line‑Up",
    price: "£10",
    description:
      "Crisp razor-sharp edges for hairline, beard, and neck. Perfect between full appointments.",
    duration: "15 min",
  },
  {
    icon: <FaUserTie />,
    title: "Wash & Style",
    price: "£12",
    description:
      "Deep cleanse, scalp massage, and premium styling finish using professional products.",
    duration: "15 min",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-32 px-6 bg-[#0c0c0c] overflow-hidden"
    >
      {/* Gold glow background */}
      <div className="absolute inset-0 opacity-10 bg-gradient-to-b from-[#d4af37]/10 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Label */}
        <span className="block text-center uppercase tracking-[0.3em] text-[#d4af37] text-sm font-semibold">
          What We Offer
        </span>

        {/* Title */}
        <h2 className="text-center mt-4 text-5xl md:text-6xl font-extrabold text-white">
          Premium Barber Services
        </h2>

        {/* Divider */}
        <div className="mx-auto mt-6 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        {/* Services Grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-[#111111] border border-white/10 p-10 rounded-2xl transition-all hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.15)]"
            >
              {/* Icon */}
              <div className="mx-auto mb-6 w-20 h-20 flex items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37] text-4xl group-hover:bg-[#d4af37]/20 transition-all">
                {s.icon}
              </div>

              {/* Title + Price */}
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-xl text-white tracking-wide">
                  {s.title}
                </h3>
                <span className="text-[#d4af37] font-bold text-lg">
                  {s.price}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                {s.description}
              </p>

              {/* Duration */}
              <p className="mt-4 text-xs text-gray-500 uppercase tracking-wide">
                Duration: {s.duration}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
