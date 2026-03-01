import { motion } from "framer-motion";

const services = [
  {
    title: "Fresh Milk",
    desc: "Pure and natural milk directly from our farm, ensuring freshness and quality.",
    icon: "🥛",
    available: true,
  },
  {
    title: "Desi Ghee",
    desc: "Rich and aromatic ghee made from traditional methods.",
    icon: "🧈",
    available: false,
  },
  {
    title: "Curd",
    desc: "Fresh and healthy curd prepared naturally from farm milk.",
    icon: "🍶",
    available: false,
  },
  {
    title: "Lassi",
    desc: "Refreshing and nutritious drink made from pure curd.",
    icon: "🥤",
    available: false,
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold text-primary mb-12">
          Our Products 🥛
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {services.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: item.available ? 1.05 : 1 }}
              className={`p-6 rounded-2xl shadow-md transition 
                ${item.available 
                  ? "bg-white hover:shadow-xl cursor-pointer" 
                  : "bg-gray-100 opacity-70 cursor-not-allowed"}`}
            >

              <div className="text-4xl mb-3">{item.icon}</div>

              <h3 className="text-lg font-semibold mb-2 text-primary">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 mb-3">
                {item.desc}
              </p>

              {/* STATUS */}
              {item.available ? (
                <span className="text-green-600 text-sm font-medium">
                  Available Now
                </span>
              ) : (
                <span className="text-gray-500 text-sm font-medium">
                  Coming Soon
                </span>
              )}

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Services;