import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Technology = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      title: 'Hypersonic Jet Engines',
      description: 'Mach 5–10 Turbofan & Hybrid-Cycle Engines – Proprietary propulsion systems engineered for commercial and defense applications, combining adaptive cycle technology with cutting-edge aerothermal design.',
      image: '/enignew.PNG'
    },
    {
      title: 'UAV & UCAV Platforms',
      description: 'Fully autonomous unmanned aerial vehicles designed for high endurance, extreme speed, and precision strike missions across contested environments.',
      image: '/ucavs.PNG'
    },
    {
      title: 'Metal Additive Manufacturing',
      description: 'In-house Wire Arc Additive Manufacturing (WAAM) for large-scale, aerospace-grade titanium and nickel alloy components with sub-micron tolerances.',
      image: '/ADDITIVEMANU.jpg'
    },
    {
      title: 'Advanced Aerospace Components',
      description: 'Next-gen topology-optimized composites and lattice structures delivering unmatched strength-to-weight ratios for hypersonic airframes.',
      image: '/SETT.jpg'
    },
    {
      title: 'R&D Partnership Programs',
      description: 'Collaborative innovation labs with global aerospace leaders to accelerate Mach 10 turbofan development and thermal management breakthroughs.',
      image: '/partnership.PNG'
    },
    {
      title: 'Engineering Services',
      description: 'Self-healing smart composites and adaptive structures that dynamically respond to flight loads, temperature gradients, and structural stress.',
      image: '/cfd.PNG'
    },
  ];

  return (
    <section 
      id="technology" // 👈 CRITICAL: This is what the Hero button scrolls to!
      className="py-28 bg-[#0c0d10] text-white relative overflow-hidden"
    >
      {/* Animated Turbine Backdrop - Subtle, deep, cinematic */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/163658/machinery-macro-metal-industrial-163658.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
        animate={{
          scale: [1, 1.01, 1],
          rotate: [0, 0.3, 0],
          x: [0, 1, 0],
          y: [0, -0.5, 0],
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Floating Particle Overlay — Extremely subtle (6 dots) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-cyan-400 rounded-full blur-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              y: [-5, 5, -5],
              x: [2, -2, 2],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-400 bg-clip-text text-transparent">
            MISSIONS & TECHNOLOGY
          </h2>
          <p className="text-gray-300 max-w-4xl mx-auto font-light text-lg leading-relaxed">
            A choreography of innovation — forged in extremes, perfected for the future.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 16px 40px rgba(0, 212, 255, 0.08)",
                zIndex: 10,
              }}
              whileTap={{ scale: 0.99 }}
              className="group relative overflow-hidden rounded-3xl bg-gray-900/50 backdrop-blur-md border border-gray-700/30 hover:border-cyan-500/20 cursor-pointer transition-all duration-500 transform-gpu"
            >
              {/* Image Container with Gentle Parallax */}
              <div className="h-64 md:h-72 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-800 group-hover:scale-105"
                  style={{ transformOrigin: 'center' }}
                />
              </div>

              {/* Content Card — Cleaner, Softer Background */}
              <div className="p-7 pt-6 pb-8 bg-gray-900/40 text-gray-100 relative z-10">
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-white tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  {feature.description}
                </p>

                {/* Subtle Bottom Accent Line — Elegant & Minimal */}
                <motion.div
                  className="mt-6 h-0.5 w-0 bg-cyan-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={inView ? { width: "30%" } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative Bottom Wave Divider — Simplified */}
        <div className="mt-16 flex justify-center">
          <svg
            width="160"
            height="12"
            viewBox="0 0 160 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-gray-800 opacity-20"
          >
            <path
              d="M0 6C20 6 40 0 80 0C120 0 140 6 160 6V12H0V6Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Technology;