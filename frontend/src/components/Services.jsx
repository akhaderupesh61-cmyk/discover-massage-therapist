import { useState, useEffect } from "react";
import { Clock, ArrowUpRight, Sparkles, ArrowRight } from "lucide-react";
import { getServices } from "../services/serviceAPI";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getServices();
        setServices(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load services:", err);
        setError("Unable to load services. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#FAF7F2] py-20 md:py-28 px-5 md:px-12"
    >
      {/* Decorative Background */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[#EADCCB]/30 blur-3xl pointer-events-none" />

      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-[#D9C2A8]/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EDE2D5] text-[#806342] mb-5">
            <Sparkles size={15} />

            <span className="text-xs font-semibold uppercase tracking-[2px]">
              Our Services
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#594333] leading-tight">
            Discover the Art of
            <span className="block text-[#A17C52] italic mt-2">Relaxation</span>
          </h2>

          <p className="text-gray-600 mt-6 text-sm md:text-base leading-7 md:leading-8 max-w-2xl mx-auto">
            Reconnect with yourself through our carefully designed massage
            therapies. Experience comfort, balance and complete relaxation with
            every treatment.
          </p>

          <div className="w-16 h-[2px] bg-[#A17C52] mx-auto mt-8" />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl overflow-hidden animate-pulse"
              >
                <div className="h-56 bg-[#E9DED2]" />

                <div className="p-6 space-y-4">
                  <div className="h-5 bg-[#E9DED2] rounded w-3/4" />
                  <div className="h-3 bg-[#E9DED2] rounded w-full" />
                  <div className="h-3 bg-[#E9DED2] rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="text-center py-12">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && services.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl">
            <Sparkles className="mx-auto text-[#A17C52] mb-4" size={32} />

            <h3 className="text-xl font-semibold text-[#594333]">
              No Services Available
            </h3>

            <p className="text-gray-500 mt-2">
              Our services will be available soon.
            </p>
          </div>
        )}

        {/* Service Cards */}
        {!loading && !error && services.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {services.map((service, index) => {
              const durations = [
                { label: "60 Min", price: service.price60 },
                { label: "90 Min", price: service.price90 },
                { label: "120 Min", price: service.price120 },
              ].filter(
                (item) =>
                  item.price !== null &&
                  item.price !== undefined &&
                  item.price !== "",
              );

              return (
                <article
                  key={service.id ?? service.name ?? index}
                  className="group relative bg-white rounded-2xl overflow-hidden border border-[#EDE4DA] shadow-[0_8px_30px_rgba(89,67,51,0.05)] hover:shadow-[0_20px_45px_rgba(89,67,51,0.14)] hover:-translate-y-2 transition-all duration-500"
                >
                  {/* Image */}
                  <div className="relative h-60 md:h-64 overflow-hidden bg-[#E9DED2]">
                    <img
                      src={service.image}
                      alt={service.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#302319]/65 via-transparent to-black/10 opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

                    {/* Service Number */}
                    <span className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm text-[#806342] flex items-center justify-center text-sm font-bold shadow-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Image Label */}
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                      <span className="text-white text-xs uppercase tracking-[2px] font-medium">
                        Premium Therapy
                      </span>

                      <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#806342] transition-all duration-300">
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 md:p-6">
                    <h3 className="text-xl font-serif font-bold text-[#594333] group-hover:text-[#A17C52] transition-colors duration-300">
                      {service.name}
                    </h3>

                    <p className="text-gray-500 text-sm leading-6 mt-3 min-h-[72px]">
                      {service.description}
                    </p>

                    {/* Available Duration */}
                    <div className="mt-5 pt-4 border-t border-[#EEE7DF]">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 rounded-full bg-[#F5EEE7] flex items-center justify-center text-[#A17C52]">
                          <Clock size={16} />
                        </div>

                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gray-400">
                            Available Duration
                          </p>

                          <p className="text-sm font-semibold text-[#594333]">
                            {durations.length > 0
                              ? `${durations.length} Options Available`
                              : "Contact for Duration"}
                          </p>
                        </div>
                      </div>

                      {durations.length > 0 ? (
                        <div className="grid grid-cols-3 gap-2">
                          {durations.map((item) => (
                            <div
                              key={item.label}
                              className="rounded-xl bg-[#F8F4EF] p-3 text-center border border-[#EFE5D9] hover:border-[#C5A27D] hover:bg-[#F2E9DE] transition-all duration-300"
                            >
                              <Clock
                                size={15}
                                className="mx-auto text-[#A17C52] mb-2"
                              />

                              <p className="text-xs sm:text-sm font-semibold text-[#594333]">
                                {item.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">
                          Please contact us for available duration.
                        </p>
                      )}
                    </div>

                    {/* Book Now */}
                    <a
                      href="#contact"
                      className="flex items-center justify-between mt-6 pt-4 border-t border-[#EEE7DF] text-[#806342] font-semibold text-sm group/link"
                    >
                      <span className="group-hover/link:text-[#A17C52] transition-colors">
                        Book Your Session
                      </span>

                      <ArrowRight
                        size={18}
                        className="group-hover/link:translate-x-2 transition-transform duration-300"
                      />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        {!loading && !error && services.length > 0 && (
          <div className="mt-16 text-center">
            <p className="text-gray-600 text-sm mb-5">
              Not sure which treatment is right for you?
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-[#594333] hover:bg-[#806342] text-white px-7 py-4 rounded-full text-sm font-semibold shadow-lg shadow-[#594333]/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              Get in Touch
              <ArrowRight size={17} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default Services;
