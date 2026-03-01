import React from "react";
import { motion } from "framer-motion";
import WhyTrust from "../components/WhyTrust";
import VideoCarousel from "../components/VideoCarousel";
import Gallery from "../components/Gallery";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0 },
};

const Home = () => {
  return (
    <div className="bg-cream text-darkBrown">

      {/* HERO */}
      <section className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* TEXT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.8 }}
          >
            <p className="text-brown mb-2">Fresh from Dehradun</p>

            <h1 className="text-5xl font-bold text-primary mb-6 leading-tight">
              Pure Milk, Rooted in Nature 🥛
            </h1>

            <p className="mb-6 text-lg">
              Experience farm-fresh milk delivered directly from our dairy.
            </p>

            <div className="flex gap-4">
              <a
                href="/about"
                className="bg-primary text-white px-6 py-3 rounded-lg"
              >
                Explore Farm
              </a>

              <a
                href="https://wa.me/918826053442"
                target="_blank"
                className="border border-primary text-primary px-6 py-3 rounded-lg"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* IMAGE */}
          <motion.img
            src="/Cow-Looking-3.jpeg"
            alt="farm"
            className="rounded-2xl shadow-lg w-full h-56 md:h-72 lg:h-80 object-cover mx-auto"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          />

        </div>
      </section>

      {/* WHY TRUST */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <WhyTrust />
      </motion.div>

      {/* SERVICES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-primary mb-12">
            What We Offer
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-cream border rounded-xl"
            >
              <h3 className="text-xl font-semibold mb-3">Daily Delivery</h3>
              <p>Fresh milk delivered every morning.</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-cream border rounded-xl"
            >
              <h3 className="text-xl font-semibold mb-3">Bulk Supply</h3>
              <p>Reliable supply for businesses.</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-cream border rounded-xl"
            >
              <h3 className="text-xl font-semibold mb-3">Subscriptions</h3>
              <p>Offline Monthy Plans.</p>
            </motion.div>

          </div>
        </div>
        </section>

        <section className="py-12 bg-white text-center">
        <h2 className="text-3xl font-bold text-primary mb-6">
            Our Daily Production 🥛
        </h2>

        <p className="text-xl text-gray-700">
            We proudly produce <span className="font-semibold text-primary">100+ Liters of Fresh Milk</span> every day.
        </p>
        </section>
        

      {/* VIDEO CAROUSEL */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <VideoCarousel />
      </motion.div>

      {/* GALLERY */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Gallery />
      </motion.div>

      {/* CTA */}
      <motion.section
        className="py-20 text-center border-t"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-primary mb-4">
          Start Your Fresh Milk Journey 🥛
        </h2>

        <p className="mb-6">
          Contact us today and experience purity.
        </p>

        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          className="bg-primary text-white px-8 py-3 rounded-lg"
        >
          Contact on WhatsApp
        </a>
      </motion.section>

    </div>
  );
};

export default Home;