import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="py-20 bg-cream pt-28">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">

        {/* LEFT SIDE - INFO */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-3xl font-bold text-primary mb-6">
            Contact Us 📞
          </h2>

          <p className="text-gray-600 mb-6">
            Visit our farm directly to experience freshness and collect pure milk.
          </p>

          {/* ADDRESS */}
          <div className="mb-6 space-y-1 text-gray-700">
            <p className="font-semibold text-primary">📍 Vrajuna Dairy Farm</p>
            <p>Khasra Number 1893, Khairi Road</p>
            <p>Markhan Grant, Doiwala</p>
            <p>Dehradun, Uttarakhand - 248140</p>
          </div>

          <div className="flex flex-wrap gap-3 mt-4">
          <a
            href="tel:+918826053442"
            className="bg-white border border-primary text-primary px-6 py-3 rounded-lg hover:shadow-lg transition"
          >
           📞 Call Now
          </a>

          <a
            href="https://wa.me/918826053442"
            target="_blank"
            className="bg-primary text-white px-6 py-3 rounded-lg hover:shadow-lg transition"
          >
          💬 WhatsApp
          </a>
          </div>

          {/* VISIT NOTE */}
          <p className="mt-6 text-sm text-gray-600">
            We encourage you to visit our farm and experience our process firsthand.
          </p>
        </motion.div>

        {/* RIGHT SIDE - MAP */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <iframe
            src="https://www.google.com/maps?q=Khasra+Number+1893+Khairi+Road+Markhan+Grant+Doiwala+Dehradun&output=embed"
            className="w-full h-72 rounded-xl shadow-md border"
            loading="lazy"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;