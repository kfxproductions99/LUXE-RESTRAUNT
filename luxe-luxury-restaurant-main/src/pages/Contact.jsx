import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import gallery6 from "../assets/gallery/gallery6.jpg";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello! I would like to get in touch.\n\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}\n\nPlease get back to me.`;
    const whatsappUrl = `https://wa.me/923355707010?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <MainLayout>

      <div className="bg-black text-white min-h-screen">

        {/* Hero */}

        <section className="relative h-[50vh] flex items-center justify-center">

          <img
            src={gallery6}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/75"></div>

          <div className="relative text-center">

            <p className="text-[#D4AF37] uppercase tracking-[8px] mb-4">
              Get In Touch
            </p>

            <h1 className="text-5xl md:text-7xl font-bold">
              Contact Us
            </h1>

          </div>

        </section>

        {/* Contact Content */}

        <section className="py-24 px-6">

          <div className="max-w-[1400px] mx-auto">

            <div className="grid lg:grid-cols-2 gap-12">

              {/* Left Side */}

              <div>

                <h2 className="text-4xl font-bold mb-8">
                  Visit Luxe Restaurant
                </h2>

                <div className="space-y-8">

                  <div>
                    <h3 className="text-[#D4AF37] mb-2 font-medium">
                      Address
                    </h3>

                    <p className="text-gray-400">
                      Dubai Marina, Dubai, UAE
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[#D4AF37] mb-2 font-medium">
                      Phone / WhatsApp
                    </h3>

                    <p className="text-gray-400">
                      <a
                        href="tel:03355707010"
                        className="hover:text-[#D4AF37] transition-colors duration-300 text-lg font-medium text-white"
                      >
                        03355707010
                      </a>
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[#D4AF37] mb-2 font-medium">
                      Email
                    </h3>

                    <p className="text-gray-400">
                      reservations@luxe.com
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[#D4AF37] mb-2 font-medium">
                      Opening Hours
                    </h3>

                    <p className="text-gray-400">
                      Monday - Friday : 5 PM - 11 PM
                    </p>

                    <p className="text-gray-400">
                      Saturday - Sunday : 4 PM - 12 AM
                    </p>
                  </div>

                </div>

              </div>

              {/* Right Side */}

              <div
                className="
                bg-[#111]
                border
                border-white/10
                rounded-2xl
                p-8
                "
              >

                <h2 className="text-3xl font-bold mb-8">
                  Send A Message
                </h2>

                {submitted && (
                  <div
                    className="
                    mb-6
                    bg-green-500/10
                    border
                    border-green-500/30
                    text-green-400
                    p-4
                    rounded-lg
                    text-center
                    "
                  >
                    Message Sent via WhatsApp!
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="
                    w-full
                    bg-black
                    border
                    border-white/10
                    p-4
                    rounded-lg
                    outline-none
                    focus:border-[#D4AF37]
                    transition-colors
                    "
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                    className="
                    w-full
                    bg-black
                    border
                    border-white/10
                    p-4
                    rounded-lg
                    outline-none
                    focus:border-[#D4AF37]
                    transition-colors
                    "
                  />

                  <textarea
                    rows="6"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    required
                    className="
                    w-full
                    bg-black
                    border
                    border-white/10
                    p-4
                    rounded-lg
                    outline-none
                    focus:border-[#D4AF37]
                    transition-colors
                    "
                  />

                  <button
                    type="submit"
                    className="
                    bg-[#D4AF37]
                    text-black
                    px-8
                    py-4
                    rounded-lg
                    font-semibold
                    hover:opacity-90
                    duration-300
                    uppercase
                    tracking-wider
                    "
                  >
                    Send Message
                  </button>

                </form>

              </div>

            </div>

          </div>

        </section>

        {/* Google Map */}

        <section className="pb-24 px-6">

          <div
            className="
            max-w-[1400px]
            mx-auto
            h-[500px]
            rounded-2xl
            overflow-hidden
            border
            border-white/10
            "
          >

            <iframe
              title="map"
              src="https://maps.google.com/maps?q=Dubai%20Marina&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full"
            />

          </div>

        </section>

      </div>

    </MainLayout>
  );
};

export default Contact;