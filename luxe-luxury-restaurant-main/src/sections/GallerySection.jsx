import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import gallery1 from "../assets/gallery/gallery1.jpg";
import gallery2 from "../assets/gallery/gallery2.jpg";
import gallery3 from "../assets/gallery/gallery3.jpg";
import gallery4 from "../assets/gallery/gallery4.jpg";
import gallery5 from "../assets/gallery/gallery5.jpg";
import gallery6 from "../assets/gallery/gallery6.jpg";

gsap.registerPlugin(ScrollTrigger);

const GallerySection = () => {
  const containerRef = useRef(null);
  const headingRef = useRef(null);

  const images = [
    gallery1,
    gallery2,
    gallery3,
    gallery4,
    gallery5,
    gallery6,
  ];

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
    <section ref={containerRef} className="bg-black text-white pt-24 md:pt-32 lg:pt-40 pb-32 md:pb-40 lg:pb-56">

      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Heading */}

        <div
          ref={headingRef}
          className="text-center mb-20 md:mb-24"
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
            Luxury Moments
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
            Gallery Experience
          </h2>

        </div>

        {/* Gallery Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

          {images.map((image, index) => (
            <div
              key={index}
              className="
              overflow-hidden
              rounded-2xl
              group
              cursor-pointer
              "
            >

              <img
                src={image}
                alt=""
                className="
                w-full
                h-[280px]
                md:h-[380px]
                lg:h-[450px]

                object-cover

                group-hover:scale-110

                duration-700
                "
              />

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default GallerySection;