import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import chefImage from "../assets/chefs/executive-chef.jpg";

gsap.registerPlugin(ScrollTrigger);

const ChefSection = () => {
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.from(imageRef.current, {
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top 80%",
      },
      opacity: 0,
      x: -100,
      duration: 1.2,
      ease: "power3.out",
    });

    gsap.from(contentRef.current, {
      scrollTrigger: {
        trigger: contentRef.current,
        start: "top 80%",
      },
      opacity: 0,
      x: 100,
      duration: 1.2,
      ease: "power3.out",
    });
  }, []);

  return (
    <section className="bg-[#0a0a0a] text-white py-24 md:py-32 lg:py-40">

      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Image Side */}

          <div
            ref={imageRef}
            className="flex justify-center"
          >

            <div className="relative">

              <img
                src={chefImage}
                alt="Executive Chef"
                className="
                w-[320px]
                md:w-[380px]
                lg:w-[420px]

                h-[420px]
                md:h-[520px]
                lg:h-[600px]

                object-cover
                rounded-2xl
                shadow-2xl
                "
              />

              <div
                className="
                absolute
                bottom-4
                right-4
                bg-[#D4AF37]
                text-black
                px-5
                py-4
                rounded-xl
                shadow-xl
                "
              >
                <h3 className="text-2xl font-bold">
                  20+
                </h3>

                <p className="text-sm">
                  Years Experience
                </p>

              </div>

            </div>

          </div>

          {/* Content Side */}

          <div ref={contentRef}>

            <p
              className="
              text-[#D4AF37]
              uppercase
              tracking-[8px]
              mb-6
              text-sm
              "
            >
              Executive Chef
            </p>

            <h2
              className="
              text-3xl
              sm:text-4xl
              md:text-5xl
              lg:text-6xl
              font-bold
              leading-[1.15]
              mb-8
              "
            >
              Mastering Culinary Art
              <br />
              Since 1998
            </h2>

            <p
              className="
              text-gray-400
              text-base
              md:text-lg
              leading-8
              md:leading-10
              max-w-[650px]
              mb-10
              "
            >
              Our award-winning executive chef combines
              traditional techniques with modern innovation,
              creating unforgettable dishes that delight every guest.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div
                className="
                border border-[#D4AF37]/20
                bg-white/5
                backdrop-blur-md
                p-5
                rounded-2xl
                hover:border-[#D4AF37]/40
                duration-300
                "
              >
                <h3 className="text-[#D4AF37] text-3xl font-bold mb-2">
                  12
                </h3>

                <p className="text-gray-300">
                  International Awards
                </p>

              </div>

              <div
                className="
                border border-[#D4AF37]/20
                bg-white/5
                backdrop-blur-md
                p-5
                rounded-2xl
                hover:border-[#D4AF37]/40
                duration-300
                "
              >
                <h3 className="text-[#D4AF37] text-3xl font-bold mb-2">
                  50K+
                </h3>

                <p className="text-gray-300">
                  Happy Guests
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ChefSection;