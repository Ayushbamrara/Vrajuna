import { motion } from "framer-motion";

const team = [
  {
    name: "Gaurav Jugran",
    role: "Co-Founder",
    img: "/Co-founderGaurav.jpeg",
    phone: "8826053442",
  },
  {
    name: "Tushar",
    role: "Co-Founder",
    img: "/Co-FounderTushar.jpeg",
    phone: "+91-XXXXXXXXXX",
  },
  {
    name: "Arvind",
    role: "Farm Manager",
    img: "/ManagerSonu.png",
    phone: "9045334623",
  },
];

const Team = () => {
  return (
    <section className="py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold text-primary mb-12">
          Meet Our Team 👨‍🌾
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {team.map((member, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
            >

              {/* IMAGE */}
              <div className="flex justify-center mt-6">
              <img
                src={member.img}
                alt={member.name}
                className="w-28 h-28 md:w-32 md:h-32 object-contain rounded-full bg-gray-100"
              />
              </div>

              {/* DETAILS */}
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-primary">
                  {member.name}
                </h3>

                <p className="text-sm text-gray-600 mb-3">
                  {member.role}
                </p>

                {/* CONTACT */}
                <a
                  href={`https://wa.me/${member.phone}`}
                  target="_blank"
                  className="text-sm bg-primary text-white px-4 py-2 rounded-lg inline-block"
                >
                  Contact
                </a>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Team;