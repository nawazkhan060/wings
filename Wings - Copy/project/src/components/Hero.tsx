import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Zap, Globe, Rocket } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gray-900 text-white relative overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        src="/bgg.mp4"
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 via-gray-900/40 to-gray-900/95" style={{ zIndex: 2 }} />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-transparent to-gray-900/70" style={{ zIndex: 2 }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" style={{ zIndex: 2 }} />

      <div className="container mx-auto px-6 text-center relative" style={{ zIndex: 4 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="relative inline-block">
            {/* Your Custom Logo */}
            <motion.div
              className="absolute inset-0 bg-white/10 rounded-full blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.img
              src="/inverted-image-removebg-preview.png"
              alt="Wishing Wings Aerospace Logo"
              className="relative mx-auto mb-6 w-20 h-20 md:w-24 md:h-24 object-contain"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-8"
        >
          <h1 className="text-7xl md:text-9xl font-bold mb-4 leading-none tracking-tight">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Wishing
            </motion.span>
            <motion.span
              className="inline-block text-gray-300 ml-4"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Wings
            </motion.span>
          </h1>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-2xl md:text-3xl font-light tracking-[0.3em] text-gray-400 mb-8"
          >
            AEROSPACE
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mb-12"
        >
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-5xl mx-auto leading-relaxed font-light">
            Revolutionizing hypersonic travel with the world's first{' '}
            <motion.span 
              className="text-white font-semibold relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              Mach 10 turbofan jet engine
              <motion.div
                className="absolute bottom-0 left-0 w-full h-0.5 bg-white"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
              />
            </motion.span>
          </p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="flex flex-wrap justify-center gap-8 text-sm text-gray-400 mb-12"
          >
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span>AI-Driven Design</span>
            </div>
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4" />
              <span>Advanced Materials</span>
            </div>
            <div className="flex items-center space-x-2">
              <Rocket className="w-4 h-4" />
              <span>3D Manufacturing</span>
            </div>
          </motion.div>
        </motion.div>

        {/* ✅ FIXED BUTTON — SCROLLS TO TECHNOLOGY SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center mb-20"
        >
          {/* Explore Technology Button — Smooth Scroll to #technology */}
          <motion.button
            className="group relative bg-white text-black px-10 py-4 font-semibold overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              const element = document.getElementById('technology');
              if (element) {
                element.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }
            }}
          >
            <motion.div
              className="absolute inset-0 bg-gray-200"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10">Explore Technology</span>
          </motion.button>

          {/* Contact Us Button — Still goes to /contact */}
         {/* Contact Us Button — Scrolls to #contact */}
<motion.button
  className="group relative border border-white text-white px-10 py-4 font-semibold overflow-hidden"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.2 }}
  onClick={() => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }}
>
  <motion.div
    className="absolute inset-0 bg-white"
    initial={{ x: '-100%' }}
    whileHover={{ x: 0 }}
    transition={{ duration: 0.3 }}
  />
  <span className="relative z-10 group-hover:text-black transition-colors duration-300">Contact Us</span>
</motion.button>
        </motion.div>
        {/* Down Arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="cursor-pointer"
          >
            <ChevronDown className="w-8 h-8 text-gray-400 hover:text-white transition-colors duration-300" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;