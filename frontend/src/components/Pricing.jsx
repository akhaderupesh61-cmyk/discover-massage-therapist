import { useEffect, useState } from "react";
import { MessageCircle, Clock, Sparkles, ArrowRight } from "lucide-react";
import { getServices } from "../services/serviceAPI";

const pricingImages = {
  "Aroma Massage":
    "https://images.unsplash.com/photo-1620733723572-11c53f73a416?auto=format&fit=crop&w=800&q=80",

  "Swedish Massage":
    "https://images.unsplash.com/photo-1639162906614-0603b0ae95fd?auto=format&fit=crop&w=800&q=80",

  "Deep Tissue Massage":
    "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80",

  "Balinese Massage":
    "https://images.unsplash.com/photo-1772378452022-94ee7971fe80?auto=format&fit=crop&w=800&q=80",
};

function Pricing() {
  const [pricing, setPricing] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getServices();

        setPricing(
          Array.isArray(data) ? data.filter((item) => item.active) : [],
        );
      } catch (err) {
        console.error("Failed to load pricing:", err);
        setError("Unable to load pricing. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPricing();
  }, []);

  const formatPrice = (price) => {
    if (price === null || price === undefined || price === "") {
      return null;
    }

    return `₹${Number(price).toLocaleString("en-IN")}`;
  };

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-white py-20 md:py-28 px-5 md:px-12"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#EADCCB]/25 blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#D9C2A8]/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3EBE2] text-[#806342] mb-5">
            <Sparkles size={15} />

            <span className="text-xs font-semibold uppercase tracking-[2px]">
              Our Pricing
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#594333] leading-tight">
            Simple & Flexible
            <span className="block text-[#A17C52] italic mt-2">Pricing</span>
          </h2>

          <p className="text-gray-600 mt-6 text-sm md:text-base leading-7 md:leading-8 max-w-2xl mx-auto">
            Choose your preferred massage therapy and duration. Enjoy
            personalized wellness experiences with transparent pricing.
          </p>

          <div className="w-16 h-[2px] bg-[#A17C52] mx-auto mt-8" />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="rounded-2xl overflow-hidden border border-[#EDE4DA] animate-pulse"
              >
                <div className="h-52 bg-[#E9DED2]" />

                <div className="p-6 space-y-5">
                  <div className="h-5 bg-[#E9DED2] rounded w-3/4 mx-auto" />
                  <div className="h-4 bg-[#E9DED2] rounded" />
                  <div className="h-4 bg-[#E9DED2] rounded" />
                  <div className="h-4 bg-[#E9DED2] rounded" />
                  <div className="h-10 bg-[#E9DED2] rounded-full" />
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
        {!loading && !error && pricing.length === 0 && (
          <div className="text-center py-16 bg-[#FAF7F2] rounded-2xl">
            <Sparkles size={32} className="mx-auto text-[#A17C52] mb-4" />

            <h3 className="text-xl font-semibold text-[#594333]">
              Pricing Coming Soon
            </h3>

            <p className="text-gray-500 mt-2">
              Please contact us for more information.
            </p>
          </div>
        )}

        {/* Pricing Cards */}
        {!loading && !error && pricing.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {pricing.map((item, index) => {
              const options = [
                {
                  duration: "60 Minutes",
                  price: item.price60,
                },
                {
                  duration: "90 Minutes",
                  price: item.price90,
                },
                {
                  duration: "120 Minutes",
                  price: item.price120,
                },
              ].filter((option) => formatPrice(option.price) !== null);

              return (
                <article
                  key={item.id ?? item.name ?? index}
                  className="group relative bg-white rounded-2xl overflow-hidden border border-[#E8DED0] shadow-[0_8px_30px_rgba(89,67,51,0.05)] hover:shadow-[0_20px_45px_rgba(89,67,51,0.14)] hover:-translate-y-2 hover:border-[#C5A477] transition-all duration-500"
                >
                  {/* Image */}
                  <div className="relative h-52 md:h-56 overflow-hidden bg-[#E9DED2]">
                    <img
                      src={item.image || pricingImages[item.name]}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#302319]/65 via-transparent to-black/10" />

                    <span className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm text-[#806342] flex items-center justify-center text-sm font-bold shadow-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="absolute bottom-4 left-5">
                      <span className="text-white text-xs uppercase tracking-[2px] font-medium">
                        Premium Therapy
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 md:p-6">
                    <h3 className="text-xl font-serif font-bold text-center text-[#594333] group-hover:text-[#A17C52] transition-colors duration-300">
                      {item.name}
                    </h3>

                    <div className="flex items-center justify-center gap-2 mt-5 mb-5">
                      <Clock size={15} className="text-[#A17C52]" />

                      <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                        Select Your Duration
                      </span>
                    </div>

                    {/* Duration and Prices */}
                    {options.length > 0 ? (
                      <div className="space-y-4">
                        {options.map((option) => (
                          <div
                            key={option.duration}
                            className="flex justify-between items-center gap-3 border-b border-[#E8DED0] pb-3"
                          >
                            <span className="text-gray-500 text-sm">
                              {option.duration}
                            </span>

                            <span className="text-[#A17C52] font-bold text-lg tabular-nums">
                              {formatPrice(option.price)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-center text-gray-500 py-4">
                        Contact us for pricing details.
                      </p>
                    )}

                    {/* Enquire Button */}
                    <a
                      href="#contact"
                      className="flex justify-center items-center gap-2 bg-[#806342] text-white px-4 py-3 rounded-full mt-7 hover:bg-[#634B32] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-sm font-semibold"
                    >
                      <MessageCircle size={17} />
                      Enquire Now
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Note */}
        {!loading && !error && pricing.length > 0 && (
          <div className="mt-14 text-center">
            <p className="text-gray-500 text-sm leading-6">
              Need help choosing the right massage?
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-3 text-[#806342] font-semibold text-sm hover:text-[#A17C52] transition-colors"
            >
              Contact us for assistance
              <ArrowRight size={16} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default Pricing;
