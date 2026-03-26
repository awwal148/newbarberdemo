import { FaCut } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-3 font-extrabold text-2xl tracking-wide">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
            <FaCut className="text-xl" />
          </div>
          <span className="text-white">LLBross</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-10 text-sm font-medium">
          <a
            href="#services"
            className="text-gray-300 hover:text-[#d4af37] transition-all tracking-wide"
          >
            Services
          </a>
          <a
            href="#about"
            className="text-gray-300 hover:text-[#d4af37] transition-all tracking-wide"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-gray-300 hover:text-[#d4af37] transition-all tracking-wide"
          >
            Contact
          </a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="bg-[#d4af37] hover:bg-[#c19c2f] transition-all text-black px-6 py-3 rounded-full text-sm font-semibold shadow-[0_0_20px_rgba(212,175,55,0.3)] tracking-wide"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Call Button */}
        <a
          href="tel:+441234567890"
          className="md:hidden bg-[#d4af37] text-black px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-[0_0_20px_rgba(212,175,55,0.45)] hover:bg-[#c19c2f] transition-all"
        >
          Call Now
        </a>
      </div>
    </nav>
  );
}
