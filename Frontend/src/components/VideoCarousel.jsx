import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import { useRef } from "react";



const videos = [
    {
        src : "/Full-Farm.mp4",
        title: "Vrajuna Farm Environment"  ,
        desc: "We maintain a stress-free and hygienic environment where our cows are nurtured with care and quality feed."
    } ,
    {
        src : "/Cow-Milking-Video.mp4",
        title: "Hygienic Milking Process"  ,
        desc: "We use modern and hygienic milking techniques to ensure every drop of milk is clean, safe, and untouched by human hands."
    },
    {
        src : "/Full-Farm.mp4",
        title: "Vrajuna Farm Environment"  ,
        desc: "We maintain a stress-free and hygienic environment where our cows are nurtured with care and quality feed."
    },
    {
        src : "/Cow-Milking-Video.mp4",
        title: "Hygienic Milking Process"  ,
        desc: "We use modern and hygienic milking techniques to ensure every drop of milk is clean, safe, and untouched by human hands."
    },

];

const VideoCarousel = () => {
  const swiperRef = useRef(null);
  return (
    <section className="py-20 bg-cream">
      <h2 className="text-3xl font-bold text-primary text-center mb-10">
        Our Farm in Action 🎥
      </h2>

      <div className="max-w-6xl mx-auto px-6">

        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={1.2}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2 },
          }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >

          {videos.map((video, index) => (
            <SwiperSlide key={index}>
              
              <motion.div
                initial={{ scale: 0.9, opacity: 0.7 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="p-2"
              >
                <div className="w-full aspect-video overflow-hidden rounded-xl shadow-xl">
                <motion.video
                 whileHover={{ scale: 1.05 }}
                 transition={{ duration: 0.3 }}
                 controls
                 muted
                 loop
                 playsInline
                 className="w-full h-full object-cover"

                    onPlay={() => {
                      swiperRef.current?.autoplay.stop();
                    }}

                    onPause={() => {
                        swiperRef.current?.autoplay.start();
                    }}

                    onMouseEnter={(e) => {
                        e.currentTarget.play();
                    }}

                    onMouseLeave={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 0;
                    }}
                    >
                    <source src={video.src} type="video/mp4" />
                    </motion.video>
                </div>
                <div className="p-4 text-left">
                    <h3 className="text-lg font-semibold text-primary">
                     {video.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                        {video.desc}
                    </p>
                </div>
              </motion.div>

            </SwiperSlide>
          ))}

        </Swiper>

      </div>
    </section>
  );
};

export default VideoCarousel;