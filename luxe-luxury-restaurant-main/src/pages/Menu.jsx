import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import MainLayout from "../layouts/MainLayout";
import wagyu from "../assets/dishes/wagyu.jpg";
import truffle from "../assets/dishes/truffle.jpg";
import lobster from "../assets/dishes/lobster.jpg";

gsap.registerPlugin(ScrollTrigger);

const menuData = [
  {
    category: "Starters",
    items: [
      {
        name: "Truffle Bruschetta",
        price: "$18",
      },
      {
        name: "Burrata Salad",
        price: "$22",
      },
    ],
  },

  {
    category: "Main Course",
    items: [
      {
        name: "A5 Wagyu Steak",
        price: "$68",
      },
      {
        name: "Lobster Risotto",
        price: "$58",
      },
    ],
  },

  {
    category: "Desserts",
    items: [
      {
        name: "Chocolate Lava Cake",
        price: "$16",
      },
      {
        name: "Tiramisu Royale",
        price: "$15",
      },
    ],
  },

  {
    category: "Drinks",
    items: [
      {
        name: "Signature Mocktail",
        price: "$12",
      },
      {
        name: "Fresh Citrus Cooler",
        price: "$10",
      },
    ],
  },
];

const Menu = () => {
  const heroRef = useRef(null);
  const sectionsRef = useRef([]);
  const specialsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.from(heroRef.current, {
          opacity: 0,
          y: 80,
          duration: 1.2,
          ease: "power3.out",
        });
      }

      const validSections = sectionsRef.current.filter(Boolean);
      if (validSections.length > 0) {
        gsap.from(validSections, {
          scrollTrigger: {
            trigger: validSections[0],
            start: "top 85%",
          },
          opacity: 0,
          y: 80,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
        });
      }

      if (specialsRef.current) {
        gsap.from(specialsRef.current, {
          scrollTrigger: {
            trigger: specialsRef.current,
            start: "top 85%",
          },
          opacity: 0,
          y: 80,
          duration: 1,
          ease: "power3.out",
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <MainLayout>

      <div className="bg-black text-white min-h-screen">

        {/* Hero */}

        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">

          <img
            src={wagyu}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/75"></div>

          <div
            ref={heroRef}
            className="relative text-center px-6"
          >

            <p className="text-[#D4AF37] tracking-[8px] uppercase mb-4 text-sm">
              Luxury Dining
            </p>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold">
              Our Menu
            </h1>

          </div>

        </section>

        {/* Menu Categories */}

        <section className="container-luxe py-24">

          {menuData.map((section, index) => (
            <div
              key={section.category}
              ref={(el) => (sectionsRef.current[index] = el)}
              className="mb-20"
            >

              <div className="flex items-center gap-4 mb-10">

                <div className="w-12 h-[2px] bg-[#D4AF37]"></div>

                <h2 className="text-3xl md:text-4xl font-bold text-[#D4AF37]">
                  {section.category}
                </h2>

              </div>

              <div className="grid md:grid-cols-2 gap-6">

                {section.items.map((item) => (
                  <div
                    key={item.name}
                    className="
                    group
                    border
                    border-white/10
                    bg-white/[0.03]
                    backdrop-blur-sm
                    p-6
                    rounded-2xl

                    flex
                    justify-between
                    items-center

                    hover:border-[#D4AF37]/50
                    hover:-translate-y-2

                    duration-500
                    "
                  >

                    <h3 className="text-xl md:text-2xl">
                      {item.name}
                    </h3>

                    <span className="text-[#D4AF37] text-lg font-semibold">
                      {item.price}
                    </span>

                  </div>
                ))}

              </div>

            </div>
          ))}

        </section>

        {/* Chef Specials - Only Pictures */}

        <section
          ref={specialsRef}
          className="container-luxe pb-32"
        >

          <div className="text-center mb-16">

            <p className="text-[#D4AF37] uppercase tracking-[8px] mb-4 text-sm">
              Signature Collection
            </p>

            <h2 className="text-4xl md:text-6xl font-bold">
              Chef Specials
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="overflow-hidden rounded-2xl group">
              <img
                src={wagyu}
                alt=""
                className="
                h-[400px]
                w-full
                object-cover

                group-hover:scale-110

                duration-700
                "
              />
            </div>

            <div className="overflow-hidden rounded-2xl group">
              <img
                src={truffle}
                alt=""
                className="
                h-[400px]
                w-full
                object-cover

                group-hover:scale-110

                duration-700
                "
              />
            </div>

            <div className="overflow-hidden rounded-2xl group">
              <img
                src={lobster}
                alt=""
                className="
                h-[400px]
                w-full
                object-cover

                group-hover:scale-110

                duration-700
                "
              />
            </div>

          </div>

        </section>

      </div>

    </MainLayout>
  );
};

export default Menu;