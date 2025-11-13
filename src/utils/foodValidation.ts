import { Food } from '../types/food';

/**
 * 验证单个菜品数据的完整性和合理性
 */
export const validateFoodData = (food: Food): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // 基础字段验证
  if (!food.id || typeof food.id !== 'string') {
    errors.push('ID不能为空且必须是字符串');
  }

  if (!food.name || typeof food.name !== 'string' || food.name.trim().length === 0) {
    errors.push('菜品名称不能为空');
  }

  if (!food.category || typeof food.category !== 'string') {
    errors.push('菜品类别不能为空且必须是字符串');
  }

  if (!food.image || typeof food.image !== 'string' || !food.image.startsWith('http')) {
    errors.push('图片URL不能为空且必须是有效的HTTP(S)链接');
  }

  if (!food.description || typeof food.description !== 'string' || food.description.length < 10) {
    errors.push('菜品描述不能为空且不能少于10个字符');
  }

  // 营养信息验证
  if (!food.nutrition) {
    errors.push('营养信息不能为空');
  } else {
    const nutrition = food.nutrition;
    
    if (typeof nutrition.calories !== 'number' || nutrition.calories < 0 || nutrition.calories > 2000) {
      errors.push('热量必须是0-2000之间的数字');
    }

    if (typeof nutrition.protein !== 'number' || nutrition.protein < 0 || nutrition.protein > 100) {
      errors.push('蛋白质必须是0-100之间的数字');
    }

    if (typeof nutrition.carbs !== 'number' || nutrition.carbs < 0 || nutrition.carbs > 200) {
      errors.push('碳水化合物必须是0-200之间的数字');
    }

    if (typeof nutrition.fat !== 'number' || nutrition.fat < 0 || nutrition.fat > 100) {
      errors.push('脂肪必须是0-100之间的数字');
    }

    // 可选字段验证
    if (nutrition.fiber !== undefined && (typeof nutrition.fiber !== 'number' || nutrition.fiber < 0 || nutrition.fiber > 50)) {
      errors.push('膳食纤维必须是0-50之间的数字');
    }

    if (nutrition.sodium !== undefined && (typeof nutrition.sodium !== 'number' || nutrition.sodium < 0 || nutrition.sodium > 5000)) {
      errors.push('钠含量必须是0-5000之间的数字');
    }
  }

  // 难度验证
  const validDifficulties = ['easy', 'medium', 'hard'];
  if (!validDifficulties.includes(food.difficulty)) {
    errors.push('难度必须是 easy、medium 或 hard 之一');
  }

  // 烹饪时间验证
  if (typeof food.cookingTime !== 'number' || food.cookingTime <= 0 || food.cookingTime > 300) {
    errors.push('烹饪时间必须是1-300之间的数字');
  }

  // 标签验证
  if (!Array.isArray(food.tags) || food.tags.length === 0) {
    errors.push('标签必须是包含至少一个元素的数组');
  } else {
    food.tags.forEach((tag, index) => {
      if (typeof tag !== 'string' || tag.trim().length === 0) {
        errors.push(`标签[${index}]不能为空`);
      }
    });
  }

  // 季节验证
  const validSeasons = ['spring', 'summer', 'autumn', 'winter'];
  if (!Array.isArray(food.season) || food.season.length === 0) {
    errors.push('季节必须是包含至少一个元素的数组');
  } else {
    food.season.forEach((season, index) => {
      if (!validSeasons.includes(season)) {
        errors.push(`季节[${index}]必须是 spring、summer、autumn 或 winter 之一`);
      }
    });
  }

  // 流行度验证
  if (typeof food.popularity !== 'number' || food.popularity < 0 || food.popularity > 100) {
    errors.push('流行度必须是0-100之间的数字');
  }

  // 可选字段验证
  if (food.mealType !== undefined) {
    const validMealTypes = ['breakfast', 'lunch', 'dinner', 'any'];
    if (!validMealTypes.includes(food.mealType)) {
      errors.push('餐次类型必须是 breakfast、lunch、dinner 或 any 之一');
    }
  }

  if (food.allergens !== undefined) {
    if (!Array.isArray(food.allergens)) {
      errors.push('过敏原必须是数组');
    } else {
      food.allergens.forEach((allergen, index) => {
        if (typeof allergen !== 'string' || allergen.trim().length === 0) {
          errors.push(`过敏原[${index}]必须是字符串`);
        }
      });
    }
  }

  if (food.dietaryRestrictions !== undefined) {
    const validRestrictions = ['vegetarian', 'vegan', 'gluten-free', 'dairy-free'];
    if (!Array.isArray(food.dietaryRestrictions)) {
      errors.push('饮食限制必须是数组');
    } else {
      food.dietaryRestrictions.forEach((restriction, index) => {
        if (!validRestrictions.includes(restriction)) {
          errors.push(`饮食限制[${index}]必须是 vegetarian、vegan、gluten-free 或 dairy-free 之一`);
        }
      });
    }
  }

  if (food.ingredients !== undefined) {
    if (!Array.isArray(food.ingredients)) {
      errors.push('食材列表必须是数组');
    } else {
      food.ingredients.forEach((ingredient, index) => {
        if (typeof ingredient !== 'string' || ingredient.trim().length === 0) {
          errors.push(`食材[${index}]必须是字符串`);
        }
      });
    }
  }

  if (food.spiceLevel !== undefined) {
    const validSpiceLevels = ['mild', 'medium', 'hot', 'extra-hot'];
    if (!validSpiceLevels.includes(food.spiceLevel)) {
      errors.push('辣度必须是 mild、medium、hot 或 extra-hot 之一');
    }
  }

  if (food.region !== undefined && (typeof food.region !== 'string' || food.region.trim().length === 0)) {
    errors.push('地区必须是字符串且不能为空');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * 验证整个菜品数据库
 */
export const validateFoodDatabase = (foods: Food[]): { total: number; valid: number; invalid: number; errors: Record<string, string[]> } => {
  const result = {
    total: foods.length,
    valid: 0,
    invalid: 0,
    errors: {} as Record<string, string[]>
  };

  foods.forEach(food => {
    const validation = validateFoodData(food);
    if (validation.isValid) {
      result.valid++;
    } else {
      result.invalid++;
      result.errors[food.id] = validation.errors;
    }
  });

  return result;
};

/**
 * 检查重复的菜品名称
 */
export const checkDuplicateFoodNames = (foods: Food[]): { duplicates: string[]; details: Record<string, string[]> } => {
  const nameCount: Record<string, string[]> = {};
  
  foods.forEach(food => {
    const name = food.name.trim();
    if (!nameCount[name]) {
      nameCount[name] = [];
    }
    nameCount[name].push(food.id);
  });

  const duplicates = Object.keys(nameCount).filter(name => nameCount[name].length > 1);
  const details: Record<string, string[]> = {};
  
  duplicates.forEach(name => {
    details[name] = nameCount[name];
  });

  return { duplicates, details };
};

/**
 * 检查重复的菜品ID
 */
export const checkDuplicateFoodIds = (foods: Food[]): { duplicates: string[]; count: Record<string, number> } => {
  const idCount: Record<string, number> = {};
  
  foods.forEach(food => {
    idCount[food.id] = (idCount[food.id] || 0) + 1;
  });

  const duplicates = Object.keys(idCount).filter(id => idCount[id] > 1);

  return { duplicates, count: idCount };
};

/**
 * 生成菜品数据报告
 */
export const generateFoodDatabaseReport = (foods: Food[]): {
  totalFoods: number;
  categories: Record<string, number>;
  difficulties: Record<string, number>;
  mealTypes: Record<string, number>;
  spiceLevels: Record<string, number>;
  dietaryRestrictions: Record<string, number>;
  allergens: Record<string, number>;
  averagePopularity: number;
  averageCookingTime: number;
  seasonalDistribution: Record<string, number>;
} => {
  const report = {
    totalFoods: foods.length,
    categories: {} as Record<string, number>,
    difficulties: {} as Record<string, number>,
    mealTypes: {} as Record<string, number>,
    spiceLevels: {} as Record<string, number>,
    dietaryRestrictions: {} as Record<string, number>,
    allergens: {} as Record<string, number>,
    averagePopularity: 0,
    averageCookingTime: 0,
    seasonalDistribution: {} as Record<string, number>
  };

  let totalPopularity = 0;
  let totalCookingTime = 0;

  foods.forEach(food => {
    // 分类统计
    report.categories[food.category] = (report.categories[food.category] || 0) + 1;
    
    // 难度统计
    report.difficulties[food.difficulty] = (report.difficulties[food.difficulty] || 0) + 1;
    
    // 餐次类型统计
    const mealType = food.mealType || 'any';
    report.mealTypes[mealType] = (report.mealTypes[mealType] || 0) + 1;
    
    // 辣度统计
    if (food.spiceLevel) {
      report.spiceLevels[food.spiceLevel] = (report.spiceLevels[food.spiceLevel] || 0) + 1;
    }
    
    // 饮食限制统计
    if (food.dietaryRestrictions) {
      food.dietaryRestrictions.forEach(restriction => {
        report.dietaryRestrictions[restriction] = (report.dietaryRestrictions[restriction] || 0) + 1;
      });
    }
    
    // 过敏原统计
    if (food.allergens) {
      food.allergens.forEach(allergen => {
        report.allergens[allergen] = (report.allergens[allergen] || 0) + 1;
      });
    }
    
    // 流行度和烹饪时间统计
    totalPopularity += food.popularity;
    totalCookingTime += food.cookingTime;
    
    // 季节分布统计
    food.season.forEach(season => {
      report.seasonalDistribution[season] = (report.seasonalDistribution[season] || 0) + 1;
    });
  });

  report.averagePopularity = totalPopularity / foods.length;
  report.averageCookingTime = totalCookingTime / foods.length;

  return report;
};

/**
 * 创建新菜品的模板生成器
 */
export const generateFoodTemplate = (options: {
  name: string;
  category: string;
  id?: string;
}): Partial<Food> => {
  const now = new Date();
  const seasons = ['spring', 'summer', 'autumn', 'winter'];
  const currentSeason = seasons[Math.floor(now.getMonth() / 3)];
  
  return {
    id: options.id || String(Date.now()),
    name: options.name,
    category: options.category,
    image: `https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(options.name)}&image_size=square`,
    description: `美味的${options.name}，口感丰富，营养均衡`,
    nutrition: {
      calories: 300,
      protein: 15,
      carbs: 30,
      fat: 15,
      fiber: 3,
      sodium: 400
    },
    difficulty: 'medium',
    cookingTime: 30,
    tags: ['家常', '营养', '美味'],
    season: [currentSeason],
    popularity: 80,
    mealType: 'any',
    ingredients: ['主要食材'],
    spiceLevel: 'mild'
  };
};