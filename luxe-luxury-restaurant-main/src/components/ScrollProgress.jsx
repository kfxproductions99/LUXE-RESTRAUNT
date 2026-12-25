import { useEffect, useState } from "react";

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const scroll = window.scrollY;

      const percentage = totalHeight > 0 ? (scroll / totalHeight) * 100 : 0;

      setProgress(Math.min(100, Math.max(0, percentage)));
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="
      fixed
      top-0
      left-0
      z-[99999]

      h-[3px]

      bg-[#D4AF37]

      duration-150
      "
      style={{
        width: `${progress}%`,
      }}
    />
  );
};

export default ScrollProgress;