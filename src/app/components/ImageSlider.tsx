"use client";
import { motion } from "framer-motion";

interface ImageSliderProps {
  images: string[];
  currentImage: number;
}

export function ImageSlider({ images, currentImage }: ImageSliderProps) {
  return (
    <section className="relative w-full h-96 md:h-128 overflow-hidden flex justify-center items-end">
      {images.map((img, index) => (
        <motion.img
          key={index}
          src={img}
          alt={`Slide ${index + 1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: currentImage === index ? 1 : 0 }}
          transition={{ duration: 1 }}
          className="absolute w-full h-full object-contain"
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute bg-teal-50/80 backdrop-blur-md px-8 py-6 rounded-t-3xl rounded-b-3xl shadow-sm w-11/12 md:w-1/2 text-center z-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-teal-800">
          Welcome to Our Congregation Portal
        </h2>
      </motion.div>
    </section>
  );
}
