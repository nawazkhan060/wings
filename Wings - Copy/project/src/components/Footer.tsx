import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Mail, Globe, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Logo and Title */}
          <motion.div
            className="flex items-center justify-center mb-8"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Rocket className="w-10 h-10 mr-4" />
            </motion.div>
            <h3 className="text-3xl font-bold">WishingWings Aerospace</h3>
          </motion.div>
          
          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-32 h-px bg-white mx-auto mb-8"
          />
          
          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-gray-400 mb-8 max-w-3xl mx-auto text-lg leading-relaxed"
          >
            Founded 2025 in Pune, India. Pioneering aerospace innovation for the future of hypersonic flight.
            Revolutionizing travel with Mach 10 turbofan technology.
          </motion.p>

          {/* Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap justify-center gap-8 mb-12"
          >
            <motion.a
              href="mailto:wishingwingsaerospace@gmail.com"
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-300"
              whileHover={{ scale: 1.05, x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Mail className="w-5 h-5" />
              <span>wishingwingsaerospace@gmail.com</span>
            </motion.a>
            
            <motion.a
              href="https://www.wishingwingsaero.com"
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-300"
              whileHover={{ scale: 1.05, x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Globe className="w-5 h-5" />
              <span>www.wishingwingsaero.com</span>
            </motion.a>
            
            <motion.div
              className="flex items-center space-x-2 text-gray-400"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <MapPin className="w-5 h-5" />
              <span>Pune, India</span>
            </motion.div>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mb-8"
          >
            <p className="text-xl font-light text-gray-300 italic">
              "Let’s build the future of hypersonic travel together."
            </p>
          </motion.div>
          
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="border-t border-gray-700 pt-8"
          >
            <p className="text-gray-500 text-sm">
              © 2025 WishingWings Aerospace. All rights reserved. | Pioneering hypersonic innovation.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;