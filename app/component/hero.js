export default function Hero() {
  return (
    <section className="relative py-40 px-6 text-center overflow-hidden bg-[#0b0b0b]">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37]/10 via-transparent to-transparent opacity-30 pointer-events-none" />

      {/* Subtle spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-[120px] opacity-20" />

      <div className="relative max-w-4xl mx-auto">
        {/* Tagline */}
        <span className="uppercase tracking-[0.25em] text-[#d4af37] text-sm font-semibold">
          Premium Barber Experience
        </span>

        {/* Main Heading */}
        <h1 className="mt-6 text-6xl md:text-8xl font-extrabold leading-[1.1] text-white">
          Fresh Cuts. <span className="text-[#d4af37]">Sharp Style.</span>
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Modern fades, clean trims, and precision detailing — crafted by barbers
          who take pride in every cut. Look sharp. Feel sharper.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex justify-center gap-4">
          <button className="bg-[#d4af37] hover:bg-[#c19c2f] transition-all text-black px-8 py-4 rounded-full font-semibold tracking-wide shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            Book Appointment
          </button>

          <button className="border border-white/20 hover:border-[#d4af37] hover:text-[#d4af37] transition-all px-8 py-4 rounded-full font-medium tracking-wide">
            View Services
          </button>
        </div>
      </div>
    </section>
  );
}
