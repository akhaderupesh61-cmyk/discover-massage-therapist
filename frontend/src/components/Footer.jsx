import { MapPin, ArrowUp, Phone, Mail, MessageCircle } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#594333] text-white px-5 md:px-12 pt-12 md:pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9 md:gap-12">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold">Discover</h2>

            <p className="text-[#D8C5AE] text-xs tracking-[3px] md:tracking-[4px] mt-1">
              MASSAGE THERAPIST
            </p>

            <p className="text-[#E5D9CC] mt-5 leading-7 max-w-sm">
              Experience professional massage therapy at your doorstep. Relax,
              refresh and rejuvenate with personalized massage services across
              Mumbai.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-5">Quick Links</h3>

            <div className="flex flex-col gap-4 text-[#E5D9CC]">
              {[
                ["Home", "#home"],
                ["About", "#about"],
                ["Services", "#services"],
                ["Pricing", "#pricing"],
                ["Contact", "#contact"],
              ].map(([name, link]) => (
                <a
                  key={name}
                  href={link}
                  className="hover:text-[#C9A77C] hover:translate-x-1 transition-all duration-300 w-fit"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold mb-5">Contact Information</h3>

            <div className="space-y-5 text-[#E5D9CC]">
              {/* Location */}
              <div className="flex items-center gap-3">
                <MapPin size={20} className="shrink-0 text-[#C9A77C]" />
                <span>Mumbai – Home Visit</span>
              </div>

              {/* Mobile Number */}
              <a
                href="tel:+919619290482"
                className="flex items-center gap-3 hover:text-[#C9A77C] transition-colors duration-300"
              >
                <Phone size={20} className="shrink-0 text-[#C9A77C]" />
                <span>+91 9619290482</span>
              </a>

              {/* Email */}
              <a
                href="mailto:santoshpomendkar457@gmail.com"
                className="flex items-start gap-3 hover:text-[#C9A77C] transition-colors duration-300 break-all"
              >
                <Mail size={20} className="shrink-0 text-[#C9A77C]" />
                <span>santoshpomendkar457@gmail.com</span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919619290482"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[#C9A77C] transition-colors duration-300"
              >
                <MessageCircle size={20} className="shrink-0 text-[#C9A77C]" />
                <span>Chat on WhatsApp</span>
              </a>

              <p className="text-[#D8C5AE] pt-1">8 Years of Experience</p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-[#806B57] mt-10 md:mt-14 pt-7 flex flex-col sm:flex-row justify-between items-center gap-5">
          <p className="text-sm text-[#D8C5AE] text-center leading-6">
            © 2026 Discover Massage Therapist. All Rights Reserved.
          </p>

          <p className="text-sm text-[#D8C5AE] text-center leading-6">
            Designed & Developed by{" "}
            <span className="font-semibold text-[#E5C58D]">Rupesh Aakhade</span>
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
            className="flex items-center gap-2 text-sm text-[#E5D9CC] hover:text-[#C9A77C] hover:-translate-y-1 transition-all duration-300"
          >
            Back to Top <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
