import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 1,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 w-full h-screen bg-[#09090B] z-[100000] flex items-center justify-center"
        >
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(83,65,197,0.12),transparent_50%)]" />

          {/* Logo Container */}
          <motion.div
            exit={{
              opacity: 0,
              scale: 0.96,
              y: -12,
            }}
            transition={{
              duration: 0.4,
              ease: "easeOut",
            }}
            className="relative text-4xl md:text-6xl font-bold tracking-tight"
          >
            {/* Background Text */}
            <div className="text-white/10">
              Thirumalaivasan
              <span className="text-[#5341C5]/20">
                .
              </span>
            </div>

            {/* Fill Animation */}
            <motion.div
              className="absolute top-0 left-0 text-white overflow-hidden whitespace-nowrap"
              initial={{
                clipPath: "inset(100% 0 0 0)",
              }}
              animate={{
                clipPath: "inset(0% 0 0 0)",
              }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
                delay: 0.2,
              }}
            >
              Thirumalaivasan
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-center text-sm md:text-base text-zinc-500 mt-4 tracking-wide"
            >
              Software Engineer · Full Stack Developer
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;