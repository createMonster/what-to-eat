import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat } from 'lucide-react';
import { useRecommendationStore } from '../stores/recommendationStore';

const RecommendButton: React.FC = () => {
  const { generateRecommendations, isLoading, selectedCategories } = useRecommendationStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="flex justify-center mt-8"
    >
      <motion.button
        onClick={generateRecommendations}
        disabled={isLoading}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`
          relative px-12 py-4 rounded-full text-white font-bold text-lg
          bg-gradient-to-r from-orange-400 to-orange-600
          shadow-lg hover:shadow-xl transition-all duration-300
          disabled:opacity-50 disabled:cursor-not-allowed
          flex items-center gap-3
        `}
      >
        {isLoading ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
            />
            正在为您推荐...
          </>
        ) : (
          <>
            <ChefHat className="w-6 h-6" />
            今天吃什么？
          </>
        )}
      </motion.button>
    </motion.div>
  );
};

export default RecommendButton;