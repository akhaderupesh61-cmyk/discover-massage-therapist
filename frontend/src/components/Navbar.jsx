import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#FAF7F2] shadow-sm px-5 md:px-12 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#594333]">
            Discover
          </h1>

          <p className="text-xs tracking-widest text-[#A17C52]">
            MASSAGE THERAPIST
          </p>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          <a href="#home" className="text-[#594333] hover:text-[#B08A55]">
            Home
          </a>

          <a href="#about" className="text-[#594333] hover:text-[#B08A55]">
            About
          </a>

          <a href="#services" className="text-[#594333] hover:text-[#B08A55]">
            Services
          </a>

          <a href="#pricing" className="text-[#594333] hover:text-[#B08A55]">
            Pricing
          </a>

          <a href="#contact" className="text-[#594333] hover:text-[#B08A55]">
            Contact
          </a>
        </div>

        {/* WhatsApp Button */}
        <a
          href="#contact"
          className="flex items-center gap-2 bg-[#806342] text-white px-3 md:px-4 py-2 rounded-full hover:bg-[#634B32] transition text-xs md:text-sm lg:text-base"
        >
          <MessageCircle size={18} />
          <span>Book Appointment</span>
        </a>

        {/* Mobile & Tablet Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-[#594333] ml-3"
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile & Tablet Dropdown Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-t border-[#E8DED0] px-6 py-4 shadow-md">
          <div className="flex flex-col gap-4">
            <a href="#home" onClick={() => setIsMenuOpen(false)}>
              Home
            </a>

            <a href="#about" onClick={() => setIsMenuOpen(false)}>
              About
            </a>

            <a href="#services" onClick={() => setIsMenuOpen(false)}>
              Services
            </a>

            <a href="#pricing" onClick={() => setIsMenuOpen(false)}>
              Pricing
            </a>

            <a href="#contact" onClick={() => setIsMenuOpen(false)}>
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
