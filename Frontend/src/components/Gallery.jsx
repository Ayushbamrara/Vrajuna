import { useState } from "react";
import { motion } from "framer-motion";

const images = [
    { 
        src : "/Cow-Feeding.jpeg",
        title : "Natural Cow Feeding",
    } , 
    {
        src : "/Cow-looking.jpeg" ,
        title : "Healthy Farm Environment",
    } ,
    {
        src : "/FullFarm.jpeg",
        title : "Fresh Dairy Production"
    } ,
    {
        src : "/Storage.jpeg",
        title : "Natural Feed Storage"
    }
];

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section className="py-20 bg-white">
      <h2 className="text-3xl font-bold text-primary text-center mb-10">
        Our Farm Gallery 📸
      </h2>

      {/* GRID */}
      <div className="max-w-3xl md:max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">

        {images.map((img, index) => (
        <motion.div
            key={index}
            className="relative overflow-hidden rounded-xl group cursor-pointer"
            whileHover={{ scale: 1.03 }}
            onClick={() => setSelectedImg(img.src)}
        >

             {/* IMAGE */}
        <img
         src={img.src}
         className="w-full aspect-square object-cover transition duration-300"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition duration-300"></div>

        {/* TEXT */}
        <div className="absolute bottom-0 left-0 w-full p-2 sm:p-3 bg-black/60">
          <h3 className="text-white text-xs sm:text-sm font-medium text-center">
           {img.title}
          </h3>
        </div>

        </motion.div>
        ))}

      </div>

      {/* LIGHTBOX */}
      {selectedImg && (
        <motion.div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >

          {/* CLOSE BUTTON */}
          <button
            className="absolute top-6 right-6 text-white text-3xl"
            onClick={() => setSelectedImg(null)}
          >
            ✕
          </button>

          {/* IMAGE */}
          <motion.img
            src={selectedImg}
            className="max-w-[90%] max-h-[80%] rounded-xl"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          />

        </motion.div>
      )}
    </section>
  );
};

export default Gallery;