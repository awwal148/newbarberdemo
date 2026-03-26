import Image from "next/image";
import Image1 from "../assets/images/front-view-barbershop-concept.jpg";
import Image2 from "../assets/images/man-with-hairpin-having-hair-cut.jpg";
import Image3 from "../assets/images/barber-img3.jpg";
import Image4 from "../assets/images/pexels-gustavo-fring-7447132.jpg";
import Image5 from "../assets/images/pexels-izzet-cakalli-239176330-12464838.jpg";
import Image6 from "../assets/images/pexels-rdne-7697436.jpg";

export default function Gallery() {
  const images = [Image1, Image2, Image3, Image4, Image5, Image6];

  return (
    <section className="relative py-32 px-6 bg-[#0b0b0b] overflow-hidden">
      {/* Gold ambient glow */}
      <div className="absolute inset-0 opacity-10 bg-gradient-to-b from-[#d4af37]/10 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Label */}
        <span className="block text-center uppercase tracking-[0.35em] text-[#d4af37] text-sm font-semibold">
          Our Craft
        </span>

        {/* Title */}
        <h2 className="text-center mt-4 text-5xl md:text-6xl font-extrabold text-white">
          Luxury Gallery
        </h2>

        {/* Divider */}
        <div className="mx-auto mt-6 h-[2px] w-32 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        {/* Luxury Masonry Grid */}
        <div className="mt-20 columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {images.map((src, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-3xl border border-white/10 
                         shadow-[0_0_25px_rgba(212,175,55,0.15)] 
                         hover:shadow-[0_0_45px_rgba(212,175,55,0.35)]
                         transition-all duration-500 group"
            >
              {/* Image */}
              <div className="relative w-full h-auto">
                <Image
                  src={src}
                  alt={`Gallery Image ${i + 1}`}
                  className="w-full h-auto object-cover 
                             group-hover:scale-110 transition-all duration-700"
                />
              </div>

              {/* Gold overlay */}
              <div className="absolute inset-0 bg-[#d4af37]/20 opacity-0 group-hover:opacity-20 transition-all duration-500" />

              {/* Label */}
              <span
                className="absolute bottom-5 left-1/2 -translate-x-1/2 
                           text-sm tracking-wide text-white/90 
                           opacity-0 group-hover:opacity-100 
                           bg-black/40 px-4 py-1 rounded-full 
                           backdrop-blur-md border border-white/10
                           transition-all duration-500"
              >
                SharpCuts Style #{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
