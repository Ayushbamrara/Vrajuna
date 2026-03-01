import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const linkStyle = (path) =>
    `block py-2 ${
      location.pathname === path
        ? "text-primary font-semibold"
        : "text-darkBrown"
    }`;

  return (
    <nav className="fixed w-full top-0 bg-cream border-b z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <div className="flex flex-col leading-tight cursor-pointer">
  <h1 className="text-xl md:text-2xl uppercase font-bold text-primary tracking-wide">
    Vrajuna 🌿
  </h1>

  <span className="text-[10px] md:text-xs text-gray-500  tracking-widest">
    Agrotech Industries
  </span>
</div>
        
        {/* DESKTOP MENU */}
        <div className="hidden md:flex space-x-8 text-sm">
          <Link to="/" className={linkStyle("/")}>Home</Link>
          <Link to="/about" className={linkStyle("/about")}>About</Link>
          <Link to="/services" className={linkStyle("/services")}>Services</Link>
          <Link to="/team" className={linkStyle("/team")}>Team</Link>
          <Link to="/contact" className={linkStyle("/contact")}>Contact</Link>
        </div>

        {/* WHATSAPP BUTTON */}
        <a
          href="https://wa.me/918826053442"
          target="_blank"
          className="hidden md:block bg-primary text-white px-4 py-2 rounded-lg text-sm"
        >
          WhatsApp
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white px-6 pb-4 shadow-md"
        >

          <Link to="/" className={linkStyle("/")} onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" className={linkStyle("/about")} onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/services" className={linkStyle("/services")} onClick={() => setIsOpen(false)}>Services</Link>
          <Link to="/team" className={linkStyle("/team")} onClick={() => setIsOpen(false)}>Team</Link>
          <Link to="/contact" className={linkStyle("/contact")} onClick={() => setIsOpen(false)}>Contact</Link>

          {/* WhatsApp */}
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            className="block mt-3 bg-primary text-white px-4 py-2 rounded-lg text-center"
          >
            WhatsApp
          </a>

        </motion.div>
      )}

    </nav>
  );
};

export default Navbar;