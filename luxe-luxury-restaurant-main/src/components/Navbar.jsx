import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">

        <div className="container-luxe">

          <div className="flex items-center justify-between py-5">

            <Link to="/">
              <h1
                className="
                text-[#D4AF37]
                text-2xl
                md:text-3xl
                tracking-[8px]
                font-semibold
                "
              >
                LUXE
              </h1>
            </Link>

            {/* Desktop Menu */}

            <div
              className="
              hidden
              md:flex
              items-center
              gap-6
              lg:gap-10
              "
            >

              <Link
                to="/"
                className={`duration-300 hover:text-[#D4AF37] ${
                  isActive("/") ? "text-[#D4AF37]" : "text-white"
                }`}
              >
                Home
              </Link>

              <Link
                to="/menu"
                className={`duration-300 hover:text-[#D4AF37] ${
                  isActive("/menu") ? "text-[#D4AF37]" : "text-white"
                }`}
              >
                Menu
              </Link>

              <Link
                to="/gallery"
                className={`duration-300 hover:text-[#D4AF37] ${
                  isActive("/gallery") ? "text-[#D4AF37]" : "text-white"
                }`}
              >
                Gallery
              </Link>

              <Link
                to="/reservation"
                className={`duration-300 hover:text-[#D4AF37] ${
                  isActive("/reservation")
                    ? "text-[#D4AF37]"
                    : "text-white"
                }`}
              >
                Reserve
              </Link>

              <Link
                to="/contact"
                className={`duration-300 hover:text-[#D4AF37] ${
                  isActive("/contact") ? "text-[#D4AF37]" : "text-white"
                }`}
              >
                Contact
              </Link>

            </div>

            {/* Mobile Button */}

            <button
              className="md:hidden text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>

          </div>

        </div>

      </nav>

      {/* Mobile Menu */}

      {menuOpen && (
        <div
          className="
          fixed
          inset-0
          bg-black
          z-[999]

          flex
          flex-col
          justify-center
          items-center

          gap-10

          text-3xl
          "
        >

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className={
              isActive("/")
                ? "text-[#D4AF37]"
                : "text-white"
            }
          >
            Home
          </Link>

          <Link
            to="/menu"
            onClick={() => setMenuOpen(false)}
            className={
              isActive("/menu")
                ? "text-[#D4AF37]"
                : "text-white"
            }
          >
            Menu
          </Link>

          <Link
            to="/gallery"
            onClick={() => setMenuOpen(false)}
            className={
              isActive("/gallery")
                ? "text-[#D4AF37]"
                : "text-white"
            }
          >
            Gallery
          </Link>

          <Link
            to="/reservation"
            onClick={() => setMenuOpen(false)}
            className={
              isActive("/reservation")
                ? "text-[#D4AF37]"
                : "text-white"
            }
          >
            Reserve
          </Link>

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className={
              isActive("/contact")
                ? "text-[#D4AF37]"
                : "text-white"
            }
          >
            Contact
          </Link>

        </div>
      )}
    </>
  );
};

export default Navbar;