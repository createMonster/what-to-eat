import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { foodCategories } from '../data/foods';
import { useRecommendationStore } from '../stores/recommendationStore';

const CategorySelector: React.FC = () => {
  const { selectedCategories, toggleCategory } = useRecommendationStore();
  const [showAllCategories, setShowAllCategories] = React.useState(false);

  // 只显示主页类别（默认显示核心3类）
  const homeCategories = foodCategories.filter(category => category.showInHome !== false);
  const extendedCategories = foodCategories.filter(category => category.showInHome === false);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          今天想吃什么类型的菜？
        </h2>
        <p className="text-gray-600">
          可以选择多个类别，也可以不选让系统为你推荐
        </p>
      </motion.div>

      {/* 核心类别 - 始终显示 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {homeCategories.map((category, index) => {
          const isSelected = selectedCategories.includes(category.id);
          
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 200
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleCategory(category.id)}
              className={`
                relative p-6 rounded-2xl cursor-pointer transition-all duration-300
                ${isSelected 
                  ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-2xl' 
                  : 'bg-white text-gray-800 shadow-lg hover:shadow-xl'
                }
                border-2 ${isSelected ? 'border-orange-300' : 'border-gray-200'}
              `}
            >
              <div className="text-center">
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                <p className={`text-sm ${isSelected ? 'text-orange-100' : 'text-gray-600'}`}>
                  {category.description}
                </p>
              </div>
              
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-white text-orange-500 rounded-full p-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* 扩展类别 - 可折叠 */}
      {extendedCategories.length > 0 && (
        <div className="mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAllCategories(!showAllCategories)}
            className="flex items-center justify-center gap-2 mx-auto px-4 py-2 text-orange-600 hover:text-orange-700 transition-colors"
          >
            <span className="text-sm font-medium">
              {showAllCategories ? '收起更多类别' : '查看更多类别'}
            </span>
            <motion.svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={{ rotate: showAllCategories ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </motion.button>

          <AnimatePresence>
            {showAllCategories && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {extendedCategories.map((category, index) => {
                  const isSelected = selectedCategories.includes(category.id);
                  
                  return (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleCategory(category.id)}
                      className={`
                        relative p-4 rounded-xl cursor-pointer transition-all duration-300
                        ${isSelected 
                          ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-lg' 
                          : 'bg-white text-gray-800 shadow-md hover:shadow-lg'
                        }
                        border ${isSelected ? 'border-orange-300' : 'border-gray-200'}
                      `}
                    >
                      <div className="text-center">
                        <div className="text-2xl mb-2">{category.icon}</div>
                        <h3 className="text-sm font-bold mb-1">{category.name}</h3>
                        <p className={`text-xs ${isSelected ? 'text-orange-100' : 'text-gray-600'}`}>
                          {category.description}
                        </p>
                      </div>
                      
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1 bg-white text-orange-500 rounded-full p-1"
                        >
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default CategorySelector;