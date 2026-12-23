import {
  MessageCircle,
  ArrowRight,
  Award,
  MapPin,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] bg-[#F5F0E8] flex items-center px-5 md:px-12 py-16 md:py-24 overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#E7D8C6]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#D9C2A8]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <div className="relative z-10">
          {/* Small Label */}
          <div className="inline-flex items-center gap-2 bg-[#EDE2D5] px-4 py-2 rounded-full mb-7 animate-[fadeIn_0.8s_ease-out]">
            <Sparkles size={15} className="text-[#A17C52]" />

            <span className="text-[#806342] uppercase tracking-[2px] text-[10px] md:text-xs font-bold">
              Relax • Refresh • Rejuvenate
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-serif font-bold text-[#594333] leading-[1.12] tracking-tight">
            Discover Your
            <span className="block text-[#A17C52] italic mt-2">
              Perfect Relaxation
            </span>
            <span className="block text-[#594333] mt-2">Experience.</span>
          </h1>

          {/* Description */}
          <p className="text-[#75685C] text-base md:text-lg mt-7 leading-8 max-w-xl">
            Experience professional massage therapy at your doorstep. Relax and
            refresh with personalized massage services across Mumbai.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-7 md:gap-10 mt-9">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#E9DCCB] flex items-center justify-center">
                <Award className="text-[#A17C52]" size={23} />
              </div>

              <div>
                <h3 className="font-bold text-lg text-[#594333]">8 Years</h3>
                <p className="text-xs text-gray-500">Experience</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#E9DCCB] flex items-center justify-center">
                <MapPin className="text-[#A17C52]" size={23} />
              </div>

              <div>
                <h3 className="font-bold text-lg text-[#594333]">Mumbai</h3>
                <p className="text-xs text-gray-500">Home Visits</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-3 bg-[#806342] text-white px-8 py-4 rounded-full shadow-lg shadow-[#806342]/20 hover:bg-[#594333] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <span className="font-semibold text-sm">Explore Services</span>

              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-3 border border-[#A17C52] text-[#594333] px-8 py-4 rounded-full hover:bg-[#E8DED0] hover:-translate-y-1 transition-all duration-300"
            >
              <MessageCircle size={18} />

              <span className="font-semibold text-sm">Contact Us</span>
            </a>
          </div>

          {/* Small Trust Message */}
          <div className="flex items-center gap-2 mt-8 text-xs text-[#806342]">
            <CheckCircle2 size={16} />
            <span>Personalized care • Convenient home visits</span>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative mt-5 lg:mt-0">
          {/* Decorative Circle */}
          <div className="absolute -top-7 -right-7 w-32 h-32 border border-[#A17C52]/30 rounded-full hidden md:block" />

          {/* Main Image */}
          <div className="relative rounded-[30px] overflow-hidden shadow-[0_25px_60px_rgba(89,67,51,0.20)] group">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900"
              alt="Luxury spa relaxation"
              fetchPriority="high"
              className="w-full h-[330px] sm:h-[420px] lg:h-[540px] object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#302319]/40 via-transparent to-transparent" />

            {/* Image Caption */}
            <div className="absolute bottom-7 left-7 text-white">
              <p className="text-xs uppercase tracking-[3px] text-white/80">
                Discover Wellness
              </p>

              <h3 className="text-2xl md:text-3xl font-serif font-bold mt-2">
                Relax. Restore. Renew.
              </h3>
            </div>
          </div>

          {/* Experience Floating Card */}
          <div className="absolute -bottom-7 left-4 md:-left-8 bg-white/95 backdrop-blur-md p-5 md:p-6 rounded-2xl shadow-xl border border-white flex items-center gap-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 rounded-xl bg-[#F1E6D9] flex items-center justify-center">
              <Award size={29} className="text-[#A17C52]" />
            </div>

            <div>
              <p className="text-[#A17C52] font-bold text-3xl leading-none">
                8+
              </p>

              <p className="text-sm text-[#594333] font-semibold mt-2">
                Years of Experience
              </p>
            </div>
          </div>

          {/* Small Decorative Element */}
          <div className="absolute -top-5 left-8 w-12 h-12 rounded-full bg-[#A17C52]/15 blur-sm hidden md:block" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
