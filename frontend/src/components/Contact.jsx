import { MapPin, Clock, MessageCircle, Phone, Send } from "lucide-react";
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

  useEffect(() => {
    getServices().then((data) => {
      setServices(data);
    });
  }, []);

  async function handleSubmit() {
    const contact = {
      name: name,
      phone: phone,
      massageType: massageType,
      address: address,
      message: message,
    };

    try {
      await saveContact(contact);

      alert("Message sent successfully!");

      setName("");
      setPhone("");
      setMassageType("");
      setAddress("");
      setMessage("");
    } catch (error) {
      console.log("Error:", error.message);
      alert("Message not sent");
    }
  }

  return (
    <section id="contact" className="bg-[#F5F0E8] py-16 md:py-24 px-5 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <p className="text-[#A17C52] uppercase tracking-[3px] md:tracking-[4px] text-xs md:text-sm font-semibold">
            Contact Us
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-[#594333] mt-4">
            Let's Get In Touch
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            Contact us to book your relaxing massage experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-[#594333] mb-7">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <MapPin className="text-[#A17C52] shrink-0" size={26} />
                <div>
                  <h4 className="font-semibold text-[#594333]">Location</h4>
                  <p className="text-gray-600">Mumbai – Home Visit</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock className="text-[#A17C52] shrink-0" size={26} />
                <div>
                  <h4 className="font-semibold text-[#594333]">Experience</h4>
                  <p className="text-gray-600">8 Years of Experience</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-[#A17C52] shrink-0" size={26} />
                <div>
                  <h4 className="font-semibold text-[#594333]">Phone</h4>
                  <p className="text-gray-600">Contact for Appointment</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-2">
              <a
                href="https://wa.me/919619290482?text=Hello%2C%20I%20want%20to%20book%20a%20massage%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#DDE9DC] text-[#356B45] px-5 py-3 rounded-full text-sm font-medium leading-normal hover:bg-[#C9DDC8] transition duration-300"
              >
                <MessageCircle size={17} />
                Book on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-5 md:p-10 rounded-3xl shadow-sm min-w-0">
            <h3 className="text-xl md:text-2xl font-bold text-[#594333] mb-6 md:mb-7">
              Send Us a Message
            </h3>

            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                required
                minLength={3}
                className="w-full min-w-0 border border-[#E8DED0] rounded-xl px-4 py-4 outline-none focus:border-[#A17C52]"
              />

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                required
                pattern="[0-9]{10}"
                title="Please enter a valid 10 digit phone number"
                className="w-full min-w-0 border border-[#E8DED0] rounded-xl px-4 py-4 outline-none focus:border-[#A17C52]"
              />

              <select
                value={massageType}
                onChange={(e) => setMassageType(e.target.value)}
                required
                className="w-full min-w-0 border border-[#E8DED0] rounded-xl px-4 py-4 outline-none focus:border-[#A17C52] bg-white"
              >
                <option value="">Select Massage Type</option>

                {services.map((service) => (
                  <option key={service.id} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter Flat No, Building, Area, Landmark, City & PIN Code"
                required
                minLength={10}
                className="w-full min-w-0 border border-[#E8DED0] rounded-xl px-4 py-4 outline-none focus:border-[#A17C52]"
              />

              <textarea
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your Message"
                required
                minLength={10}
                className="w-full min-w-0 border border-[#E8DED0] rounded-xl px-4 py-4 outline-none focus:border-[#A17C52]"
              ></textarea>

              <button
                type="submit"
                className="w-full flex justify-center items-center gap-2 bg-[#806342] text-white py-4 px-3 rounded-full hover:bg-[#634B32] transition"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
