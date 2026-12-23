import {
  MapPin,
  Clock,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

import { useState, useEffect } from "react";
import { saveContact } from "../services/contactAPI";
import { getServices } from "../services/serviceAPI";

function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [massageType, setMassageType] = useState("");
  const [address, setAddress] = useState("");
  const [services, setServices] = useState([]);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    getServices()
      .then((data) => {
        setServices(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Services loading error:", error);
      });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      setStatus("error:Please enter a valid 10-digit mobile number.");
      return;
    }

    const contact = {
      name,
      phone,
      massageType,
      address,
      message,
    };

    try {
      setLoading(true);
      setStatus("");

      await saveContact(contact);

      setStatus(
        "success:Thank you! Your enquiry has been submitted successfully.",
      );

      setName("");
      setPhone("");
      setMassageType("");
      setAddress("");
      setMessage("");
    } catch (error) {
      console.error("Contact submission error:", error);
      setStatus("error:Unable to send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full min-w-0 bg-[#FAF8F5] border border-[#E9DED2] rounded-xl px-4 py-4 text-[#594333] placeholder:text-gray-400 outline-none transition-all duration-300 focus:bg-white focus:border-[#A17C52] focus:ring-4 focus:ring-[#A17C52]/10";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F5F0E8] py-20 md:py-28 px-5 md:px-12"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#E7D8C6]/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#DCC7AD]/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-[#EDE2D5] text-[#806342] px-4 py-2 rounded-full mb-5">
            <Sparkles size={15} />
            <span className="text-xs uppercase tracking-[2px] font-semibold">
              Contact Us
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#594333] leading-tight">
            Your Journey to
            <span className="block text-[#A17C52] italic mt-2">
              Relaxation Starts Here
            </span>
          </h2>

          <p className="text-gray-600 mt-6 leading-7 md:leading-8 text-sm md:text-base">
            Have questions or ready to book your experience? Connect with us and
            let us help you find the perfect treatment.
          </p>

          <div className="w-16 h-[2px] bg-[#A17C52] mx-auto mt-8" />
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Left Contact Information */}
          <div className="relative bg-[#594333] rounded-3xl p-7 md:p-10 lg:p-12 text-white overflow-hidden">
            <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full border border-white/10" />
            <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full border border-white/10" />

            <div className="relative z-10">
              <p className="text-[#D9B991] text-xs uppercase tracking-[3px] font-semibold mb-4">
                Let's Connect
              </p>

              <h3 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
                We'd Love to
                <span className="block text-[#D9B991] italic">
                  Hear From You
                </span>
              </h3>

              <p className="text-white/65 text-sm leading-7 mt-5 max-w-md">
                Whether you have a question or need help choosing a massage
                treatment, we're here to assist you.
              </p>

              {/* Contact Cards */}
              <div className="space-y-4 mt-10">
                <div className="flex items-center gap-5 p-5 rounded-2xl bg-white/[0.07] border border-white/10 hover:bg-white/[0.12] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[#A17C52]/25 flex items-center justify-center text-[#E7C8A5] shrink-0">
                    <MapPin size={23} />
                  </div>

                  <div>
                    <p className="text-xs text-white/50 uppercase tracking-wider">
                      Location
                    </p>
                    <h4 className="font-semibold mt-1">Mumbai – Home Visit</h4>
                  </div>
                </div>

                <div className="flex items-center gap-5 p-5 rounded-2xl bg-white/[0.07] border border-white/10 hover:bg-white/[0.12] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[#A17C52]/25 flex items-center justify-center text-[#E7C8A5] shrink-0">
                    <Clock size={23} />
                  </div>

                  <div>
                    <p className="text-xs text-white/50 uppercase tracking-wider">
                      Experience
                    </p>
                    <h4 className="font-semibold mt-1">
                      8 Years of Experience
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-5 p-5 rounded-2xl bg-white/[0.07] border border-white/10 hover:bg-white/[0.12] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[#A17C52]/25 flex items-center justify-center text-[#E7C8A5] shrink-0">
                    <Phone size={23} />
                  </div>

                  <div>
                    <p className="text-xs text-white/50 uppercase tracking-wider">
                      Phone
                    </p>
                    <h4 className="font-semibold mt-1">
                      Contact for Appointment
                    </h4>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/919619290482?text=Hello%2C%20I%20want%20to%20book%20a%20massage%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 mt-9 p-5 rounded-2xl bg-[#DDE9DC] text-[#356B45] hover:bg-[#C9DDC8] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  <MessageCircle size={27} />
                  <div>
                    <p className="font-bold">Book on WhatsApp</p>
                    <p className="text-xs mt-1 opacity-75">
                      Quick appointment enquiries
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={22}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </a>

              <div className="flex items-center gap-2 mt-7 text-white/50 text-xs">
                <ShieldCheck size={16} />
                <span>Your enquiry details are handled with care.</span>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="bg-white rounded-3xl p-6 md:p-10 lg:p-12 shadow-[0_15px_50px_rgba(89,67,51,0.07)] border border-[#EDE4DA]">
            <div className="mb-8">
              <p className="text-[#A17C52] text-xs uppercase tracking-[2px] font-semibold">
                Booking Enquiry
              </p>

              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#594333] mt-3">
                Send Us a Message
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-6">
                Fill in your details and we'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-[#594333] mb-2">
                  Full Name *
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  minLength={3}
                  maxLength={100}
                  className={inputClass}
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-[#594333] mb-2">
                  Mobile Number *
                </label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number"
                  className={inputClass}
                />
              </div>

              {/* Massage Type */}
              <div>
                <label className="block text-sm font-semibold text-[#594333] mb-2">
                  Select Treatment *
                </label>

                <select
                  value={massageType}
                  onChange={(e) => setMassageType(e.target.value)}
                  required
                  className={`${inputClass} bg-[#FAF8F5]`}
                >
                  <option value="">Choose your massage treatment</option>

                  {services.map((service, index) => (
                    <option
                      key={service.id ?? service.name ?? index}
                      value={service.name}
                    >
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-semibold text-[#594333] mb-2">
                  Home Visit Address *
                </label>

                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat, Building, Area, City & PIN Code"
                  required
                  minLength={10}
                  maxLength={300}
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-[#594333] mb-2">
                  Your Message *
                </label>

                <textarea
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your enquiry..."
                  required
                  minLength={10}
                  maxLength={1000}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submission Status */}
              {status && (
                <div
                  role="status"
                  className={`flex items-start gap-3 p-4 rounded-xl text-sm ${
                    status.startsWith("success:")
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {status.startsWith("success:") && (
                    <CheckCircle2 size={19} className="shrink-0" />
                  )}

                  <span>{status.substring(status.indexOf(":") + 1)}</span>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group w-full flex items-center justify-center gap-3 bg-[#806342] text-white py-4 px-6 rounded-full font-semibold hover:bg-[#594333] hover:shadow-lg hover:shadow-[#594333]/20 hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                    <ArrowRight
                      size={17}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-400 pt-1">
                We'll be happy to assist you with your booking enquiry.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
