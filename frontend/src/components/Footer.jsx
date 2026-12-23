import {
  MapPin,
  ArrowUp,
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

function Footer() {
  const quickLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Pricing", "#pricing"],
    ["Contact", "#contact"],
  ];

  return (
    <footer className="relative overflow-hidden bg-[#493629] text-white px-5 md:px-12 pt-16 md:pt-20 pb-8">
      {/* Background Decoration */}
      <div className="absolute -top-32 -right-24 w-80 h-80 bg-[#A17C52]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-72 h-72 bg-[#A17C52]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-block group">
              <h2 className="text-3xl font-semibold tracking-wide group-hover:text-[#E5C58D] transition-colors duration-300">
                Discover
              </h2>

              <p className="text-[#D8C5AE] text-[11px] tracking-[4px] mt-1">
                MASSAGE THERAPIST
              </p>
            </a>

            <div className="w-12 h-[2px] bg-[#C9A77C] mt-6 mb-5" />

            <p className="text-[#E5D9CC] text-sm leading-8 max-w-sm">
              Experience professional massage therapy at your doorstep. Relax,
              refresh and rejuvenate with personalized massage services across
              Mumbai.
            </p>

            <div className="flex items-center gap-2 mt-6 text-[#E5C58D]">
              <Sparkles size={17} />
              <span className="text-sm tracking-wide">
                8 Years of Experience
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-7">Quick Links</h3>

            <div className="w-10 h-[2px] bg-[#C9A77C] -mt-5 mb-6" />

            <div className="flex flex-col gap-4">
              {quickLinks.map(([name, link]) => (
                <a
                  key={name}
                  href={link}
                  className="group flex items-center gap-2 text-[#E5D9CC] text-sm w-fit hover:text-[#E5C58D] transition-all duration-300"
                >
                  <span className="w-0 h-[1px] bg-[#C9A77C] group-hover:w-4 transition-all duration-300" />
                  {name}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-7">Get In Touch</h3>

            <div className="w-10 h-[2px] bg-[#C9A77C] -mt-5 mb-6" />

            <div className="space-y-5">
              <div className="flex items-center gap-4 text-[#E5D9CC]">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center">
                  <MapPin size={19} className="text-[#E5C58D]" />
                </div>
                <span className="text-sm">Mumbai – Home Visit</span>
              </div>

              <a
                href="tel:+919619290482"
                className="flex items-center gap-4 text-[#E5D9CC] hover:text-[#E5C58D] transition-colors duration-300"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center">
                  <Phone size={19} className="text-[#E5C58D]" />
                </div>
                <span className="text-sm">+91 9619290482</span>
              </a>

              <a
                href="mailto:santoshpomendkar457@gmail.com"
                className="flex items-center gap-4 text-[#E5D9CC] hover:text-[#E5C58D] transition-colors duration-300 min-w-0"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center">
                  <Mail size={19} className="text-[#E5C58D]" />
                </div>
                <span className="text-sm break-all">
                  santoshpomendkar457@gmail.com
                </span>
              </a>

              <a
                href="https://wa.me/919619290482?text=Hello%2C%20I%20want%20to%20book%20a%20massage%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mt-2 px-5 py-3 rounded-xl border border-[#C9A77C]/50 text-[#E5C58D] text-sm font-medium hover:bg-[#A17C52] hover:text-white hover:border-[#A17C52] transition-all duration-300"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/15 mt-14 md:mt-16 pt-7">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-5">
            <p className="text-xs sm:text-sm text-[#D8C5AE] text-center leading-6">
              © 2026 Discover Massage Therapist. All Rights Reserved.
            </p>

            <p className="text-xs sm:text-sm text-[#D8C5AE] text-center leading-6">
              Designed & Developed by{" "}
              <span className="font-semibold text-[#E5C58D]">
                Rupesh Aakhade
              </span>
              {" | "}
              <a
                href="tel:+917820967761"
                className="hover:text-white transition-colors"
              >
                +91 7820967761
              </a>
            </p>

            <a
              href="#home"
              className="group flex items-center gap-2 text-sm text-[#E5D9CC] hover:text-[#E5C58D] transition-colors duration-300"
            >
              Back to Top
              <span className="w-8 h-8 rounded-full border border-[#C9A77C]/50 flex items-center justify-center group-hover:bg-[#A17C52] group-hover:-translate-y-1 transition-all duration-300">
                <ArrowUp size={16} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
