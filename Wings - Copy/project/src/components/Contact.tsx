import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Globe, MapPin, Send, Phone, Clock } from 'lucide-react';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call (replace with real backend later)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! We’ll get back to you soon.');

    // Reset form after submission
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'wishingwingsaerospace@gmail.com',
      link: 'mailto:wishingwingsaerospace@gmail.com',
    },
    {
      icon: Globe,
      label: 'Website',
      value: 'www.wishingwingsaero.com', // ✅ FIXED: Removed trailing spaces
      link: 'https://www.wishingwingsaero.com', // ✅ FIXED: Now clean!
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Pune, India',
      link: null,
    },
    {
      icon: Clock,
      label: 'Founded',
      value: '2025',
      link: null,
    },
  ];

  return (
    <section 
      className="py-32 bg-black text-white relative overflow-hidden" 
      id="contact" // 👈 THIS IS THE TARGET FOR SCROLLING
    >
      {/* Jet Background — High-res, darkened for readability */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{
          backgroundImage: `url('/letsc.jpg')`,
          backgroundPosition: 'center 40%', // Slightly shift up to show jet better
        }}
      />

      {/* Gradient Overlay — Deeper black for contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black/95" />

      {/* Animated Stars — More subtle, fewer but brighter */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(80)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-cyan-200 rounded-full shadow-cyan-300/30 shadow-lg"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 0.5}px`,
              height: `${Math.random() * 2 + 0.5}px`,
            }}
            animate={{
              opacity: [0.1, 0.8, 0.1],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Nebula Effect — Softer, more cosmic */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 400 + 200}px`,
              height: `${Math.random() * 400 + 200}px`,
              background: `radial-gradient(circle, rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 150}, 255, 0.08) 0%, transparent 70%)`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: Math.random() * 25 + 20,
              repeat: Infinity,
              delay: Math.random() * 15,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-400 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto mb-8"
          />
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-light leading-relaxed">
            Ready to be part of the aerospace revolution? 
            Get in touch and join us in shaping the future of flight.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-4xl font-bold mb-12">Get in Touch</h3>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                  className="group"
                >
                  <motion.a
                    href={info.link || undefined}
                    target={info.link ? "_blank" : undefined}
                    rel={info.link ? "noopener noreferrer" : undefined}
                    className={`flex items-center space-x-6 p-6 bg-white/5 backdrop-blur-sm rounded-lg hover:bg-white/10 transition-all duration-300 cursor-pointer ${
                      !info.link ? 'hover:cursor-default' : ''
                    }`}
                    whileHover={{ x: 8, scale: 1.015 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="w-14 h-14 bg-white/10 text-cyan-300 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300 border border-white/20"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6, ease: "linear" }}
                    >
                      <info.icon className="w-7 h-7" />
                    </motion.div>
                    <div>
                      <p className="text-gray-400 text-sm uppercase tracking-wider mb-1 font-medium">
                        {info.label}
                      </p>
                      <span className="text-lg hover:text-cyan-300 transition-colors duration-300">
                        {info.value}
                      </span>
                    </div>
                  </motion.a>
                </motion.div>
              ))}
            </div>

            {/* Additional Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 p-8 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10"
            >
              <h4 className="text-xl font-semibold mb-4 text-cyan-300">Pioneering Aerospace Innovation</h4>
              <p className="text-gray-300 leading-relaxed text-sm">
                Founded in 2025 in Pune, India, WishingWings Aerospace is at the forefront of hypersonic technology development. 
                Join us in revolutionizing the future of flight — where engineering meets the infinite.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Form Background — Glassmorphism with soft glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/2 to-transparent rounded-lg blur-md" />
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10" />

            <form onSubmit={handleSubmit} className="relative z-10 p-8 space-y-8">
              <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-300 bg-clip-text text-transparent">
                Send us a Message
              </h3>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider font-medium">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 focus:border-cyan-400 py-4 px-6 text-white placeholder-gray-400 focus:outline-none transition-all duration-300 rounded-lg backdrop-blur-sm focus:ring-1 focus:ring-cyan-400/50"
                  required
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider font-medium">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 focus:border-cyan-400 py-4 px-6 text-white placeholder-gray-400 focus:outline-none transition-all duration-300 rounded-lg backdrop-blur-sm focus:ring-1 focus:ring-cyan-400/50"
                  required
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider font-medium">
                  Message
                </label>
                <textarea
                  name="message"
                  placeholder="Tell us about your project, partnership, or inquiry..."
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 focus:border-cyan-400 py-4 px-6 text-white placeholder-gray-400 focus:outline-none resize-none transition-all duration-300 rounded-lg backdrop-blur-sm focus:ring-1 focus:ring-cyan-400/50"
                  required
                />
              </motion.div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="group relative bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-10 py-4 font-semibold hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 transform hover:scale-105 flex items-center space-x-3 rounded-lg overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <Send className="w-5 h-5 relative z-10" />
                <span className="relative z-10">{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </motion.button>

              {/* Subtle success indicator */}
              {isSubmitting && (
                <motion.p
                  className="text-xs text-cyan-300 mt-4 text-center animate-pulse"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  Your message is on its way 🚀
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;