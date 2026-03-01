import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="bg-cream text-darkBrown pt-24">

      {/* HERO */}
      <section className="py-16 text-center">
        <motion.h1
          className="text-4xl font-bold text-primary mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          About Vrajuna 🌿
        </motion.h1>

        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          Bringing you pure, natural milk directly from our farm in Dehradun.
        </p>
      </section>

      {/* STORY */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <motion.img
            src="/FullFarm.jpeg"
            className="rounded-2xl shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-3xl font-semibold text-primary mb-4">
              Our Story
            </h2>

            <p className="mb-4 text-gray-600">
              Vrajuna was started with a simple vision — to provide pure,
              chemical-free milk directly from the farm.
            </p>

            <p className="text-gray-600">
              In a world where quality is often compromised, we chose to stay
              rooted in tradition, transparency, and care for our animals.
            </p>
          </motion.div>

        </div>
      </section>

        <section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <h2 className="text-3xl font-bold text-primary mb-12">
      Our Vision & Mission 🌿
    </h2>

    <div className="grid md:grid-cols-3 gap-10">

      {/* VISION */}
      <div className="p-6 bg-cream rounded-xl shadow-md hover:shadow-xl transition">
        <h3 className="text-xl font-semibold mb-3">🌍 Our Vision</h3>
        <p className="text-gray-600">
          To become a trusted source of pure and natural dairy products while promoting transparency and sustainable farming.
        </p>
      </div>

      {/* MISSION */}
      <div className="p-6 bg-cream rounded-xl shadow-md hover:shadow-xl transition">
        <h3 className="text-xl font-semibold mb-3">🎯 Our Mission</h3>
        <p className="text-gray-600">
          To deliver high-quality milk directly from our farm while ensuring hygiene, animal care, and customer trust.
        </p>
      </div>

      {/* VALUES */}
      <div className="p-6 bg-cream rounded-xl shadow-md hover:shadow-xl transition">
        <h3 className="text-xl font-semibold mb-3">💚 Our Values</h3>
        <p className="text-gray-600">
          We believe in honesty, quality, and sustainability — ensuring every drop of milk reflects our commitment.
        </p>
      </div>

    </div>

  </div>
</section>

      {/* PHILOSOPHY */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-primary mb-12">
            Why We Are Different
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="p-6 bg-cream rounded-xl hover:shadow-xl transition shadow-md">
              <h3 className="font-semibold mb-2">🌿 Natural Feeding</h3>
              <p>Cows are fed with natural and healthy feed.</p>
            </div>

            <div className="p-6 bg-cream rounded-xl hover:shadow-xl transition shadow-md">
              <h3 className="font-semibold mb-2">🧼 Hygiene First</h3>
              <p>Modern milking ensures cleanliness and safety.</p>
            </div>

            <div className="p-6 bg-cream rounded-xl hover:shadow-xl transition shadow-md">
              <h3 className="font-semibold mb-2">📍 Direct From Farm</h3>
              <p>No middlemen, full transparency.</p>
            </div>

          </div>

        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-primary mb-10">
            From Farm to You 🥛
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600">
            Our process ensures that every drop of milk is handled with care —
            from feeding the cows to hygienic milking and storage.
          </p>

        </div>
      </section>

    </div>
  );
};

export default About;