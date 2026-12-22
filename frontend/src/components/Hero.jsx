import { MessageCircle, ArrowRight, Award, MapPin } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] bg-[#F5F0E8] flex items-center px-5 md:px-12 py-12 md:py-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* Left Content */}
        <div>
          <p className="text-[#A17C52] uppercase tracking-[3px] md:tracking-[4px] text-xs md:text-sm font-semibold mb-5">
            Relax • Refresh • Rejuvenate
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-[#594333] leading-tight">
            Discover Your
            <span className="block text-[#A17C52]">Perfect Relaxation</span>
          </h1>

          <p className="text-[#75685C] text-base md:text-lg mt-5 md:mt-6 leading-relaxed">
            Experience professional massage therapy at your doorstep. Relax and
            refresh with personalized massage services across Mumbai.
          </p>

          {/* Experience & Location */}
          <div className="flex flex-wrap gap-5 md:gap-6 mt-7 md:mt-8">
            <div className="flex items-center gap-3">
              <Award className="text-[#A17C52] shrink-0" size={26} />
              <div>
                <h3 className="font-bold text-[#594333]">8 Years</h3>
                <p className="text-sm text-gray-500">Experience</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-[#A17C52] shrink-0" size={26} />
              <div>
                <h3 className="font-bold text-[#594333]">Mumbai</h3>
                <p className="text-sm text-gray-500">Home Visits</p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-10">
            <a
              href="#services"
              className="flex items-center justify-center gap-2 bg-[#806342] text-white px-6 py-4 rounded-full hover:bg-[#634B32] transition text-sm md:text-base"
            >
              Explore Services
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="flex items-center justify-center gap-2 border border-[#806342] text-[#594333] px-6 py-4 rounded-full hover:bg-[#E8DED0] transition text-sm md:text-base"
            >
              <MessageCircle size={18} />
              Contact Us
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative mt-2 md:mt-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900"
            alt="Luxury spa relaxation"
            className="w-full h-[280px] sm:h-[350px] md:h-[450px] object-cover rounded-3xl shadow-xl"
          />

          <div className="absolute -bottom-4 left-3 md:-bottom-5 md:-left-5 bg-white p-4 md:p-5 rounded-2xl shadow-lg">
            <p className="text-[#A17C52] font-bold text-2xl">8+</p>
            <p className="text-sm text-[#594333]">Years of Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
