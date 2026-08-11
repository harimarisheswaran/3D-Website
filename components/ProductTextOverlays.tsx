"use client";

import { motion } from "framer-motion";

const sections = [
  {
    left: "Hear elegance.",
    right: ["Crafted sound meets timeless design.", "Luxury begins with experience."],
  },
  {
    left: "Move differently.",
    right: ["Materials shift.", "Engineering evolves.", "Every detail transforms."],
  },
  {
    left: "Beyond audio.",
    right: ["Form collapses.", "Precision emerges.", "Sound becomes time."],
  },
  {
    left: "AURA.",
    right: ["A statement of engineered luxury.", "Built for those who measure moments."],
  },
  {
    left: "Built to endure.",
    right: ["Titanium construction.", "Mechanical precision.", "Timeless craftsmanship."],
  },
  {
    left: "Wear momentum.",
    right: ["Experience luxury in motion.", "Own AURA."],
    cta: true,
  },
];

export default function ProductTextOverlays() {
  return (
    <div className="w-full flex flex-col">
      {sections.map((section, index) => (
        <section
          key={index}
          className="h-screen w-full flex items-center justify-center px-6 md:px-20 pointer-events-none"
        >
          <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 items-center">
            
            {/* Left Headline */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-20%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-2xl">
                {section.left}
              </h2>
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-20%" }}
              transition={{ duration: 0.8, ease: "easeOut", staggerChildren: 0.2 }}
              className="flex flex-col space-y-4 pointer-events-auto"
            >
              {section.right.map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-20%" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="text-base md:text-lg lg:text-xl text-white/80 font-light tracking-wide"
                >
                  {text}
                </motion.p>
              ))}

              {section.cta && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="pt-8"
                >
                  <button className="bg-white text-black px-8 py-3 rounded-full text-base font-bold tracking-widest hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] transition-all duration-300 transform hover:scale-105 pointer-events-auto">
                    PRE-ORDER NOW
                  </button>
                </motion.div>
              )}
            </motion.div>

          </div>
        </section>
      ))}
    </div>
  );
}
