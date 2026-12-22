import { Clock, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { getServices } from "../services/serviceAPI";

function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    getServices().then((data) => {
      setServices(data);
    });
  }, []);

  return (
    <section
      id="services"
      className="bg-[#FAF7F2] py-16 md:py-24 px-5 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <p className="text-[#A17C52] uppercase tracking-[3px] md:tracking-[4px] text-xs md:text-sm font-semibold">
            Our Services
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-[#594333] mt-4">
            Massage Treatments
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto leading-7">
            Experience personalized massage therapies designed to help you
            relax, refresh and rejuvenate.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-52 md:h-56 object-cover"
              />

              <div className="p-5 md:p-6">
                <h3 className="text-xl font-bold text-[#594333]">
                  {service.name}
                </h3>

                <p className="text-gray-600 text-sm leading-6 mt-3">
                  {service.description}
                </p>

                <div className="flex items-center gap-2 mt-5 text-[#A17C52]">
                  <Clock size={18} />
                  <span className="text-sm font-medium">
                    {service.duration}
                  </span>
                </div>

                <a
                  href="#contact"
                  className="flex items-center gap-2 text-[#806342] font-semibold mt-6 hover:text-[#A17C52]"
                >
                  Book Now <ArrowRight size={17} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
