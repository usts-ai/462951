import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import PriceDisplay from '../components/PriceDisplay';
import DrinksTrend from '../components/DrinksTrend';
import PopularItems from '../components/PopularItems';
import OrderSummary from '../components/OrderSummary';
import Footer from '../components/Footer';

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuler un chargement
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        when: "beforeChildren"
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100 }
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-900 text-white">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}
          className="text-4xl font-bold"
        >
          Bar Trading
          <span className="text-blue-400">.</span>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900 text-white">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Tableau de Bord</h1>
          <p className="text-xl text-blue-300">Affichage en temps réel des prix</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <PriceDisplay />
          </motion.div>
          <motion.div variants={itemVariants}>
            <OrderSummary />
          </motion.div>
          <motion.div variants={itemVariants}>
            <DrinksTrend />
          </motion.div>
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <PopularItems />
          </motion.div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
