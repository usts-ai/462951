import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowUp, FaArrowDown, FaEquals } from 'react-icons/fa';

interface Drink {
  id: number;
  name: string;
  basePrice: number;
  currentPrice: number;
  previousPrice: number;
  category: 'Cocktail' | 'Bière' | 'Vin' | 'Soft';
  image: string;
}

const PriceDisplay: React.FC = () => {
  const [drinks, setDrinks] = useState<Drink[]>([]);

  useEffect(() => {
    // Initialiser les boissons avec des prix de base
    const initialDrinks: Drink[] = [
      {
        id: 1,
        name: 'Mojito',
        basePrice: 8.50,
        currentPrice: 8.50,
        previousPrice: 8.50,
        category: 'Cocktail',
        image: 'https://images.pexels.com/photos/4051221/pexels-photo-4051221.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        id: 2,
        name: 'IPA Locale',
        basePrice: 6.00,
        currentPrice: 6.00,
        previousPrice: 6.00,
        category: 'Bière',
        image: 'https://images.pexels.com/photos/5530171/pexels-photo-5530171.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        id: 3,
        name: 'Gin Tonic',
        basePrice: 9.00,
        currentPrice: 9.00,
        previousPrice: 9.00,
        category: 'Cocktail',
        image: 'https://images.pexels.com/photos/2480828/pexels-photo-2480828.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        id: 4,
        name: 'Verre de Bordeaux',
        basePrice: 7.50,
        currentPrice: 7.50,
        previousPrice: 7.50,
        category: 'Vin',
        image: 'https://images.pexels.com/photos/2912108/pexels-photo-2912108.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        id: 5,
        name: 'Moscow Mule',
        basePrice: 9.50,
        currentPrice: 9.50,
        previousPrice: 9.50,
        category: 'Cocktail',
        image: 'https://images.pexels.com/photos/2531188/pexels-photo-2531188.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        id: 6,
        name: 'Limonade Maison',
        basePrice: 4.50,
        currentPrice: 4.50,
        previousPrice: 4.50,
        category: 'Soft',
        image: 'https://images.pexels.com/photos/2109099/pexels-photo-2109099.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      }
    ];
    
    setDrinks(initialDrinks);

    // Mettre à jour les prix aléatoirement toutes les 5 secondes
    const interval = setInterval(() => {
      setDrinks(prevDrinks => 
        prevDrinks.map(drink => {
          const previousPrice = drink.currentPrice;
          // Variation aléatoire entre -15% et +15% du prix de base
          const variation = (Math.random() * 0.3) - 0.15;
          const newPrice = Math.max(
            drink.basePrice * 0.7,
            Math.min(drink.basePrice * 1.3, drink.basePrice * (1 + variation))
          );
          
          return {
            ...drink,
            previousPrice,
            currentPrice: parseFloat(newPrice.toFixed(2))
          };
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getPriceChangeIcon = (current: number, previous: number) => {
    if (current > previous) {
      return <FaArrowUp className="text-red-500" />;
    } else if (current < previous) {
      return <FaArrowDown className="text-green-500" />;
    }
    return <FaEquals className="text-gray-400" />;
  };

  const getPriceChangeClass = (current: number, previous: number) => {
    if (current > previous) {
      return "text-red-500";
    } else if (current < previous) {
      return "text-green-500";
    }
    return "text-gray-400";
  };

  return (
    <motion.div 
      className="bg-gray-800/60 backdrop-blur-md rounded-xl p-6 shadow-2xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Prix en Temps Réel</h2>
        <div className="text-sm px-3 py-1 bg-blue-600/30 text-blue-300 rounded-full">
          Mise à jour toutes les 5s
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {drinks.map((drink) => (
          <motion.div
            key={drink.id}
            className="bg-gray-700/50 rounded-lg overflow-hidden shadow-lg"
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="relative h-40">
              <img 
                src={drink.image} 
                alt={drink.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-gray-900/80 text-xs px-2 py-1 rounded-full">
                {drink.category}
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-lg">{drink.name}</h3>
                <motion.div 
                  className={`font-mono text-lg font-bold ${getPriceChangeClass(drink.currentPrice, drink.previousPrice)}`}
                  key={drink.currentPrice}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  {drink.currentPrice.toFixed(2)} €
                </motion.div>
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>Prix de base: {drink.basePrice.toFixed(2)} €</span>
                <div className="flex items-center space-x-1">
                  {getPriceChangeIcon(drink.currentPrice, drink.previousPrice)}
                  <span>
                    {Math.abs(drink.currentPrice - drink.previousPrice).toFixed(2)} €
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PriceDisplay;
