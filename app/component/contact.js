export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 px-6 bg-[#0c0c0c] text-center overflow-hidden"
    >
      {/* Gold glow background */}
      <div className="absolute inset-0 opacity-10 bg-gradient-to-b from-[#d4af37]/10 to-transparent pointer-events-none" />

      <div className="relative max-w-3xl mx-auto">
        {/* Section Label */}
        <span className="uppercase tracking-[0.3em] text-[#d4af37] text-sm font-semibold">
          Get In Touch
        </span>

        {/* Title */}
        <h2 className="mt-4 text-5xl md:text-6xl font-extrabold text-white">
          Book Your Appointment
        </h2>

        {/* Divider */}
        <div className="mx-auto mt-6 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        {/* Description */}
        <p className="mt-6 text-gray-400 text-lg leading-relaxed max-w-xl mx-auto">
          Call us or get directions to visit the shop.  
          We’re ready to give you the cleanest cut of your life.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex justify-center gap-6 flex-wrap">
          <button className="bg-[#d4af37] hover:bg-[#c19c2f] transition-all text-black px-8 py-4 rounded-full font-semibold tracking-wide shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            Call Now
          </button>

          <button className="border border-white/20 hover:border-[#d4af37] hover:text-[#d4af37] transition-all px-8 py-4 rounded-full font-medium tracking-wide">
            Get Directions
          </button>
        </div>
      </div>
    </section>
  );
}
