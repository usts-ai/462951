import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const hoverEffect = {
    scale: 1.1,
    transition: {
      type: "spring" as const,
      stiffness: 300
    }
  };

  return (
    <motion.footer 
      className="bg-gray-900/95 mt-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="container mx-auto px-4 pt-12 pb-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8"
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn}>
            <h3 className="text-xl font-bold mb-4 text-white flex items-center">
              <span className="mr-2">Bar</span>
              <span className="text-blue-400">Trading</span>
            </h3>
            <p className="text-gray-400 mb-4">
              Une expérience unique de bar où les prix des boissons varient en temps réel comme sur un marché boursier.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                href="#" 
                className="text-blue-400 hover:text-white transition-colors"
                whileHover={hoverEffect}
              >
                <FaFacebook size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                className="text-blue-400 hover:text-white transition-colors"
                whileHover={hoverEffect}
              >
                <FaInstagram size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                className="text-blue-400 hover:text-white transition-colors"
                whileHover={hoverEffect}
              >
                <FaTwitter size={20} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div variants={fadeIn}>
            <h3 className="text-xl font-bold mb-4 text-white">Menu Rapide</h3>
            <ul className="space-y-2">
              {['Accueil', 'Notre carte', 'Événements', 'Réservations', 'À propos'].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeIn}>
            <h3 className="text-xl font-bold mb-4 text-white">Contactez-nous</h3>
            <div className="space-y-3">
              <p className="text-gray-400 flex items-start">
                <FaMapMarkerAlt className="mr-2 mt-1 text-blue-400 flex-shrink-0" />
                <span>10 Rue de la Bourse, 75002 Paris</span>
              </p>
              <p className="text-gray-400 flex items-center">
                <FaPhone className="mr-2 text-blue-400 flex-shrink-0" />
                <span>+33 1 45 67 89 10</span>
              </p>
              <p className="text-gray-400 flex items-center">
                <FaEnvelope className="mr-2 text-blue-400 flex-shrink-0" />
                <span>contact@bartrading.fr</span>
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="pt-6 mt-6 border-t border-gray-800 text-center text-gray-500 text-sm"
          variants={fadeIn}
        >
          <p>© {currentYear} BarTrading - Tous droits réservés</p>
          <p className="mt-2">
            <a href="#" className="hover:text-blue-400 transition-colors">Mentions légales</a>
            {' '}&bull;{' '}
            <a href="#" className="hover:text-blue-400 transition-colors">Politique de confidentialité</a>
            {' '}&bull;{' '}
            <a href="#" className="hover:text-blue-400 transition-colors">CGV</a>
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
