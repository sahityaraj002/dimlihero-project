"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaCube,
  FaShoppingCart,
  FaTag,
  FaSearch,
  FaUsers,
  FaUpload,
  FaDownload,
} from "react-icons/fa";

const bubbles = [
  {
    id: 0,
    title: "3D Models",
    desc: "Browse thousands of high-quality 3D models for your projects.",
    icon: <FaCube className="text-indigo-600 w-6 h-6 sm:w-10 sm:h-10" />,
    gradient: "from-white/70 to-indigo-50 dark:from-white/10 dark:to-transparent",
    img: "/_next/static/media/car-model.40128753.avif",
    pos: "-translate-x-[500px] -translate-y-[300px]", // top-left
  },
  {
    id: 1,
    title: "Checkout",
    desc: "Fast and secure payments for your 3D model purchases.",
    icon: <FaShoppingCart className="text-emerald-600 w-6 h-6 sm:w-10 sm:h-10" />,
    gradient: "from-white/70 to-emerald-50 dark:from-white/10 dark:to-transparent",
    pos: "translate-x-[500px] -translate-y-[300px]", // top-right
  },
  {
    id: 2,
    title: "Pricing",
    desc: "Flexible pricing options for creators and businesses.",
    icon: <FaTag className="text-amber-600 w-6 h-6 sm:w-10 sm:h-10" />,
    gradient: "from-white/70 to-amber-50 dark:from-white/10 dark:to-transparent",
    pos: "-translate-x-[550px] -translate-y-[50px]", // mid-left
  },
  {
    id: 3,
    title: "Search",
    desc: "Find exactly what you need with our powerful search tools.",
    icon: <FaSearch className="text-blue-600 w-6 h-6 sm:w-10 sm:h-10" />,
    gradient: "from-white/70 to-blue-50 dark:from-white/10 dark:to-transparent",
    pos: "translate-x-[550px] -translate-y-[50px]", // mid-right
  },
  {
    id: 4,
    title: "Community",
    desc: "Join thousands of 3D artists and designers.",
    icon: <FaUsers className="text-purple-600 w-6 h-6 sm:w-10 sm:h-10" />,
    gradient: "from-white/70 to-purple-50 dark:from-white/10 dark:to-transparent",
    pos: "-translate-x-[400px] translate-y-[220px]", // bottom-left
  },
  {
    id: 5,
    title: "Upload Models",
    desc: "Share your creations and reach thousands of potential buyers.",
    icon: <FaUpload className="text-teal-600 w-6 h-6 sm:w-10 sm:h-10" />,
    gradient: "from-white/70 to-teal-50 dark:from-white/10 dark:to-transparent",
    img: "/_next/static/media/car-model.40128753.avif",
    pos: "translate-x-[400px] translate-y-[220px]", // bottom-right
  },
  {
    id: 6,
    title: "Downloads",
    desc: "Access purchased files anytime, anywhere.",
    icon: <FaDownload className="text-cyan-600 w-6 h-6 sm:w-10 sm:h-10" />,
    gradient: "from-white/70 to-cyan-50 dark:from-white/10 dark:to-transparent",
    pos: "translate-y-[350px]", // very bottom center
  },
];


export default function HeroSection() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [text, setText] = useState("");
  const fullText = "Instant Payouts,\nFull Control, No Limits";

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden z-10 bg-white dark:bg-black">
      {/* Blurry background blobs */}
      <div className="absolute inset-x-0 md:top-10 flex pl-20 py-24 overflow-hidden z-0">
        <span className="bg-[#ef233c] blur-3xl h-72 w-72 lg:h-96 lg:w-96 rounded-full opacity-10 mix-blend-multiply" />
        <span className="-ml-20 bg-[#04868b] blur-3xl h-72 w-72 lg:h-96 lg:w-96 rounded-full mt-40 opacity-10 mix-blend-multiply" />
      </div>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl sm:text-5xl md:text-[3.66em] font-semibold leading-[1.1] tracking-tight pb-6 text-neutral-900 dark:text-neutral-200 min-h-[120px] whitespace-pre">
          {text}
          <span className="animate-pulse">|</span>
        </h1>

        <p className="text-sm sm:text-lg font-medium leading-[1.4] text-[#0000008a] dark:text-neutral-400 max-w-3xl mx-auto mb-8 md:mb-16">
          Your one-stop digital platform for 3D models and digital creations.
          <br className="hidden md:block" />
          Join our community of creators and collectors today.
        </p>

        <a
          href="/search?page=1"
          className="inline-flex items-center justify-center rounded-full transition-colors px-6 py-3 text-base font-medium bg-sky-600 hover:bg-sky-700 text-white dark:bg-transparent dark:border dark:border-neutral-700 dark:hover:bg-neutral-800 w-[15rem] shadow-md"
        >
          Explore all products
        </a>
      </div>

      {/* Floating bubbles */}
      {bubbles.map((b, i) => (
        <motion.div
          key={b.id}
          className={`bubble-item-wrapper absolute top-1/2 left-1/2 ${b.pos}`}
          drag
          dragConstraints={{ left: -800, right: 800, top: -600, bottom: 600 }}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        >
          {/* Bubble circle */}
          <div
            className={`relative rounded-full backdrop-blur-lg shadow-lg p-3 sm:p-4 flex items-center justify-center cursor-grab border border-white/40 dark:border-white/10 bg-gradient-to-r ${b.gradient}`}
          >
            {b.icon}
          </div>

          {/* Hover card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={
              hovered === i
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.95, y: 10 }
            }
            transition={{ duration: 0.3 }}
            className="absolute left-1/2 top-full -translate-x-1/2 mt-2 w-64 rounded-lg shadow-xl bg-white/95 dark:bg-neutral-900 border border-dashed border-indigo-400 p-4 pointer-events-none"
          >
            <h3 className="flex items-center gap-2 text-xs font-medium mb-2">
              {b.icon} {b.title}
            </h3>
            <p className="text-xs text-gray-600 dark:text-neutral-400 leading-relaxed">
              {b.desc}
            </p>
            {b.img && (
              <div className="mt-3 rounded-md overflow-hidden border border-indigo-50 dark:border-neutral-700">
                <img
                  src={b.img}
                  alt={b.title}
                  className="w-full h-24 object-cover"
                />
              </div>
            )}
          </motion.div>
        </motion.div>
      ))}
    </section>
  );
}
