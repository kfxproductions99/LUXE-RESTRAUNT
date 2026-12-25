import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

const Loader = ({ onFinish }) => {
  const [hide, setHide] = useState(false);
  const screenRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    // Safety fallback: guaranteed unmount after 2.2 seconds even if animation is blocked
    const fallbackTimer = setTimeout(() => {
      if (isMounted) {
        setHide(true);
        if (typeof onFinish === "function") onFinish();
      }
    }, 2200);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (isMounted) {
            setHide(true);
            if (typeof onFinish === "function") onFinish();
          }
        },
      });

      if (logoRef.current) {
        tl.from(logoRef.current, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power3.out",
        });
      }

      if (screenRef.current) {
        tl.to(screenRef.current, {
          opacity: 0,
          duration: 0.8,
          delay: 0.4,
          ease: "power2.inOut",
        });
      }
    });

    return () => {
      isMounted = false;
      clearTimeout(fallbackTimer);
      ctx.revert();
    };
  }, [onFinish]);

  if (hide) return null;

  return (
    <div
      ref={screenRef}
      className="
      fixed
      inset-0
      z-[99999]
      bg-black
      flex
      items-center
      justify-center
      pointer-events-none
      transition-opacity
      "
      style={{ willChange: "opacity" }}
    >
      <h1
        ref={logoRef}
        className="
        text-[#D4AF37]
        text-5xl
        md:text-7xl
        tracking-[12px]
        font-bold
        select-none
        "
      >
        LUXE
      </h1>
    </div>
  );
};

export default Loader;