import { Food, FoodCategory } from '../types/food';

export const foodCategories: FoodCategory[] = [
  {
    id: 'meat',
    name: '肉类',
    icon: '🥩',
    color: 'bg-red-500',
    description: '精选优质肉类菜品，营养丰富，口感鲜美',
    mealType: 'any',
    priority: 'high',
    showInHome: true
  },
  {
    id: 'vegetable',
    name: '蔬菜',
    icon: '🥬',
    color: 'bg-green-500',
    description: '新鲜健康蔬菜，清爽解腻，营养均衡',
    mealType: 'any',
    priority: 'high',
    showInHome: true
  },
  {
    id: 'fish',
    name: '鱼类',
    icon: '🐟',
    color: 'bg-blue-500',
    description: '鲜美鱼类料理，低脂高蛋白，健康美味',
    mealType: 'any',
    priority: 'high',
    showInHome: true
  },
  {
    id: 'breakfast',
    name: '早餐',
    icon: '🍳',
    color: 'bg-yellow-500',
    description: '营养丰富的早餐选择，开启美好一天',
    mealType: 'breakfast',
    priority: 'medium',
    showInHome: false
  },
  {
    id: 'soup',
    name: '汤品',
    icon: '🍲',
    color: 'bg-orange-500',
    description: '温暖滋补的汤品，暖胃养身',
    mealType: 'any',
    priority: 'medium',
    showInHome: false
  },
  {
    id: 'staple',
    name: '主食',
    icon: '🍚',
    color: 'bg-purple-500',
    description: '各类主食料理，饱腹满足',
    mealType: 'any',
    priority: 'medium',
    showInHome: false
  },
  {
    id: 'snack',
    name: '小食',
    icon: '🥟',
    color: 'bg-pink-500',
    description: '精致小食，解馋美味',
    mealType: 'any',
    priority: 'low',
    showInHome: false
  }
];

export const foodDatabase: Food[] = [
  // 早餐类
  {
    id: '16',
    name: '小笼包',
    category: 'breakfast',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=小笼包，皮薄馅大，汤汁丰富，晶莹剔透，传统中式点心，精美摆盘&image_size=square',
    description: '传统江南小笼包，皮薄馅大，汤汁鲜美，早餐经典',
    nutrition: {
      calories: 280,
      protein: 12,
      carbs: 35,
      fat: 10,
      fiber: 2,
      sodium: 400
    },
    difficulty: 'hard',
    cookingTime: 60,
    tags: ['传统', '江南', '汤汁'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 92,
    mealType: 'breakfast',
    ingredients: ['面粉', '猪肉', '高汤', '生姜', '葱'],
    region: '江南'
  },
  {
    id: '17',
    name: '豆浆油条',
    category: 'breakfast',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=豆浆油条，金黄酥脆，豆浆白润，传统中式早餐，精美摆盘&image_size=square',
    description: '经典中式早餐组合，香脆油条配营养豆浆',
    nutrition: {
      calories: 350,
      protein: 15,
      carbs: 45,
      fat: 12,
      fiber: 3,
      sodium: 300
    },
    difficulty: 'medium',
    cookingTime: 30,
    tags: ['经典', '传统', '营养'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 88,
    mealType: 'breakfast',
    ingredients: ['黄豆', '面粉', '酵母', '盐'],
    dietaryRestrictions: ['vegan']
  },
  {
    id: '18',
    name: '煎蛋吐司',
    category: 'breakfast',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=煎蛋吐司，金黄煎蛋，酥脆吐司，营养早餐，精美摆盘&image_size=square',
    description: '简单营养的西式早餐，煎蛋配酥脆吐司',
    nutrition: {
      calories: 320,
      protein: 18,
      carbs: 28,
      fat: 15,
      fiber: 3,
      sodium: 450
    },
    difficulty: 'easy',
    cookingTime: 10,
    tags: ['简单', '营养', '西式'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 85,
    mealType: 'breakfast',
    ingredients: ['鸡蛋', '吐司', '黄油', '盐', '黑胡椒'],
    allergens: ['鸡蛋', '麸质']
  },
  {
    id: '19',
    name: '燕麦粥',
    category: 'breakfast',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=燕麦粥，浓稠香滑，营养健康，搭配水果，精美摆盘&image_size=square',
    description: '健康营养的燕麦粥，富含膳食纤维，适合养生',
    nutrition: {
      calories: 250,
      protein: 8,
      carbs: 45,
      fat: 6,
      fiber: 8,
      sodium: 50
    },
    difficulty: 'easy',
    cookingTime: 15,
    tags: ['健康', '营养', '养生'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 82,
    mealType: 'breakfast',
    ingredients: ['燕麦', '牛奶', '蜂蜜', '水果'],
    dietaryRestrictions: ['vegetarian'],
    allergens: ['乳制品']
  },

  // 汤品类
  {
    id: '20',
    name: '紫菜蛋花汤',
    category: 'soup',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=紫菜蛋花汤，紫菜翠绿，蛋花金黄，清汤鲜美，家常汤品&image_size=square',
    description: '家常紫菜蛋花汤，清淡鲜美，营养丰富',
    nutrition: {
      calories: 120,
      protein: 10,
      carbs: 8,
      fat: 6,
      fiber: 2,
      sodium: 600
    },
    difficulty: 'easy',
    cookingTime: 15,
    tags: ['家常', '清淡', '营养'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 90,
    mealType: 'any',
    ingredients: ['紫菜', '鸡蛋', '葱', '姜', '盐'],
    allergens: ['鸡蛋']
  },
  {
    id: '21',
    name: '冬瓜排骨汤',
    category: 'soup',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=冬瓜排骨汤，汤色清澈，冬瓜透明，排骨鲜美，滋补汤品&image_size=square',
    description: '滋补养生的冬瓜排骨汤，清热解暑，营养丰富',
    nutrition: {
      calories: 200,
      protein: 18,
      carbs: 12,
      fat: 10,
      fiber: 3,
      sodium: 500
    },
    difficulty: 'medium',
    cookingTime: 90,
    tags: ['滋补', '清热', '营养'],
    season: ['summer', 'autumn'],
    popularity: 87,
    mealType: 'any',
    ingredients: ['冬瓜', '排骨', '生姜', '葱', '盐'],
    allergens: ['猪肉']
  },
  {
    id: '22',
    name: '西红柿鸡蛋汤',
    category: 'soup',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=西红柿鸡蛋汤，红黄相间，酸甜可口，家常汤品，营养丰富&image_size=square',
    description: '酸甜可口的西红柿鸡蛋汤，家常必备，老少皆宜',
    nutrition: {
      calories: 140,
      protein: 12,
      carbs: 10,
      fat: 8,
      fiber: 2,
      sodium: 550
    },
    difficulty: 'easy',
    cookingTime: 20,
    tags: ['家常', '酸甜', '营养'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 93,
    mealType: 'any',
    ingredients: ['西红柿', '鸡蛋', '葱', '盐', '糖'],
    allergens: ['鸡蛋']
  },

  // 主食类
  {
    id: '23',
    name: '扬州炒饭',
    category: 'staple',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=扬州炒饭，色彩丰富，粒粒分明，配料丰富，经典主食&image_size=square',
    description: '经典扬州炒饭，色彩丰富，营养均衡，口感层次分明',
    nutrition: {
      calories: 420,
      protein: 16,
      carbs: 55,
      fat: 15,
      fiber: 4,
      sodium: 650
    },
    difficulty: 'medium',
    cookingTime: 25,
    tags: ['经典', '营养', '丰富'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 89,
    mealType: 'any',
    ingredients: ['米饭', '鸡蛋', '火腿', '虾仁', '豌豆', '胡萝卜'],
    allergens: ['鸡蛋', '虾']
  },
  {
    id: '24',
    name: '蛋炒饭',
    category: 'staple',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=蛋炒饭，金黄诱人，粒粒分明，简单美味，家常主食&image_size=square',
    description: '简单美味的蛋炒饭，金黄诱人，制作简单',
    nutrition: {
      calories: 380,
      protein: 14,
      carbs: 50,
      fat: 14,
      fiber: 2,
      sodium: 500
    },
    difficulty: 'easy',
    cookingTime: 15,
    tags: ['简单', '家常', '美味'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 91,
    mealType: 'any',
    ingredients: ['米饭', '鸡蛋', '葱', '盐', '生抽'],
    allergens: ['鸡蛋']
  },
  {
    id: '25',
    name: '牛肉面',
    category: 'staple',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=牛肉面，汤色红亮，牛肉酥烂，面条劲道，经典主食&image_size=square',
    description: '经典牛肉面，汤色红亮，牛肉酥烂，面条劲道',
    nutrition: {
      calories: 480,
      protein: 28,
      carbs: 58,
      fat: 16,
      fiber: 5,
      sodium: 800
    },
    difficulty: 'hard',
    cookingTime: 120,
    tags: ['经典', '营养', '汤面'],
    season: ['autumn', 'winter'],
    popularity: 94,
    mealType: 'any',
    ingredients: ['面条', '牛肉', '白萝卜', '香菜', '辣油'],
    allergens: ['小麦'],
    spiceLevel: 'medium'
  },

  // 小食类
  {
    id: '26',
    name: '春卷',
    category: 'snack',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=春卷，金黄酥脆，内馅丰富，传统小食，精美摆盘&image_size=square',
    description: '传统春卷，外皮酥脆，内馅鲜美，节日必备',
    nutrition: {
      calories: 220,
      protein: 6,
      carbs: 28,
      fat: 10,
      fiber: 2,
      sodium: 350
    },
    difficulty: 'medium',
    cookingTime: 30,
    tags: ['传统', '酥脆', '节日'],
    season: ['spring'],
    popularity: 86,
    mealType: 'any',
    ingredients: ['春卷皮', '豆芽', '胡萝卜', '香菇', '粉丝'],
    dietaryRestrictions: ['vegan']
  },
  {
    id: '27',
    name: '煎饺',
    category: 'snack',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=煎饺，底部金黄，上部白嫩，酥脆鲜香，传统小食&image_size=square',
    description: '香脆煎饺，底部金黄酥脆，上部白嫩鲜美',
    nutrition: {
      calories: 280,
      protein: 12,
      carbs: 32,
      fat: 12,
      fiber: 2,
      sodium: 450
    },
    difficulty: 'medium',
    cookingTime: 25,
    tags: ['香脆', '传统', '鲜美'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 88,
    mealType: 'any',
    ingredients: ['饺子皮', '猪肉', '韭菜', '生姜', '生抽'],
    allergens: ['小麦']
  },
  {
    id: '28',
    name: '茶叶蛋',
    category: 'snack',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=茶叶蛋，褐色纹理，茶香浓郁，传统小食，营养美味&image_size=square',
    description: '茶香浓郁的茶叶蛋，营养丰富，制作简单',
    nutrition: {
      calories: 80,
      protein: 6,
      carbs: 1,
      fat: 6,
      fiber: 0,
      sodium: 200
    },
    difficulty: 'easy',
    cookingTime: 120,
    tags: ['茶香', '营养', '传统'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 84,
    mealType: 'any',
    ingredients: ['鸡蛋', '茶叶', '生抽', '八角', '桂皮'],
    allergens: ['鸡蛋']
  },
  
  // 原有肉类菜品
  {
    id: '1',
    name: '红烧肉',
    category: 'meat',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=红烧肉，色泽红亮，肥瘦相间，香气扑鼻，传统中式烹饪，精美摆盘&image_size=square',
    description: '经典中式红烧肉，肥而不腻，入口即化，色泽红亮诱人',
    nutrition: {
      calories: 450,
      protein: 25,
      carbs: 8,
      fat: 35
    },
    difficulty: 'medium',
    cookingTime: 90,
    tags: ['经典', '下饭', '家常菜'],
    season: ['autumn', 'winter'],
    popularity: 95
  },
  {
    id: '2',
    name: '糖醋里脊',
    category: 'meat',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=糖醋里脊，金黄色泽，外酥内嫩，酸甜可口，中式料理，精美摆盘&image_size=square',
    description: '酸甜可口的糖醋里脊，外酥内嫩，老少皆宜',
    nutrition: {
      calories: 380,
      protein: 20,
      carbs: 25,
      fat: 22
    },
    difficulty: 'easy',
    cookingTime: 30,
    tags: ['酸甜', '酥脆', '开胃'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 88
  },
  {
    id: '3',
    name: '宫保鸡丁',
    category: 'meat',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=宫保鸡丁，鸡肉嫩滑，花生酥脆，辣椒红艳，川菜特色，精美摆盘&image_size=square',
    description: '正宗川菜宫保鸡丁，鸡肉嫩滑，花生酥脆，微辣回甜',
    nutrition: {
      calories: 320,
      protein: 28,
      carbs: 15,
      fat: 18
    },
    difficulty: 'medium',
    cookingTime: 25,
    tags: ['川菜', '微辣', '下饭'],
    season: ['spring', 'autumn', 'winter'],
    popularity: 92
  },
  {
    id: '4',
    name: '可乐鸡翅',
    category: 'meat',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=可乐鸡翅，色泽酱红，肉质鲜嫩，甜咸适中，家常料理，精美摆盘&image_size=square',
    description: '香甜可口的可乐鸡翅，制作简单，深受年轻人喜爱',
    nutrition: {
      calories: 350,
      protein: 22,
      carbs: 20,
      fat: 20
    },
    difficulty: 'easy',
    cookingTime: 40,
    tags: ['香甜', '简单', '家常'],
    season: ['spring', 'summer', 'autumn', 'winter'],
    popularity: 85
  },
  {
    id: '5',
    name: '梅菜扣肉',
    category: 'meat',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=梅菜扣肉，肥瘦相间，梅菜清香，色泽红亮，客家菜，精美摆盘&image_size=square',
    description: '传统客家菜梅菜扣肉，肥而不腻，梅菜清香解腻',
    nutrition: {
      calories: 420,
      protein: 18,
      carbs: 12,
      fat: 32
    },
    difficulty: 'hard',
    cookingTime: 120,
    tags: ['客家菜', '传统', '蒸菜'],
    season: ['autumn', 'winter'],
    popularity: 78
  },

  // 蔬菜类菜品
  {
    id: '6',
    name: '麻婆豆腐',
    category: 'vegetable',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=麻婆豆腐，豆腐嫩滑，红油发亮，花椒点缀，川菜特色，精美摆盘&image_size=square',
    description: '经典川菜麻婆豆腐，豆腐嫩滑，麻辣鲜香',
    nutrition: {
      calories: 280,
      protein: 15,
      carbs: 12,
      fat: 18
    },
    difficulty: 'easy',
    cookingTime: 20,
    tags: ['川菜', '麻辣', '下饭'],
    season: ['spring', 'autumn', 'winter'],
    popularity: 90
  },
  {
    id: '7',
    name: '西红柿鸡蛋',
    category: 'vegetable',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=西红柿鸡蛋，红黄相间，色泽诱人，家常料理，营养丰富，精美摆盘&image_size=square',
    description: '家常必备西红柿炒鸡蛋，营养丰富，老少皆宜',
    nutrition: {
      calories: 220,
      protein: 12,
      carbs: 15,
      fat: 14
    },
    difficulty: 'easy',
    cookingTime: 15,
    tags: ['家常', '营养', '简单'],
    season: ['spring', 'summer', 'autumn'],
    popularity: 93
  },
  {
    id: '8',
    name: '蒜蓉菠菜',
    category: 'vegetable',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=蒜蓉菠菜，翠绿诱人，蒜香浓郁，清炒蔬菜，健康营养，精美摆盘&image_size=square',
    description: '清爽健康的蒜蓉菠菜，蒜香浓郁，营养丰富',
    nutrition: {
      calories: 120,
      protein: 6,
      carbs: 8,
      fat: 8
    },
    difficulty: 'easy',
    cookingTime: 10,
    tags: ['清炒', '健康', '绿色'],
    season: ['spring', 'summer', 'autumn'],
    popularity: 82
  },
  {
    id: '9',
    name: '干煸四季豆',
    category: 'vegetable',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=干煸四季豆，翠绿干香，肉末点缀，川菜特色，干煸技法，精美摆盘&image_size=square',
    description: '川菜经典干煸四季豆，外焦内嫩，香辣下饭',
    nutrition: {
      calories: 200,
      protein: 8,
      carbs: 18,
      fat: 12
    },
    difficulty: 'medium',
    cookingTime: 25,
    tags: ['川菜', '干煸', '香辣'],
    season: ['spring', 'summer', 'autumn'],
    popularity: 86
  },
  {
    id: '10',
    name: '凉拌黄瓜',
    category: 'vegetable',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=凉拌黄瓜，翠绿清爽，刀工精美，蒜香调味，夏日凉菜，精美摆盘&image_size=square',
    description: '清爽解腻的凉拌黄瓜，夏日必备，制作简单',
    nutrition: {
      calories: 80,
      protein: 2,
      carbs: 6,
      fat: 5
    },
    difficulty: 'easy',
    cookingTime: 10,
    tags: ['凉菜', '清爽', '夏日'],
    season: ['summer'],
    popularity: 89
  },

  // 鱼类菜品
  {
    id: '11',
    name: '清蒸鲈鱼',
    category: 'fish',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=清蒸鲈鱼，鱼肉白嫩，葱姜点缀，汤汁清澈，粤菜经典，精美摆盘&image_size=square',
    description: '鲜美清蒸鲈鱼，肉质细嫩，原汁原味，营养健康',
    nutrition: {
      calories: 180,
      protein: 25,
      carbs: 3,
      fat: 8
    },
    difficulty: 'medium',
    cookingTime: 20,
    tags: ['清蒸', '鲜美', '健康'],
    season: ['spring', 'summer', 'autumn'],
    popularity: 91
  },
  {
    id: '12',
    name: '红烧鲤鱼',
    category: 'fish',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=红烧鲤鱼，色泽红亮，鱼肉鲜美，传统中式，节日料理，精美摆盘&image_size=square',
    description: '传统红烧鲤鱼，色泽红亮，味道鲜美，寓意吉祥',
    nutrition: {
      calories: 280,
      protein: 22,
      carbs: 8,
      fat: 18
    },
    difficulty: 'hard',
    cookingTime: 45,
    tags: ['红烧', '传统', '节日'],
    season: ['spring', 'autumn', 'winter'],
    popularity: 84
  },
  {
    id: '13',
    name: '水煮鱼片',
    category: 'fish',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=水煮鱼片，鱼肉嫩滑，红油浮面，花椒辣椒，川菜经典，精美摆盘&image_size=square',
    description: '正宗川菜水煮鱼片，鱼肉嫩滑，麻辣鲜香',
    nutrition: {
      calories: 320,
      protein: 28,
      carbs: 5,
      fat: 22
    },
    difficulty: 'medium',
    cookingTime: 30,
    tags: ['川菜', '麻辣', '嫩滑'],
    season: ['autumn', 'winter'],
    popularity: 87
  },
  {
    id: '14',
    name: '糖醋鱼',
    category: 'fish',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=糖醋鱼，色泽金黄，酸甜可口，外酥内嫩，中式料理，精美摆盘&image_size=square',
    description: '酸甜可口的糖醋鱼，外酥内嫩，老少皆宜',
    nutrition: {
      calories: 350,
      protein: 24,
      carbs: 20,
      fat: 20
    },
    difficulty: 'medium',
    cookingTime: 35,
    tags: ['酸甜', '酥脆', '开胃'],
    season: ['spring', 'summer', 'autumn'],
    popularity: 83
  },
  {
    id: '15',
    name: '酸菜鱼',
    category: 'fish',
    image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=酸菜鱼，鱼肉白嫩，酸菜金黄，汤汁浓郁，川菜特色，精美摆盘&image_size=square',
    description: '经典川菜酸菜鱼，鱼肉鲜嫩，酸菜开胃',
    nutrition: {
      calories: 300,
      protein: 26,
      carbs: 8,
      fat: 19
    },
    difficulty: 'medium',
    cookingTime: 40,
    tags: ['川菜', '酸菜', '开胃'],
    season: ['autumn', 'winter'],
    popularity: 89
  }
];