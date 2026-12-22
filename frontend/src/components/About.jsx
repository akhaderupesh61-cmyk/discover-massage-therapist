import { Award, Heart, ShieldCheck, MapPin } from "lucide-react";

function About() {
  return (
    <section id="about" className="bg-white py-16 md:py-24 px-5 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        {/* Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900"
            alt="Massage therapy"
            className="w-full h-[280px] sm:h-[350px] md:h-[450px] object-cover rounded-3xl"
          />
        </div>

        {/* Content */}
        <div>
          <p className="text-[#A17C52] tracking-[3px] md:tracking-[4px] uppercase text-xs md:text-sm font-semibold">
            About Therapist
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-[#594333] mt-4 leading-tight">
            Your Comfort Is
            <span className="block text-[#A17C52]">Our Priority</span>
          </h2>

          <p className="text-gray-600 mt-5 md:mt-6 leading-7 md:leading-8">
            With 8 years of experience in massage therapy, we focus on providing
            personalized relaxation and wellness experiences at your doorstep.
          </p>

          <p className="text-gray-600 mt-4 leading-7 md:leading-8">
            Our home visit services are available across Mumbai, bringing
            comfort and convenience directly to you.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 mt-8 md:mt-10">
            <div className="flex items-center gap-3 min-w-0">
              <Award className="text-[#A17C52] shrink-0" size={26} />
              <span className="text-[#594333] font-medium text-sm md:text-base">
                8 Years Experience
              </span>
            </div>

            <div className="flex items-center gap-3 min-w-0">
              <Heart className="text-[#A17C52] shrink-0" size={26} />
              <span className="text-[#594333] font-medium text-sm md:text-base">
                Personalized Care
              </span>
            </div>

            <div className="flex items-center gap-3 min-w-0">
              <ShieldCheck className="text-[#A17C52] shrink-0" size={26} />
              <span className="text-[#594333] font-medium text-sm md:text-base">
                Professional Service
              </span>
            </div>

            <div className="flex items-center gap-3 min-w-0">
              <MapPin className="text-[#A17C52] shrink-0" size={26} />
              <span className="text-[#594333] font-medium text-sm md:text-base">
                Mumbai Home Visits
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
