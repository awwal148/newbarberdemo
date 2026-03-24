import Image from "next/image";
import Image1 from '../assets/images/front-view-barbershop-concept.jpg'
import Image2 from '../assets/images/man-with-hairpin-having-hair-cut.jpg'
import Image3 from '../assets/images/barber-img3.jpg'
import Image4 from '../assets/images/pexels-gustavo-fring-7447132.jpg'
import Image5 from '../assets/images/pexels-izzet-cakalli-239176330-12464838.jpg'
import Image6 from '../assets/images/pexels-rdne-7697436.jpg'

export default function Gallery() {
  const images = [
    Image1, Image2, Image3, Image4, Image5, Image6
  ];

  return (
    <section className="relative py-24 px-6 bg-[#0c0c0c] overflow-hidden">
      {/* Gold glow */}
      <div className="absolute inset-0 opacity-10 bg-gradient-to-b from-[#d4af37]/10 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Label */}
        <span className="block text-center uppercase tracking-[0.35em] text-[#d4af37] text-sm font-semibold">
          Our Work
        </span>

        {/* Title */}
        <h2 className="text-center mt-4 text-5xl md:text-6xl font-extrabold text-white">
          Gallery
        </h2>

        {/* Divider */}
        <div className="mx-auto mt-6 h-[2px] w-28 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        {/* Grid */}
        <div className="mt-20 grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {images.map((src, i) => (
            <div
              key={i}
              className="group relative h-72 rounded-2xl overflow-hidden border border-white/10 
                         hover:border-[#d4af37] transition-all duration-300 
                         hover:shadow-[0_0_35px_rgba(212,175,55,0.25)]"
            >
              {/* Image */}
              <Image
                src={src}
                alt={`SharpCuts Style ${i + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition-all duration-500"
              />

              {/* Gold overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-[#d4af37] transition-all duration-300" />

              {/* Label */}
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm tracking-wide 
                               text-gray-200 opacity-0 group-hover:opacity-100 transition-all duration-300">
                SharpCuts Style #{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
