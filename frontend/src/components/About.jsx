import {
  Award,
  Heart,
  ShieldCheck,
  MapPin,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "8 Years Experience",
    description: "Experienced massage therapy",
  },
  {
    icon: Heart,
    title: "Personalized Care",
    description: "Care designed around your needs",
  },
  {
    icon: ShieldCheck,
    title: "Professional Service",
    description: "Comfortable and trusted service",
  },
  {
    icon: MapPin,
    title: "Mumbai Home Visits",
    description: "Relaxation at your doorstep",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FAF7F2] py-20 md:py-28 px-5 md:px-12"
    >
      {/* Background decoration */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#E9DCCB]/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Image Section */}
        <div className="relative group">
          <div className="absolute -inset-3 border border-[#C5A27D]/40 rounded-[35px] transform rotate-3 transition-transform duration-500 group-hover:rotate-1" />

          <div className="relative overflow-hidden rounded-[30px] shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900"
              alt="Professional massage therapy"
              loading="lazy"
              className="w-full h-[340px] sm:h-[430px] md:h-[540px] object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#2D211A]/50 via-transparent to-transparent" />

            {/* Image label */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div className="text-white">
                <p className="text-xs tracking-[3px] uppercase text-white/80">
                  Relaxation & Wellness
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold mt-1">
                  Your Wellbeing Matters
                </h3>
              </div>

              <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                <Sparkles size={21} className="text-white" />
              </div>
            </div>
          </div>

          {/* Experience badge */}
          <div className="absolute -bottom-7 -right-2 sm:right-5 bg-white shadow-xl rounded-2xl px-5 py-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#F4EBDD] flex items-center justify-center">
              <Award size={27} className="text-[#A17C52]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#594333]">8+</p>
              <p className="text-xs text-gray-500">Years Experience</p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="pt-5 md:pt-0">
          <div className="flex items-center gap-3">
            <span className="w-10 h-[1px] bg-[#A17C52]" />
            <p className="text-[#A17C52] tracking-[3px] uppercase text-xs sm:text-sm font-semibold">
              About Therapist
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#594333] mt-5 leading-[1.2]">
            Your Comfort Is
            <span className="block text-[#A17C52] mt-1">Our Priority.</span>
          </h2>

          <p className="text-gray-600 mt-6 leading-8 text-[15px] sm:text-base">
            With 8 years of experience in massage therapy, we focus on providing
            personalized relaxation and wellness experiences at your doorstep.
          </p>

          <p className="text-gray-600 mt-4 leading-8 text-[15px] sm:text-base">
            Our home visit services are available across Mumbai, bringing
            comfort and convenience directly to you.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-9">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#EDE4D9] hover:border-[#C5A27D] hover:shadow-lg transition-all duration-300"
                  style={{ transitionDelay: `${index * 60}ms` }}
                >
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-[#F5EDE3] flex items-center justify-center group-hover:bg-[#A17C52] transition-colors duration-300">
                    <Icon
                      size={23}
                      className="text-[#A17C52] group-hover:text-white transition-colors duration-300"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-[#594333] font-semibold text-sm sm:text-base">
                      {feature.title}
                    </h3>
                    <p className="text-gray-500 text-xs mt-1 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="inline-flex items-center gap-3 mt-9 text-[#8B6246] font-semibold group"
          >
            Book Your Appointment
            <span className="w-9 h-9 rounded-full bg-[#A17C52] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform duration-300">
              <ArrowUpRight size={19} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
