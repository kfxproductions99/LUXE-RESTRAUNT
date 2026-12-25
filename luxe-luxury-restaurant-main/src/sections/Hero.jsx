import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import gallery2 from "../assets/gallery/gallery2.jpg";

const Hero = () => {
  const containerRef = useRef(null);
  const subtitleRef = useRef(null);
  const titleRef = useRef(null);
  const buttonRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      if (subtitleRef.current) {
        tl.from(subtitleRef.current, {
          opacity: 0,
          y: 40,
          duration: 1,
        });
      }

      if (titleRef.current) {
        tl.from(
          titleRef.current,
          {
            opacity: 0,
            y: 100,
            duration: 1.4,
            ease: "power3.out",
          },
          "-=0.5"
        );
      }

      if (buttonRef.current) {
        tl.from(
          buttonRef.current,
          {
            opacity: 0,
            y: 40,
            duration: 1,
          },
          "-=0.8"
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden bg-black">

      {/* Fallback image prevents black screen while video buffers or if autoplay is blocked */}
      <img
        src={gallery2}
        alt="Luxe Restaurant"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="/videos/hero.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">

        <p
          ref={subtitleRef}
          className="
          tracking-[8px]
          uppercase
          text-gray-300
          text-sm
          md:text-base
          "
        >
          Fine Dining Experience
        </p>

        <h1
          ref={titleRef}
          className="
          text-white
          text-5xl
          md:text-7xl
          lg:text-8xl
          font-bold
          mt-6
          "
        >
          Luxury Restaurant
        </h1>

        <button
          ref={buttonRef}
          onClick={() => navigate("/reservation")}
          className="
          mt-10
          border
          border-[#D4AF37]
          px-8
          py-3
          md:px-10
          md:py-4
          text-[#D4AF37]
          uppercase
          tracking-widest
          hover:bg-[#D4AF37]
          hover:text-black
          duration-500
          "
        >
          Reserve Table
        </button>

      </div>

    </section>
  );
};

export default Hero;