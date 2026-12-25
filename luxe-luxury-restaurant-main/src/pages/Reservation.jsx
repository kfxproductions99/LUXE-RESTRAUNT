import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import reservationBg from "../assets/reservation/reservation-bg.jpg";

const Reservation = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    phone: "",
    guests: "",
    date: "",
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

    // Construct professional WhatsApp reservation message
    const message = `Hello! I would like to make a reservation.\n\nFull Name: ${formData.fullName}\nAddress: ${formData.address}\nPhone Number: ${formData.phone}\nNumber of Guests: ${formData.guests}\nReservation Date: ${formData.date}\n\nPlease confirm my reservation.`;

    const whatsappUrl = `https://wa.me/923355707010?text=${encodeURIComponent(message)}`;

    // Open WhatsApp conversation with 03355707010
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setSubmitted(true);
    setFormData({
      fullName: "",
      address: "",
      phone: "",
      guests: "",
      date: "",
    });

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
            src={reservationBg}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/70"></div>

          <div className="relative text-center">

            <p className="text-[#D4AF37] uppercase tracking-[8px] mb-4">
              Luxury Dining
            </p>

            <h1 className="text-5xl md:text-7xl font-bold">
              Reserve A Table
            </h1>

          </div>

        </section>

        {/* Form */}

        <section className="py-24 px-6">

          <div
            className="
            max-w-[900px]
            mx-auto
            bg-[#111]
            border
            border-white/10
            rounded-2xl
            p-8
            md:p-12
            "
          >

            <h2
              className="
              text-4xl
              font-bold
              text-center
              mb-12
              "
            >
              Book Your Experience
            </h2>

            {submitted && (
              <div
                className="
                mb-8
                bg-green-500/10
                border
                border-green-500/30
                text-green-400
                p-4
                rounded-lg
                text-center
                "
              >
                Reservation Sent via WhatsApp!
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="grid md:grid-cols-2 gap-6"
            >

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                required
                className="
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
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address"
                required
                className="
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
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
                className="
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
                type="number"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                placeholder="Number of Guests"
                required
                min="1"
                className="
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

              <div className="md:col-span-2">
                <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2">
                  Reservation Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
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
                  text-white
                  "
                />
              </div>

              <button
                type="submit"
                className="
                md:col-span-2
                bg-[#D4AF37]
                text-black
                py-4
                rounded-lg
                font-semibold
                hover:opacity-90
                duration-300
                text-lg
                tracking-wider
                uppercase
                "
              >
                Reserve Now
              </button>

            </form>

          </div>

        </section>

      </div>

    </MainLayout>
  );
};

export default Reservation;