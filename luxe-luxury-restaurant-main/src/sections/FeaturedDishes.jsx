import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import wagyu from "../assets/dishes/wagyu.jpg";
import truffle from "../assets/dishes/truffle.jpg";
import lobster from "../assets/dishes/lobster.jpg";

gsap.registerPlugin(ScrollTrigger);

const dishes = [
  {
    id: 1,
    image: wagyu,
  },
  {
    id: 2,
    image: truffle,
  },
  {
    id: 3,
    image: lobster,
  },
];

const FeaturedDishes = () => {
  const containerRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.from(headingRef.current, {
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
          },
          opacity: 0,
          y: 60,
          duration: 1,
          ease: "power3.out",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-black text-white py-24 md:py-32 lg:py-40">

      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16">

        <div
          ref={headingRef}
          className="text-center mb-24"
        >

          <p
            className="
            text-[#D4AF37]
            uppercase
            tracking-[8px]
            mb-4
            text-sm
            "
          >
            Signature Dishes
          </p>

          <h2
            className="
            text-3xl
            sm:text-4xl
            md:text-5xl
            lg:text-6xl
            font-bold
            "
          >
            Crafted To Impress
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">

          {dishes.map((dish) => (
            <div
              key={dish.id}
              className="
              group
              bg-[#111]
              rounded-2xl
              overflow-hidden
              border border-white/10
              hover:border-[#D4AF37]/50
              hover:-translate-y-3
              duration-500
              "
            >

              <div className="overflow-hidden">

                <img
                  src={dish.image}
                  alt=""
                  className="
                  w-full
                  h-[360px]
                  md:h-[460px]
                  object-cover
                  brightness-95
                  group-hover:scale-110
                  duration-700
                  "
                />

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default FeaturedDishes;