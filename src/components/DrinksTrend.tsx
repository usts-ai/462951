import React, { useEffect, useRef, MutableRefObject } from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler, ChartData } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const DrinksTrend: React.FC = () => {
  const chartRef = useRef<ChartJS>(null);
  
  useEffect(() => {
    // Animation du gradient
    const ctx = chartRef.current?.ctx;
    const gradient = ctx?.createLinearGradient(0, 0, 0, 400);
    if (gradient) {
      gradient.addColorStop(0, 'rgba(66, 153, 225, 0.6)');
      gradient.addColorStop(1, 'rgba(66, 153, 225, 0.05)');
    }
    
    if (chartRef.current) {
      chartRef.current.data.datasets[0].backgroundColor = gradient;
    }
  }, []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          font: {
            size: 10
          }
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
          drawBorder: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
          font: {
            size: 10
          }
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(66, 153, 225, 0.6)',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
      },
    },
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    elements: {
      line: {
        tension: 0.4,
      },
      point: {
        radius: 0,
        hitRadius: 10,
        hoverRadius: 6,
      },
    },
  };

  const labels = ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
  const data = {
    labels,
    datasets: [
      {
        label: 'Prix moyen (€)',
        data: [7.2, 7.5, 8.3, 8.1, 7.8, 8.5, 9.2, 9.8, 10.2, 9.7, 9.2],
        borderColor: 'rgba(66, 153, 225, 1)',
        backgroundColor: 'rgba(66, 153, 225, 0.2)',
        fill: true,
      },
    ],
  };

  return (
    <motion.div 
      className="bg-gray-800/60 backdrop-blur-md rounded-xl p-6 shadow-2xl h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-xl md:text-2xl font-bold mb-6">Évolution des Prix</h2>
      <div className="h-64">
        <Line ref={chartRef} options={options} data={data} />
      </div>
      <div className="mt-4 pt-4 border-t border-gray-700/50 text-sm text-gray-400">
        <p className="flex items-center justify-center">
          <span className="inline-block w-3 h-3 rounded-full bg-blue-400 mr-2"></span>
          Tendance moyenne des prix sur la journée
        </p>
      </div>
    </motion.div>
  );
};

export default DrinksTrend;
