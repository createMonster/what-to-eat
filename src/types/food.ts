export interface FoodCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  mealType?: 'breakfast' | 'lunch' | 'dinner' | 'any';
  priority?: 'high' | 'medium' | 'low';
  showInHome?: boolean;
}

export interface Food {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber?: number;
    sodium?: number;
  };
  difficulty: 'easy' | 'medium' | 'hard';
  cookingTime: number;
  tags: string[];
  season: string[];
  popularity: number;
  mealType?: 'breakfast' | 'lunch' | 'dinner' | 'any';
  allergens?: string[];
  dietaryRestrictions?: ('vegetarian' | 'vegan' | 'gluten-free' | 'dairy-free')[];
  ingredients?: string[];
  spiceLevel?: 'mild' | 'medium' | 'hot' | 'extra-hot';
  region?: string;
}

export interface RecommendationState {
  selectedCategories: string[];
  recommendations: Food[];
  isLoading: boolean;
  currentRecommendation: Food | null;
}