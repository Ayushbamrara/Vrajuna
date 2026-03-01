import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Vrajuna Dairy 🥛</h2>
          <p className="text-sm opacity-90">
            Delivering fresh, organic milk from our farms in Dehradun with purity and care.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/team">Team</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-sm text-gray-300 mb-2">
            📞 +91 8826053442
          </p>
          <div>
          <h3 className="font-semibold mb-3">Address</h3>
          <p className="text-sm text-gray-300">
            Khasra Number 1893, Khairi Road <br />
            Markhan Grant, Doiwala <br />
            Dehradun, Uttarakhand - 248140
          </p>
        </div>

          

          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            className="inline-block mt-4 bg-white text-primary px-4 py-2 rounded-lg text-sm"
          >
            Chat on WhatsApp
          </a>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="text-center text-sm py-4 border-t border-white/20">
        © 2026 Vrajuna Dairy • All rights reserved
      </div>

    </footer>
  );
};

export default Footer;