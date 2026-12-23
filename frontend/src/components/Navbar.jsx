import { useState, useEffect } from "react";
import { Menu, X, MessageCircle, ArrowUpRight, Sparkles } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      className={`sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-xl px-5 md:px-12 transition-all duration-300 ${
        isScrolled
          ? "shadow-[0_8px_30px_rgba(89,67,51,0.10)] py-2.5 border-b border-[#E8DED0]"
          : "shadow-sm py-4 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex flex-col shrink-0"
        >
          <div className="flex items-center gap-2">
            <Sparkles
              size={18}
              className="text-[#A17C52] group-hover:rotate-45 transition-transform duration-500"
            />

            <span className="text-xl md:text-2xl font-serif font-bold text-[#594333] tracking-tight">
              Discover
            </span>
          </div>

          <span className="text-[9px] md:text-[10px] tracking-[3px] text-[#A17C52] font-semibold ml-6">
            MASSAGE THERAPIST
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm font-medium text-[#594333] hover:text-[#A17C52] transition-colors duration-300 group py-2"
            >
              {link.name}

              <span className="absolute left-0 -bottom-0.5 w-0 h-[2px] bg-[#A17C52] rounded-full group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group hidden sm:inline-flex items-center gap-2 bg-[#806342] text-white px-5 py-3 rounded-full text-sm font-semibold shadow-md shadow-[#806342]/15 hover:bg-[#594333] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
          >
            <MessageCircle size={17} />

            <span>Book Appointment</span>

            <ArrowUpRight
              size={15}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full border border-[#E8DED0] text-[#594333] hover:bg-[#EDE2D5] transition-all duration-300"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-[#FAF7F2]/98 backdrop-blur-xl border-t border-[#E8DED0] shadow-xl overflow-hidden transition-all duration-300 ${
          isMenuOpen
            ? "max-h-[430px] opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                style={{
                  transitionDelay: isMenuOpen ? `${index * 45}ms` : "0ms",
                }}
                className={`flex items-center justify-between py-4 border-b border-[#E8DED0] text-[#594333] font-medium hover:text-[#A17C52] hover:pl-2 transition-all duration-300 ${
                  isMenuOpen
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-3 opacity-0"
                }`}
              >
                {link.name}
                <ArrowUpRight size={16} className="text-[#A17C52]" />
              </a>
            ))}
          </div>

          {/* Mobile Book Button */}
          <a
            href="#contact"
            onClick={closeMenu}
            className="sm:hidden flex items-center justify-center gap-2 bg-[#806342] text-white py-4 rounded-full mt-5 font-semibold hover:bg-[#594333] transition-colors"
          >
            <MessageCircle size={18} />
            Book Appointment
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
