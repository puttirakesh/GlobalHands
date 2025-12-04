"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Heart, MessageCircle, Share2, Globe } from "lucide-react";
import { useState } from "react";

// Your 24 beautiful images
const galleryImages = [
  { id: 1,  url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", likes: 124, comments: 12, country: "Spain" },
  { id: 2,  url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80", likes: 89,  comments: 8,  country: "Japan" },
  { id: 3,  url: "https://images.unsplash.com/photo-1504754524776-269eedf19ef2?w=800&q=80", likes: 201, comments: 31, country: "Italy" },
  { id: 4,  url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80", likes: 156, comments: 22, country: "Thailand" },
  { id: 5,  url: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80", likes: 178, comments: 19, country: "France" },
  { id: 6,  url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", likes: 95,  comments: 14, country: "USA" },
  { id: 7,  url: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80", likes: 210, comments: 28, country: "Brazil" },
  { id: 8,  url: "https://images.unsplash.com/photo-1578662996442-48f60103fcbf?w=800&q=80", likes: 134, comments: 17, country: "India" },
  { id: 9,  url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80", likes: 312, comments: 45, country: "Iceland" },
  { id: 10, url: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80", likes: 267, comments: 38, country: "Greece" },
  { id: 11, url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80", likes: 189, comments: 25, country: "Morocco" },
  { id: 12, url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80", likes: 143, comments: 20, country: "Vietnam" },
  { id: 13, url: "https://images.unsplash.com/photo-1519985176271-5f5c1b2e3c51?w=800&q=80", likes: 298, comments: 52, country: "Mexico" },
  { id: 14, url: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=800&q=80", likes: 176, comments: 21, country: "Canada" },
  { id: 15, url: "https://images.unsplash.com/photo-1551918120-9739cb39b586?w=800&q=80", likes: 221, comments: 33, country: "Portugal" },
  { id: 16, url: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&q=80", likes: 195, comments: 29, country: "New Zealand" },
  { id: 17, url: "https://images.unsplash.com/photo-1540206395-68808572332f?w=800&q=80", likes: 167, comments: 18, country: "Norway" },
  { id: 18, url: "https://images.unsplash.com/photo-1524498250077-390f9e378fc0?w=800&q=80", likes: 254, comments: 41, country: "South Africa" },
  { id: 19, url: "https://images.unsplash.com/photo-1519046905343-1c81e60ba69a?w=800&q=80", likes: 182, comments: 26, country: "Croatia" },
  { id: 20, url: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80", likes: 305, comments: 49, country: "Australia" },
  { id: 21, url: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=800&q=80", likes: 148, comments: 15, country: "Indonesia" },
  { id: 22, url: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80", likes: 273, comments: 37, country: "Peru" },
  { id: 23, url: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80", likes: 199, comments: 30, country: "Switzerland" },
  { id: 24, url: "https://images.unsplash.com/photo-1559826424-2e7e3c4b94ac?w=800&q=80", likes: 236, comments: 34, country: "Scotland" },
];

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: "easeInOut" },
  },
};

export default function GalleryPage() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: "-50px",
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-indigo-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-5xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-purple-600 via-pink-600 to-indigo-600 mb-6">
            Global Gallery
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Moments that connect us. Stories from volunteers and communities worldwide.
          </p>
        </motion.div>

        {/* Floating Globes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0.05, 0.15, 0.05],
                scale: [1, 1.3, 1],
                x: Math.sin(i) * 100,
                y: Math.cos(i) * 100,
              }}
              transition={{ 
                duration: 20 + i * 2,
                repeat: Infinity,
                ease: [0, 0, 1, 1]
              }}
              className="absolute text-purple-400"
              style={{
                top: `${10 + i * 12}%`,
                left: i % 2 === 0 ? `${10 + i * 15}%` : "auto",
                right: i % 2 === 1 ? `${10 + i * 10}%` : "auto",
              }}
            >
              <Globe className="w-32 h-32 md:w-48 md:h-48" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section ref={ref} className="container mx-auto px-6 pb-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {galleryImages.map((image) => (
            <GalleryCard key={image.id} {...image} />
          ))}
        </motion.div>
      </section>
    </div>
  );
}

// Gallery Card Component
function GalleryCard({ url, likes, comments, country }: { url: string; likes: number; comments: number; country: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={item}
      whileHover={{ y: -12, scale: 1.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-3xl shadow-2xl bg-white/70 backdrop-blur-sm cursor-pointer transition-all duration-500"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={url}
          alt={`Volunteer moment in ${country}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Dark Overlay on Hover */}
        <div
          className={`absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-transparent transition-opacity duration-500 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Content on Hover */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 30 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-0 left-0 right-0 p-6 text-white"
        >
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-6 h-6" />
            <span className="text-lg font-bold">{country}</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-pink-400 fill-pink-400" />
              <span className="font-bold text-lg">{likes}</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-6 h-6" />
              <span className="font-bold text-lg">{comments}</span>
            </div>
            <Share2 className="w-6 h-6 ml-auto" />
          </div>
        </motion.div>
      </div>

      {/* Glow effect */}
      <div className="absolute inset-0 rounded-3xl ring-4 ring-purple-400/0 group-hover:ring-purple-400/30 transition-all duration-500 pointer-events-none" />
    </motion.div>
  );
}