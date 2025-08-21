import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaPrint, FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const OrderSummary: React.FC = () => {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([
    { id: 1, name: 'Moscow Mule', price: 9.50, quantity: 2 },
    { id: 2, name: 'Planche Mixte', price: 16.50, quantity: 1 }
  ]);

  const updateQuantity = (id: number, change: number) => {
    setOrderItems(prevItems => 
      prevItems.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(1, item.quantity + change) } 
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setOrderItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const total = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  const [isPrinting, setIsPrinting] = useState(false);

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => setIsPrinting(false), 2000);
  };

  return (
    <motion.div 
      className="bg-gray-800/60 backdrop-blur-md rounded-xl p-6 shadow-2xl h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl md:text-2xl font-bold flex items-center">
          <FaShoppingCart className="text-blue-400 mr-2" /> 
          Commande en cours
        </h2>
        <div className="text-xs px-2 py-1 bg-blue-600/30 text-blue-300 rounded-full">
          Table #5
        </div>
      </div>

      <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2 mb-4">
        {orderItems.map(item => (
          <motion.div 
            key={item.id}
            className="bg-gray-700/50 p-3 rounded-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            layout
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{item.name}</span>
              <span className="font-mono">{item.price.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-7 h-7 bg-gray-600/50 rounded-full flex items-center justify-center"
                  onClick={() => updateQuantity(item.id, -1)}
                >
                  <FaMinus size={10} />
                </motion.button>
                <span className="text-center w-6">{item.quantity}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-7 h-7 bg-blue-600/50 rounded-full flex items-center justify-center"
                  onClick={() => updateQuantity(item.id, 1)}
                >
                  <FaPlus size={10} />
                </motion.button>
              </div>
              <div className="flex items-center space-x-3">
                <span className="font-mono font-bold">
                  {(item.price * item.quantity).toFixed(2)} €
                </span>
                <motion.button
                  whileHover={{ scale: 1.1, color: '#f56565' }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-red-400 transition-colors"
                  onClick={() => removeItem(item.id)}
                >
                  <FaTrash size={14} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="pt-4 border-t border-gray-700/50">
        <div className="flex justify-between text-lg font-bold mb-4">
          <span>Total</span>
          <span className="font-mono">{total.toFixed(2)} €</span>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`w-full py-3 rounded-lg flex items-center justify-center transition-colors ${
            isPrinting 
              ? 'bg-green-600 text-white' 
              : 'bg-blue-600/80 hover:bg-blue-500 text-white'
          }`}
          onClick={handlePrint}
          disabled={isPrinting}
        >
          {isPrinting ? (
            <>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Impression en cours...
              </motion.span>
            </>
          ) : (
            <>
              <FaPrint className="mr-2" /> 
              Imprimer le ticket
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default OrderSummary;
