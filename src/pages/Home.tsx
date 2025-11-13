import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Utensils, Calendar } from 'lucide-react';
import CategorySelector from '../components/CategorySelector';
import RecommendButton from '../components/RecommendButton';
import FoodCard from '../components/FoodCard';
import CelebrationAnimation from '../components/CelebrationAnimation';
import { useRecommendationStore } from '../stores/recommendationStore';

export default function Home() {
  const { 
    currentRecommendation, 
    recommendations, 
    getNextRecommendation,
    resetRecommendations 
  } = useRecommendationStore();
  
  const [showCelebration, setShowCelebration] = useState(false);

  const handleSelectFood = () => {
    setShowCelebration(true);
  };

  const handleCelebrationComplete = () => {
    setShowCelebration(false);
    resetRecommendations();
  };

  const today = new Date();
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* 庆祝动画 */}
      <CelebrationAnimation 
        isVisible={showCelebration} 
        onComplete={handleCelebrationComplete} 
      />

      {/* 头部欢迎区域 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pt-12 pb-8 text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Utensils className="w-8 h-8 text-orange-500" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            今天吃什么？
          </h1>
          <motion.div
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            <Utensils className="w-8 h-8 text-green-500" />
          </motion.div>
        </div>
        
        <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
          <Calendar className="w-4 h-4" />
          <span className="text-lg">
            {today.getFullYear()}年{months[today.getMonth()]}{today.getDate()}日 {weekdays[today.getDay()]}
          </span>
        </div>
        
        <p className="text-gray-500 text-lg">
          让美食推荐帮你解决选择困难症 🍽️
        </p>
      </motion.div>

      {/* 主要内容区域 */}
      <div className="px-4 pb-12">
        {!currentRecommendation ? (
          <>
            {/* 分类选择器 */}
            <CategorySelector />
            
            {/* 推荐按钮 */}
            <RecommendButton />
          </>
        ) : (
          <>
            {/* 推荐结果标题 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                🎉 为你推荐
              </h2>
              <p className="text-gray-600">
                试试这道美味佳肴，希望你会喜欢！
              </p>
            </motion.div>

            {/* 菜品卡片 */}
            <div className="mb-8">
              <FoodCard
                food={currentRecommendation}
                onNext={getNextRecommendation}
                onSelect={handleSelectFood}
              />
            </div>

            {/* 重新选择按钮 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={resetRecommendations}
                className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                重新选择类别
              </motion.button>
            </motion.div>
          </>
        )}
      </div>

      {/* 底部装饰 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="fixed bottom-0 left-0 right-0 pointer-events-none"
      >
        <div className="flex justify-between items-end">
          <div className="w-32 h-32 bg-gradient-to-tr from-orange-200 to-transparent rounded-tr-full opacity-50" />
          <div className="w-24 h-24 bg-gradient-to-tl from-green-200 to-transparent rounded-tl-full opacity-50" />
        </div>
      </motion.div>
    </div>
  );
}