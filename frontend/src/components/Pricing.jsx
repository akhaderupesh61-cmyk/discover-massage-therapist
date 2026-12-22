import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    getServices().then((data) => {
      setPricing(data.filter((item) => item.active));
    });
  }, []);

  const formatPrice = (price) => `₹${Number(price).toLocaleString("en-IN")}`;

  return (
    <section id="pricing" className="bg-white py-16 md:py-24 px-5 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <p className="text-[#A17C52] uppercase tracking-[3px] md:tracking-[4px] text-xs md:text-sm font-semibold">
            Our Pricing
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-[#594333] mt-4">
            Simple & Flexible Pricing
          </h2>

          <p className="text-gray-600 mt-5 leading-7 max-w-xl mx-auto">
            Choose your preferred massage duration and explore our pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {pricing.map((item) => (
            <div
              key={item.id}
              className="border border-[#E8DED0] rounded-2xl overflow-hidden text-center hover:shadow-xl hover:-translate-y-2 hover:border-[#C5A477] transition-all duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={pricingImages[item.name]}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-48 md:h-52 object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-5 md:p-7">
                <h3 className="text-xl font-bold text-[#594333]">
                  {item.name}
                </h3>

                <div className="mt-6 space-y-6">
                  {[
                    { duration: "60 Minutes", price: item.price60 },
                    { duration: "90 Minutes", price: item.price90 },
                    { duration: "120 Minutes", price: item.price120 },
                  ].map((option) => (
                    <div
                      key={option.duration}
                      className="flex justify-between items-center border-b border-[#E8DED0] pb-3"
                    >
                      <span className="text-gray-500 text-sm">
                        {option.duration}
                      </span>

                      <span className="text-[#A17C52] font-bold text-lg">
                        {formatPrice(option.price)}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="flex justify-center items-center gap-2 bg-[#806342] text-white px-4 py-3 rounded-full mt-7 hover:bg-[#634B32] hover:scale-105 transition-all duration-300 text-sm md:text-base"
                >
                  <MessageCircle size={18} />
                  Enquire Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
