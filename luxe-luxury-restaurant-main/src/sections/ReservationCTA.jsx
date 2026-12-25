import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import reservationBg from "../assets/reservation/reservation-bg.jpg";

gsap.registerPlugin(ScrollTrigger);

const ReservationCTA = () => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.from(contentRef.current, {
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
          },
          opacity: 0,
          y: 80,
          duration: 1.2,
          ease: "power3.out",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="
      relative
      h-[500px]
      md:h-[650px]
      lg:h-[750px]
      flex
      items-center
      justify-center
      overflow-hidden
      "
    >

      <img
        src={reservationBg}
        alt="Luxury Dining"
        className="
        absolute
        inset-0
        w-full
        h-full
        object-cover
        "
      />

      <div className="absolute inset-0 bg-black/70"></div>

      <div
        ref={contentRef}
        className="
        relative
        z-10
        text-center
        px-6
        max-w-[900px]
        mx-auto
        "
      >

        <p
          className="
          text-[#D4AF37]
          uppercase
          tracking-[8px]
          text-sm
          mb-6
          "
        >
          Reservation
        </p>

        <h2
          className="
          text-3xl
          sm:text-4xl
          md:text-5xl
          lg:text-7xl
          font-bold
          mb-8
          "
        >
          Reserve Your Table
        </h2>

        <p
          className="
          text-gray-300
          text-base
          md:text-lg
          leading-8
          md:leading-9
          mb-10
          "
        >
          Experience an unforgettable evening of world-class cuisine,
          exceptional service, and luxurious ambiance.
        </p>

        <button
          onClick={() => navigate("/reservation")}
          className="
          border
          border-[#D4AF37]
          text-[#D4AF37]
          px-8
          md:px-12
          py-4
          uppercase
          tracking-[3px]
          hover:bg-[#D4AF37]
          hover:text-black
          duration-500
          "
        >
          Reserve Now
        </button>

      </div>

    </section>
  );
};

export default ReservationCTA;