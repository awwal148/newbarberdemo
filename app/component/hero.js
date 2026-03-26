import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[96vh] w-full overflow-hidden bg-black">

      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.pexels.com/photos/3992870/pexels-photo-3992870.jpeg"
          alt="Luxury Barber Background"
          fill
          priority
          className="object-cover object-center opacity-70"
        />
      </div>

      {/* Dark cinematic overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />

      {/* Gold spotlight glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[900px] 
                      bg-[#d4af37]/10 rounded-full blur-[180px] opacity-20 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 h-full flex flex-col justify-center text-center">

        {/* Tagline */}
        <span className="uppercase tracking-[0.3em] text-[#d4af37] text-xs md:text-sm font-semibold">
          Premium Barber Experience
        </span>

        {/* Main Heading */}
        <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-[1.05] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)]">
          Fresh Cuts.
          <span className="text-[#d4af37]"> Sharp Style.</span>
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Step into a world of precision fades, razor detailing, and luxury grooming crafted for the modern gentleman.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex justify-center gap-5">
          <a
            href="#booking"
            className="bg-[#d4af37] hover:bg-[#c19c2f] transition-all text-black px-10 py-4 
                       rounded-full font-semibold tracking-wide text-sm md:text-base
                       shadow-[0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_0_40px_rgba(212,175,55,0.55)]"
          >
            Book Appointment
          </a>

          <a
            href="#services"
            className="border border-white/20 hover:border-[#d4af37] hover:text-[#d4af37] 
                       transition-all px-10 py-4 rounded-full font-medium tracking-wide 
                       text-sm md:text-base backdrop-blur-sm"
          >
            View Services
          </a>
        </div>
      </div>
    </section>
  );
}
