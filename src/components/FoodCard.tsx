import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Food } from '../types/food';
import { Clock, Users, Star, ChefHat } from 'lucide-react';

interface FoodCardProps {
  food: Food;
  onNext: () => void;
  onSelect: () => void;
}

const FoodCard: React.FC<FoodCardProps> = ({ food, onNext, onSelect }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '简单';
      case 'medium': return '中等';
      case 'hard': return '困难';
      default: return '未知';
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={food.id}
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: -50 }}
        transition={{ 
          duration: 0.5,
          type: "spring",
          stiffness: 200
        }}
        className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden"
      >
        {/* 食物图片 */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={food.image}
            alt={food.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = `https://via.placeholder.com/400x300/ff6b35/ffffff?text=${encodeURIComponent(food.name)}`;
            }}
          />
          <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-3 py-1 rounded-full">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-semibold text-gray-700">
                {food.popularity / 10}
              </span>
            </div>
          </div>
        </div>

        {/* 食物信息 */}
        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">{food.name}</h3>
          <p className="text-gray-600 mb-4">{food.description}</p>

          {/* 标签 */}
          <div className="flex flex-wrap gap-2 mb-4">
            {food.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-orange-100 text-orange-600 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* 营养信息 */}
          <div className="grid grid-cols-4 gap-2 mb-4 p-3 bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="text-sm text-gray-500">热量</div>
              <div className="font-semibold text-gray-700">{food.nutrition.calories}</div>
              <div className="text-xs text-gray-400">kcal</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-500">蛋白质</div>
              <div className="font-semibold text-gray-700">{food.nutrition.protein}</div>
              <div className="text-xs text-gray-400">g</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-500">碳水</div>
              <div className="font-semibold text-gray-700">{food.nutrition.carbs}</div>
              <div className="text-xs text-gray-400">g</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-500">脂肪</div>
              <div className="font-semibold text-gray-700">{food.nutrition.fat}</div>
              <div className="text-xs text-gray-400">g</div>
            </div>
          </div>

          {/* 制作信息 */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">{food.cookingTime}分钟</span>
              </div>
              <div className="flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-gray-500" />
                <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(food.difficulty)}`}>
                  {getDifficultyText(food.difficulty)}
                </span>
              </div>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNext}
              className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              换一个
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSelect}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-400 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              就它了！
            </motion.button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FoodCard;