import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaFire } from 'react-icons/fa';

interface PopularItem {
  id: number;
  name: string;
  price: number;
  orders: number;
  rating: number;
  image: string;
  type: 'boisson' | 'nourriture';
}

const PopularItems: React.FC = () => {
  const items: PopularItem[] = [
    {
      id: 1,
      name: 'Planche Mixte',
      price: 16.50,
      orders: 124,
      rating: 4.8,
      image: 'https://images.pexels.com/photos/6941001/pexels-photo-6941001.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      type: 'nourriture'
    },
    {
      id: 2,
      name: 'Burger Trading',
      price: 18.90,
      orders: 98,
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      type: 'nourriture'
    },
    {
      id: 3,
      name: 'Spritz Original',
      price: 9.50,
      orders: 187,
      rating: 4.9,
      image: 'https://images.pexels.com/photos/5947096/pexels-photo-5947096.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      type: 'boisson'
    },
    {
      id: 4,
      name: 'Nachos Suprêmes',
      price: 14.90,
      orders: 76,
      rating: 4.5,
      image: 'https://images.pexels.com/photos/1108775/pexels-photo-1108775.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      type: 'nourriture'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring" as const, stiffness: 100 }
    }
  };

  return (
    <motion.div 
      className="bg-gray-800/60 backdrop-blur-md rounded-xl p-6 shadow-2xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold flex items-center">
          <FaFire className="text-orange-400 mr-2" /> 
          Les Plus Populaires
        </h2>
        <div className="text-sm px-3 py-1 bg-orange-600/30 text-orange-300 rounded-full">
          Top ventes
        </div>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {items.map(item => (
          <motion.div 
            key={item.id}
            className="bg-gray-700/50 rounded-lg overflow-hidden flex"
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="w-1/3 h-auto">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 w-2/3">
              <div className="flex justify-between">
                <h3 className="font-bold">{item.name}</h3>
                <span className="font-mono font-bold text-yellow-400">{item.price.toFixed(2)} €</span>
              </div>
              <div className="mt-2 text-sm text-gray-400">
                {item.type === 'boisson' ? 'Boisson' : 'Restauration'}
              </div>
              <div className="mt-2 flex justify-between items-center">
                <div className="flex items-center">
                  <FaStar className="text-yellow-400 mr-1" />
                  <span className="text-sm">{item.rating}/5</span>
                </div>
                <div className="text-xs text-blue-300">
                  {item.orders} commandes
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default PopularItems;
