import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.from(textRef.current, {
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 85%",
          },
          opacity: 0,
          x: -80,
          duration: 1.2,
          ease: "power3.out",
        });
      }

      if (imageRef.current) {
        gsap.from(imageRef.current, {
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 85%",
          },
          opacity: 0,
          x: 80,
          duration: 1.2,
          ease: "power3.out",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-black text-white py-24 md:py-32 lg:py-40">

      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16">

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Side */}

          <div ref={textRef}>

            <p className="text-[#D4AF37] uppercase tracking-[8px] mb-6 text-sm">
              Our Story
            </p>

            <h2
              className="
              text-3xl
              sm:text-4xl
              md:text-5xl
              lg:text-6xl
              xl:text-7xl
              font-bold
              leading-[1.1]
              mb-8
              "
            >
              A Fine Dining Experience
              <br />
              Like No Other
            </h2>

            <p
              className="
              text-gray-400
              text-base
              md:text-lg
              leading-8
              md:leading-10
              max-w-[650px]
              "
            >
              Since 1998, Luxe has redefined luxury dining by
              combining world-class culinary artistry with
              unforgettable hospitality. Every dish is crafted
              with passion, precision, and the finest ingredients.
            </p>

          </div>

          {/* Right Side */}

          <div
            ref={imageRef}
            className="flex justify-center"
          >

            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
              alt="Restaurant"
              className="
              w-full
              max-w-[650px]
              h-[350px]
              md:h-[500px]
              lg:h-[650px]
              object-cover
              rounded-2xl
              shadow-2xl
              "
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;
