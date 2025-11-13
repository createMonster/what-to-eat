import { create } from 'zustand';
import { RecommendationState, Food } from '../types/food';
import { foodDatabase } from '../data/foods';

interface RecommendationStore extends RecommendationState {
  toggleCategory: (categoryId: string) => void;
  generateRecommendations: () => void;
  getNextRecommendation: () => void;
  resetRecommendations: () => void;
}

export const useRecommendationStore = create<RecommendationStore>((set, get) => ({
  selectedCategories: [],
  recommendations: [],
  isLoading: false,
  currentRecommendation: null,

  toggleCategory: (categoryId: string) => {
    const { selectedCategories } = get();
    const newCategories = selectedCategories.includes(categoryId)
      ? selectedCategories.filter(id => id !== categoryId)
      : [...selectedCategories, categoryId];
    
    set({ selectedCategories: newCategories });
  },

  generateRecommendations: () => {
    set({ isLoading: true });
    
    // 模拟API调用延迟
    setTimeout(() => {
      const { selectedCategories } = get();
      
      // 根据选择的类别筛选菜品
      let candidateFoods = foodDatabase;
      if (selectedCategories.length > 0) {
        candidateFoods = foodDatabase.filter(food => 
          selectedCategories.includes(food.category)
        );
      }
      
      // 如果筛选后没有菜品，使用所有菜品
      if (candidateFoods.length === 0) {
        candidateFoods = foodDatabase;
      }
      
      // 智能推荐算法：考虑流行度、季节性和随机性
      const currentMonth = new Date().getMonth();
      const seasons = ['winter', 'spring', 'summer', 'autumn'];
      const currentSeason = seasons[Math.floor(currentMonth / 3)];
      
      const scoredFoods = candidateFoods.map(food => {
        let score = food.popularity;
        
        // 季节性权重
        if (food.season.includes(currentSeason)) {
          score += 15;
        }
        
        // 添加10%随机性
        score += Math.random() * 10;
        
        return { food, score };
      });
      
      // 按分数排序并取前3个
      const topFoods = scoredFoods
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(item => item.food);
      
      set({
        recommendations: topFoods,
        currentRecommendation: topFoods[0] || null,
        isLoading: false
      });
    }, 1500);
  },

  getNextRecommendation: () => {
    const { recommendations, currentRecommendation } = get();
    const currentIndex = recommendations.findIndex(food => food.id === currentRecommendation?.id);
    const nextIndex = (currentIndex + 1) % recommendations.length;
    
    set({ currentRecommendation: recommendations[nextIndex] || null });
  },

  resetRecommendations: () => {
    set({
      recommendations: [],
      currentRecommendation: null,
      isLoading: false
    });
  }
}));