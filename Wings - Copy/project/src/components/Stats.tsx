import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Stats = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { number: '2025', label: 'Founded', suffix: '', description: 'Innovation begins' },
    { number: '90', label: 'Efficiency Gain', suffix: '%', description: 'Performance boost' },
    { number: 'DPIIT', label: 'Recognized', suffix: '', description: 'Start-up India Initiative' },
  ];

  return (
    <section className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col items-center justify-center px-6">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/1.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)`,
            backgroundSize: '100px 100px'
          }}
          animate={{
            backgroundPosition: ['0px 0px', '100px 100px'],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Floating Space Elements */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white rounded-full shadow-lg"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.5, 0.8],
            y: [0, -30, 0],
            x: [0, Math.random() * 40 - 20, 0],
          }}
          transition={{
            duration: Math.random() * 6 + 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Main Content Block — Vertically Centered */}
      <div className="relative z-10 text-center max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
            Breaking Barriers
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-24 h-1 bg-white mx-auto mb-8"
          />
          <p className="text-xl text-gray-300 font-light leading-relaxed">
            Pioneering aerospace innovation from Pune, India, 
            setting new standards for hypersonic travel worldwide.
          </p>
        </motion.div>

        {/* Stats Grid — Centered and Responsive */}
        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              className="text-center group relative"
            >
              {/* Background Glow */}
              <motion.div
                className="absolute inset-0 bg-white/5 rounded-lg blur-xl"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              <div className="relative z-10 p-8">
                <motion.div
                  className="text-6xl md:text-8xl font-bold mb-4 group-hover:scale-110 transition-transform duration-500"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                >
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.8 }}
                  >
                    {stat.number}
                  </motion.span>
                  <span className="text-3xl text-gray-400 ml-1">{stat.suffix}</span>
                </motion.div>

                <motion.p 
                  className="text-lg text-gray-300 uppercase tracking-wider mb-2 font-semibold"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 + 1 }}
                >
                  {stat.label}
                </motion.p>

                <motion.p 
                  className="text-sm text-gray-500 font-light"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 + 1.2 }}
                >
                  {stat.description}
                </motion.p>
              </div>

              {/* Animated Border */}
              <motion.div
                className="absolute inset-0 border border-white/20 rounded-lg"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Floating Elements (keep them as accents) */}
      <motion.div
        className="absolute top-1/4 left-10 w-2 h-2 bg-white rounded-full opacity-60"
        animate={{
          y: [0, -30, 0],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-10 w-1 h-1 bg-white rounded-full opacity-80"
        animate={{
          y: [0, -20, 0],
          x: [0, 15, 0],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
    </section>
  );
};

export default Stats;