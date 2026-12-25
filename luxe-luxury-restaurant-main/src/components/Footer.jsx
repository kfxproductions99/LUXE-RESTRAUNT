import kfxLogo from "../assets/kfx-logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-white border-t border-white/10 py-16 md:py-20 px-6">
      <div className="container-luxe flex flex-col items-center justify-center text-center">
        <p className="text-gray-300 text-sm md:text-base tracking-[4px] uppercase font-light mb-6">
          This website was made by
        </p>

        <img
          src={kfxLogo}
          alt="KFX Productions"
          className="h-16 sm:h-20 md:h-24 w-auto max-w-[280px] object-contain drop-shadow-[0_4px_25px_rgba(212,175,55,0.25)] transition-transform duration-300 hover:scale-105"
        />
      </div>
    </footer>
  );
};

export default Footer;