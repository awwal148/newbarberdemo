export default function LocationSection() {
  return (
    <section
      id="location"
      className="relative py-40 px-6 bg-[#0b0b0b] overflow-hidden"
    >
      {/* Gold ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37]/5 via-transparent to-transparent opacity-20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Label */}
        <span className="block text-center uppercase tracking-[0.35em] text-[#d4af37] text-xs font-semibold">
          Visit Us
        </span>

        {/* Title */}
        <h2 className="text-center mt-5 text-5xl md:text-7xl font-extrabold text-white leading-tight">
          Location & Hours
        </h2>

        {/* Divider */}
        <div className="mx-auto mt-8 h-[2px] w-32 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        <div className="mt-20 grid lg:grid-cols-2 gap-16">
          {/* LEFT — Info */}
          <div className="space-y-14">
            {/* Address */}
            <div>
              <h3 className="text-3xl font-semibold text-white tracking-wide">
                📍 Our Address
              </h3>
              <p className="text-gray-400 mt-4 text-lg leading-relaxed">
                **Luxury Barber Studio**  
                <br /> 123 Prestige Avenue  
                <br /> London, W1A 1AA  
                <br /> United Kingdom
              </p>
            </div>

            {/* Opening Hours */}
            <div>
              <h3 className="text-3xl font-semibold text-white tracking-wide">
                🕒 Opening Hours
              </h3>

              <ul className="mt-6 space-y-3 text-gray-300 text-base">
                <li className="flex justify-between border-b border-white/5 pb-3">
                  <span>Monday – Friday</span>
                  <span className="text-[#d4af37] font-medium">09:00 – 19:00</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-3">
                  <span>Saturday</span>
                  <span className="text-[#d4af37] font-medium">09:00 – 18:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-[#d4af37] font-medium">Closed</span>
                </li>
              </ul>
            </div>

            {/* Parking Info */}
            <div>
              <h3 className="text-3xl font-semibold text-white tracking-wide">
                🚗 Parking Information
              </h3>
              <p className="text-gray-400 mt-4 text-lg leading-relaxed">
                Complimentary 1‑hour street parking available directly outside.  
                Additional secure parking available at **Prestige Mall Car Park**  
                (3‑minute walk).
              </p>
            </div>
          </div>

          {/* RIGHT — Google Map */}
          <div className="rounded-3xl overflow-hidden border border-[#d4af37]/20 shadow-[0_0_40px_rgba(212,175,55,0.15)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19801.123456789!2d-0.141!3d51.515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xplaceholder!2sLuxury%20Barber%20Studio!5e0!3m2!1sen!2suk!4v0000000000000"
              width="100%"
              height="500"
              loading="lazy"
              className="w-full h-[500px] border-0"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
