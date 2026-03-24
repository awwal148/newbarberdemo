export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 px-6 bg-[#0c0c0c] overflow-hidden"
    >
      {/* Gold gradient glow */}
      <div className="absolute inset-0 opacity-20 bg-gradient-to-b from-[#d4af37]/10 to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Section Label */}
        <span className="uppercase tracking-[0.3em] text-[#d4af37] text-sm font-semibold">
          Our Story
        </span>

        {/* Title */}
        <h2 className="mt-4 text-5xl md:text-6xl font-extrabold text-white leading-tight">
          Precision. Style. Confidence.
        </h2>

        {/* Divider */}
        <div className="mx-auto mt-6 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        {/* Description */}
        <p className="mt-8 text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
          At SharpCuts, we believe a haircut is more than a service — it’s a
          statement. Our barbers blend craftsmanship with creativity, delivering
          clean, precise cuts in a relaxed, modern environment. Every detail
          matters, and every client leaves looking sharp and feeling confident.
        </p>

        {/* Signature */}
        <div className="mt-10 text-[#d4af37] font-medium tracking-wide">
          — The SharpCuts Team
        </div>
      </div>
    </section>
  );
}
