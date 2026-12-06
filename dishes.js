/**
 * Cantonese Home-Cooking Dinner Dish Catalog (Bilingual: Traditional Chinese + English)
 * Easy to edit or extend directly on GitHub!
 */

window.CATEGORIES = [
  { id: 'all', zh: '全部菜式', en: 'All Dishes', icon: '🍽️' },
  { id: 'meat', zh: '肉類', en: 'Meat', icon: '🥩' },
  { id: 'seafood', zh: '海鮮', en: 'Seafood', icon: '🐟' },
  { id: 'veg', zh: '蔬菜', en: 'Vegetables', icon: '🥬' },
  { id: 'egg-tofu', zh: '蛋／豆腐', en: 'Egg & Tofu', icon: '🥚' },
  { id: 'soup', zh: '老火／燉湯', en: 'Soup', icon: '🍲' }
];

window.QUICK_NOTES = [
  { id: 'less-oil', zh: '少油少鹽', en: 'Less oil & salt' },
  { id: 'no-spicy', zh: '唔好落辣', en: 'Not spicy' },
  { id: 'softer', zh: '煮軟少少', en: 'Cook softer' },
  { id: 'less-rice', zh: '少飯', en: 'Less rice' },
  { id: 'extra-rice', zh: '多啲飯', en: 'Extra rice' },
  { id: 'dinner-7', zh: '7點食飯', en: 'Dinner at 7:00 PM' },
  { id: 'dinner-730', zh: '7點半食飯', en: 'Dinner at 7:30 PM' },
  { id: 'keep-portion', zh: '留一份餸', en: 'Save 1 portion' }
];

window.RESTOCK_GROUPS = [
  {
    id: 'dairy',
    icon: '🥛',
    zh: '日配組',
    en: 'Dairy & Daily Fresh',
    items: [
      { id: 'r-eggs', zh: '雞蛋', en: 'Eggs' },
      { id: 'r-milk', zh: '鮮奶／牛奶', en: 'Fresh milk' },
      { id: 'r-cheese', zh: '芝士', en: 'Cheese' },
      { id: 'r-bread', zh: '方包／麵包', en: 'Sliced bread' },
      { id: 'r-yogurt', zh: '乳酪', en: 'Yogurt' },
      { id: 'r-butter', zh: '牛油', en: 'Butter' },
      { id: 'r-soymilk', zh: '豆漿／維他奶', en: 'Soy milk' },
      { id: 'r-fruit', zh: '新鮮生果', en: 'Fresh fruit' },
      { id: 'r-tofu', zh: '盒裝豆腐', en: 'Packaged tofu' }
    ]
  },
  {
    id: 'kitchen',
    icon: '🍳',
    zh: '廚房用品組',
    en: 'Kitchen & Pantry',
    items: [
      { id: 'r-rice', zh: '白米', en: 'White rice' },
      { id: 'r-oil', zh: '煮食油', en: 'Cooking oil' },
      { id: 'r-soysauce', zh: '豉油（生抽）', en: 'Light soy sauce' },
      { id: 'r-oyster', zh: '蠔油', en: 'Oyster sauce' },
      { id: 'r-salt', zh: '鹽', en: 'Salt' },
      { id: 'r-sugar', zh: '糖', en: 'Sugar' },
      { id: 'r-cornstarch', zh: '生粉', en: 'Cornstarch' },
      { id: 'r-kitchen-towel', zh: '廚房紙', en: 'Kitchen paper towels' },
      { id: 'r-cling-wrap', zh: '保鮮紙', en: 'Cling wrap' },
      { id: 'r-ziploc', zh: '密實袋', en: 'Ziploc bags' },
      { id: 'r-dish-soap', zh: '洗潔精', en: 'Dishwashing liquid' },
      { id: 'r-sponge', zh: '百潔布／海綿', en: 'Kitchen sponges' },
      { id: 'r-trash-bag', zh: '垃圾袋', en: 'Garbage bags' }
    ]
  },
  {
    id: 'bathroom',
    icon: '🧻',
    zh: '廁所用品組',
    en: 'Bathroom & Toilet',
    items: [
      { id: 'r-toilet-paper', zh: '捲裝廁紙', en: 'Toilet paper rolls' },
      { id: 'r-tissue', zh: '盒裝紙巾', en: 'Box facial tissue' },
      { id: 'r-pocket-tissue', zh: '袋裝面紙', en: 'Pocket tissues' },
      { id: 'r-shampoo', zh: '洗頭水', en: 'Shampoo' },
      { id: 'r-conditioner', zh: '護髮素', en: 'Conditioner' },
      { id: 'r-bodywash', zh: '沐浴露', en: 'Body wash' },
      { id: 'r-handsoap', zh: '洗手液', en: 'Hand soap' },
      { id: 'r-toothpaste', zh: '牙膏', en: 'Toothpaste' },
      { id: 'r-toilet-cleaner', zh: '潔廁液', en: 'Toilet bowl cleaner' },
      { id: 'r-bleach', zh: '漂白水', en: 'Bleach' }
    ]
  },
  {
    id: 'household',
    icon: '🏠',
    zh: '日常生活用品組',
    en: 'Household & Daily Living',
    items: [
      { id: 'r-laundry', zh: '洗衣液／洗衣珠', en: 'Laundry detergent / pods' },
      { id: 'r-softener', zh: '柔順劑', en: 'Fabric softener' },
      { id: 'r-floor-cleaner', zh: '地板清潔劑', en: 'Floor cleaner' },
      { id: 'r-wet-wipes', zh: '濕紙巾', en: 'Wet wipes' },
      { id: 'r-alcohol-spray', zh: '消毒噴霧／酒精', en: 'Disinfectant spray' },
      { id: 'r-water', zh: '樽裝水', en: 'Bottled water' },
      { id: 'r-coffee-tea', zh: '咖啡／茶包', en: 'Coffee / Tea bags' },
      { id: 'r-batteries', zh: '電池', en: 'Batteries' }
    ]
  }
];

window.DEFAULT_DISHES = [
  // ==========================================================
  // 🏠 屋企日常飯餸 EVERYDAY FAMILY MENU (22 Dishes)
  // ==========================================================
  {
    id: 'steamed-ma-yau',
    homeMenu: true,
    category: 'seafood',
    zh: '清蒸馬友',
    en: 'Steamed Threadfin Fish (Ma Yau)',
    image: 'images/steamed-ma-yau.jpg',
    prepTime: '18 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '水滾大火蒸約8-10分鐘，倒去魚水，放蔥絲淋熱油同蒸魚豉油。',
    tipEn: 'Steam over boiling water 8–10 mins, drain excess liquid, top with scallions, hot oil & steamed fish soy sauce.',
    ingredients: [
      { zh: '馬友魚', en: 'Threadfin fish (Ma Yau)' },
      { zh: '薑絲', en: 'Shredded ginger' },
      { zh: '蔥絲', en: 'Shredded scallions' },
      { zh: '蒸魚豉油', en: 'Steamed fish soy sauce' }
    ]
  },
  {
    id: 'steamed-pork-patty',
    homeMenu: true,
    category: 'meat',
    zh: '蒸肉餅',
    en: 'Steamed Minced Pork Patty',
    image: 'images/steamed-pork-patty.jpg',
    prepTime: '22 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '免治豬肉調味拌勻（可按喜好加馬蹄、冬菇或鹹蛋），鋪平大火蒸12-15分鐘。',
    tipEn: 'Season minced pork (optionally add water chestnuts or salted egg), flatten on plate, steam on high heat 12–15 mins.',
    ingredients: [
      { zh: '免治豬肉', en: 'Minced pork' },
      { zh: '蔥花', en: 'Scallions' },
      { zh: '豉油', en: 'Soy sauce' },
      { zh: '生粉', en: 'Cornstarch' }
    ]
  },
  {
    id: 'spinach-minced-pork',
    homeMenu: true,
    category: 'veg',
    zh: '菠菜炒肉碎',
    en: 'Stir-Fried Spinach with Minced Pork',
    image: 'images/spinach-minced-pork.svg',
    prepTime: '12 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '先爆香蒜頭炒熟肉碎，再落菠菜大火快炒至軟身加鹽調味。',
    tipEn: 'Sauté garlic and cook minced pork first, then add spinach and stir-fry briefly on high heat.',
    ingredients: [
      { zh: '菠菜', en: 'Spinach' },
      { zh: '免治豬肉', en: 'Minced pork' },
      { zh: '蒜頭', en: 'Garlic' }
    ]
  },
  {
    id: 'steamed-prawns',
    homeMenu: true,
    category: 'seafood',
    zh: '蒸蝦',
    en: 'Steamed Fresh Prawns',
    image: 'images/steamed-prawns.jpg',
    prepTime: '12 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '蝦剪鬚挑腸，鋪薑片同蔥段大火蒸約4-5分鐘至轉紅即熟，配蒜蓉豉油。',
    tipEn: 'Trim and devein prawns, steam with ginger & scallions 4–5 mins until pink; serve with soy sauce dip.',
    ingredients: [
      { zh: '新鮮中蝦', en: 'Fresh prawns / shrimp' },
      { zh: '薑片', en: 'Ginger slices' },
      { zh: '蔥段', en: 'Scallions' },
      { zh: '豉油', en: 'Soy sauce' }
    ]
  },
  {
    id: 'pan-fried-salmon',
    homeMenu: true,
    category: 'seafood',
    zh: '香煎三文魚',
    en: 'Pan-Fried Salmon Fillet',
    image: 'images/pan-fried-salmon.jpg',
    prepTime: '15 min',
    methodZh: '煎',
    methodEn: 'Pan-fry',
    tipZh: '三文魚印乾水分抹少許鹽同黑椒，先煎魚皮至香脆，反面再煎熟。',
    tipEn: 'Pat dry, season with salt & black pepper, pan-fry skin-side down until crispy, then flip until cooked.',
    ingredients: [
      { zh: '三文魚扒', en: 'Salmon fillet' },
      { zh: '檸檬（可選）', en: 'Lemon (optional)' },
      { zh: '黑椒及鹽', en: 'Salt & black pepper' }
    ]
  },
  {
    id: 'roast-pork-char-siu',
    homeMenu: true,
    category: 'meat',
    zh: '燒肉叉燒',
    en: 'Roast Pork Belly & BBQ Pork (Siu Mei)',
    image: 'images/roast-pork-char-siu.jpg',
    prepTime: '5 min',
    methodZh: '斬料',
    methodEn: 'Buy Ready',
    tipZh: '喺燒味檔斬料，食前可略為加熱（燒肉保持皮脆唔好蓋蓋）。',
    tipEn: 'Buy ready-made from Cantonese roast meat shop (Siu Mei); warm lightly before serving.',
    ingredients: [
      { zh: '燒肉', en: 'Crispy roast pork belly' },
      { zh: '叉燒', en: 'BBQ pork (Char Siu)' }
    ]
  },
  {
    id: 'lemon-shredded-chicken',
    homeMenu: true,
    category: 'meat',
    zh: '香檸手撕雞',
    en: 'Lemon Shredded Chicken',
    image: 'images/lemon-shredded-chicken.jpg',
    prepTime: '25 min',
    methodZh: '蒸／拌',
    methodEn: 'Steam & Toss',
    tipZh: '雞脾蒸熟放涼手撕成絲，拌入檸檬汁、檸檬片、蒜蓉、芫荽、麻油同白芝麻。',
    tipEn: 'Steam and shred chicken, toss with fresh lemon juice, lemon slices, minced garlic, cilantro, sesame oil & sesame seeds.',
    ingredients: [
      { zh: '雞脾／雞胸', en: 'Chicken thighs / breast' },
      { zh: '檸檬', en: 'Lemon' },
      { zh: '芫荽', en: 'Cilantro' },
      { zh: '蒜頭', en: 'Garlic' },
      { zh: '麻油及白芝麻', en: 'Sesame oil & sesame seeds' }
    ]
  },
  {
    id: 'zucchini-pork-slices',
    homeMenu: true,
    category: 'meat',
    zh: '翠玉瓜炒肉片',
    en: 'Stir-Fried Zucchini with Pork Slices',
    image: 'images/zucchini-pork-slices.svg',
    prepTime: '15 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '醃好肉片先快炒盛起，爆香蒜蓉炒翠玉瓜片，回鍋肉片加少許蠔油兜勻。',
    tipEn: 'Stir-fry marinated pork slices first, sauté sliced zucchini with garlic, then combine with light oyster sauce.',
    ingredients: [
      { zh: '翠玉瓜', en: 'Zucchini' },
      { zh: '豬肉片', en: 'Sliced pork' },
      { zh: '蒜頭', en: 'Garlic' },
      { zh: '蠔油', en: 'Oyster sauce' }
    ]
  },
  {
    id: 'baked-char-siu',
    homeMenu: true,
    category: 'meat',
    zh: '烤叉燒',
    en: 'Homemade Roasted BBQ Pork (Char Siu)',
    image: 'images/baked-char-siu.svg',
    prepTime: '40 min',
    methodZh: '焗／氣炸',
    methodEn: 'Roast / Air-fry',
    tipZh: '梅頭豬肉用叉燒醬醃最少2小時，入焗爐或氣炸鍋烤熟，最後掃蜜糖再焗微焦。',
    tipEn: 'Marinate pork shoulder in char siu sauce (2+ hrs), bake or air-fry until cooked, brush with honey and caramelize.',
    ingredients: [
      { zh: '梅頭豬肉', en: 'Pork shoulder / collar' },
      { zh: '叉燒醬', en: 'Char siu sauce' },
      { zh: '蜜糖', en: 'Honey' },
      { zh: '蒜頭', en: 'Garlic' }
    ]
  },
  {
    id: 'pan-fried-chicken-wings',
    homeMenu: true,
    category: 'meat',
    zh: '煎雞翼',
    en: 'Pan-Fried Chicken Wings',
    image: 'images/pan-fried-chicken-wings.svg',
    prepTime: '20 min',
    methodZh: '煎',
    methodEn: 'Pan-fry',
    tipZh: '雞中翼劃刀醃15分鐘，中小火慢煎至兩面金黃香脆熟透。',
    tipEn: 'Score and marinate chicken wings 15 mins; pan-fry on medium-low heat until golden brown and crispy.',
    ingredients: [
      { zh: '雞中翼', en: 'Mid-joint chicken wings' },
      { zh: '蒜頭', en: 'Garlic' },
      { zh: '豉油', en: 'Soy sauce' },
      { zh: '胡椒粉', en: 'White pepper' }
    ]
  },
  {
    id: 'okra-pork-slices',
    homeMenu: true,
    category: 'meat',
    zh: '秋葵炒肉片',
    en: 'Stir-Fried Okra with Pork Slices',
    image: 'images/okra-pork-slices.svg',
    prepTime: '15 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '秋葵先汆水1分鐘切斜段，與醃好嘅豬肉片及蒜蓉大火快炒。',
    tipEn: 'Blanch okra 1 min and slice diagonally; stir-fry quickly with marinated pork slices and garlic.',
    ingredients: [
      { zh: '秋葵', en: 'Okra' },
      { zh: '豬肉片', en: 'Sliced pork' },
      { zh: '蒜頭', en: 'Garlic' },
      { zh: '豉油', en: 'Soy sauce' }
    ]
  },
  {
    id: 'steamed-grass-carp-belly',
    homeMenu: true,
    category: 'seafood',
    zh: '清蒸鯇魚腩',
    en: 'Steamed Grass Carp Belly',
    image: 'images/steamed-grass-carp-belly.svg',
    prepTime: '18 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '鯇魚腩洗淨印乾，鋪薑絲（可加少許豆豉或陳皮），大火蒸約8-10分鐘淋蒸魚豉油。',
    tipEn: 'Clean and pat dry fish belly, top with shredded ginger (and optional black beans), steam 8–10 mins & add soy sauce.',
    ingredients: [
      { zh: '鯇魚腩', en: 'Grass carp belly' },
      { zh: '薑絲', en: 'Shredded ginger' },
      { zh: '蔥絲', en: 'Shredded scallions' },
      { zh: '豆豉（可選）', en: 'Fermented black beans (optional)' },
      { zh: '蒸魚豉油', en: 'Steamed fish soy sauce' }
    ]
  },
  {
    id: 'okra-steamed-egg',
    homeMenu: true,
    category: 'egg-tofu',
    zh: '秋葵蒸水蛋',
    en: 'Steamed Silky Egg Custard with Okra',
    image: 'images/okra-steamed-egg.svg',
    prepTime: '15 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '蛋液加1.5倍溫水過篩，面頭放秋葵星星切片，中小火蓋碟蒸8-10分鐘淋少許豉油。',
    tipEn: 'Whisk eggs with 1.5x warm water, strain, arrange sliced okra stars on top, steam gently 8–10 mins & drizzle soy sauce.',
    ingredients: [
      { zh: '雞蛋（3-4隻）', en: 'Eggs (3–4 pcs)' },
      { zh: '秋葵', en: 'Okra' },
      { zh: '豉油', en: 'Soy sauce' }
    ]
  },
  {
    id: 'dried-shrimp-steamed-egg',
    homeMenu: true,
    category: 'egg-tofu',
    zh: '蝦米蒸水蛋',
    en: 'Steamed Silky Egg Custard with Dried Shrimp',
    image: 'images/dried-shrimp-steamed-egg.svg',
    prepTime: '18 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '蝦米浸軟切碎略炒香，蛋液加1.5倍溫水過篩蒸熟，面頭放蝦米、蔥花及豉油。',
    tipEn: 'Soak and lightly sauté chopped dried shrimp; steam silky eggs gently and top with dried shrimp, scallions & soy sauce.',
    ingredients: [
      { zh: '雞蛋（3-4隻）', en: 'Eggs (3–4 pcs)' },
      { zh: '蝦米', en: 'Dried shrimp' },
      { zh: '蔥花', en: 'Chopped scallions' },
      { zh: '豉油', en: 'Soy sauce' }
    ]
  },
  {
    id: 'dumplings',
    homeMenu: true,
    category: 'meat',
    zh: '餃子',
    en: 'Dumplings (Boiled or Pan-Fried)',
    image: 'images/dumplings.svg',
    prepTime: '12 min',
    methodZh: '煎／烚',
    methodEn: 'Boil / Pan-fry',
    tipZh: '水滾烚熟（加兩次凍水滾起）或用平底鑊煎至金黃脆底鍋貼。',
    tipEn: 'Boil in water until cooked through, or pan-fry with a splash of water until bottoms are golden and crispy.',
    ingredients: [
      { zh: '鮮肉／急凍餃子', en: 'Dumplings (fresh or frozen)' },
      { zh: '醋及豉油', en: 'Vinegar & soy sauce (dipping)' }
    ]
  },
  {
    id: 'steamed-pumpkin-pork',
    homeMenu: true,
    category: 'meat',
    zh: '南瓜蒸肉',
    en: 'Steamed Pork with Pumpkin',
    image: 'images/steamed-pumpkin-pork.svg',
    prepTime: '25 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '南瓜切件鋪碟底，上面放醃好嘅豬肉片或排骨，大火蒸約18-20分鐘至南瓜軟甜。',
    tipEn: 'Arrange pumpkin chunks on plate, top with marinated pork slices or ribs, steam 18–20 mins until tender.',
    ingredients: [
      { zh: '南瓜', en: 'Pumpkin / Kabocha' },
      { zh: '豬肉片／排骨', en: 'Pork slices or ribs' },
      { zh: '蒜蓉', en: 'Minced garlic' },
      { zh: '豆豉（可選）', en: 'Fermented black beans (optional)' }
    ]
  },
  {
    id: 'black-bean-clams',
    homeMenu: true,
    category: 'seafood',
    zh: '豉椒炒蜆',
    en: 'Stir-Fried Clams with Black Bean Sauce',
    image: 'images/black-bean-clams.svg',
    prepTime: '15 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '蜆先用鹽水浸吐沙洗淨，爆香蒜蓉、豆豉、薑片及椒絲，大火炒至蜆開口勾薄芡。',
    tipEn: 'Soak clams in salted water to purge sand; stir-fry on high heat with garlic, black beans, ginger & peppers until open.',
    ingredients: [
      { zh: '沙白／花蜆', en: 'Fresh clams' },
      { zh: '豆豉', en: 'Fermented black beans' },
      { zh: '青紅椒／甜椒', en: 'Bell peppers / chili' },
      { zh: '蒜頭及薑片', en: 'Garlic & ginger slices' },
      { zh: '蔥段', en: 'Scallions' }
    ]
  },
  {
    id: 'broccoli-pork-slices',
    homeMenu: true,
    category: 'meat',
    zh: '西蘭花炒肉片',
    en: 'Stir-Fried Pork Slices with Broccoli',
    image: 'images/broccoli-pork-slices.svg',
    prepTime: '15 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '西蘭花先汆水保持翠綠，豬肉片快炒後加入西蘭花、蒜蓉及少許蠔油兜勻。',
    tipEn: 'Blanch broccoli first; stir-fry marinated pork slices, then toss together with broccoli, garlic & oyster sauce.',
    ingredients: [
      { zh: '西蘭花', en: 'Broccoli' },
      { zh: '豬肉片', en: 'Sliced pork' },
      { zh: '蒜頭', en: 'Garlic' },
      { zh: '蠔油', en: 'Oyster sauce' }
    ]
  },
  {
    id: 'choy-sum-beef',
    homeMenu: true,
    category: 'meat',
    zh: '菜心炒牛肉',
    en: 'Stir-Fried Beef with Choy Sum',
    image: 'images/choy-sum-beef.svg',
    prepTime: '15 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '牛肉片醃好快炒至八成熟盛起，炒香菜心後回鍋牛肉大火拌勻。',
    tipEn: 'Quickly sear marinated beef to 80% done, stir-fry choy sum with garlic & ginger, then toss beef back in.',
    ingredients: [
      { zh: '菜心', en: 'Choy sum' },
      { zh: '牛肉片', en: 'Sliced beef' },
      { zh: '蒜頭及薑片', en: 'Garlic & ginger' },
      { zh: '蠔油', en: 'Oyster sauce' }
    ]
  },
  {
    id: 'steamed-sweet-corn',
    homeMenu: true,
    category: 'veg',
    zh: '蒸粟米',
    en: 'Steamed Sweet Corn',
    image: 'images/steamed-sweet-corn.svg',
    prepTime: '15 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '粟米去衣洗淨切段，水滾大火蒸約12-15分鐘即成，清甜健康。',
    tipEn: 'Husk, wash, and cut sweet corn into chunks; steam over boiling water for 12–15 mins.',
    ingredients: [
      { zh: '鮮甜粟米', en: 'Fresh sweet corn' }
    ]
  },
  {
    id: 'stir-fried-shredded-potatoes',
    homeMenu: true,
    category: 'veg',
    zh: '炒薯絲',
    en: 'Stir-Fried Shredded Potatoes',
    image: 'images/stir-fried-shredded-potatoes.svg',
    prepTime: '15 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '薯仔切幼絲浸水沖去澱粉質再瀝乾，爆香蒜蓉大火快炒保持爽脆（可加少許白醋）。',
    tipEn: 'Julienne potatoes, rinse well in water and drain; stir-fry quickly with garlic to keep crisp (optional splash of vinegar).',
    ingredients: [
      { zh: '薯仔（2個）', en: 'Potatoes (2 pcs)' },
      { zh: '蒜頭', en: 'Garlic' },
      { zh: '蔥花', en: 'Scallions' }
    ]
  },
  {
    id: 'double-boiled-lean-pork-soup',
    homeMenu: true,
    category: 'soup',
    zh: '燉瘦肉湯',
    en: 'Double-Boiled Lean Pork Soup',
    image: 'images/double-boiled-lean-pork-soup.svg',
    prepTime: '120 min',
    methodZh: '燉湯',
    methodEn: 'Double-boil',
    tipZh: '瘦肉切粒汆水，加清水、薑片、紅棗（或枸杞）放入燉盅，隔水燉約2小時清甜滋補。',
    tipEn: 'Blanch diced lean pork, place in double-boiler with water, ginger, red dates & goji berries, steam gently for ~2 hours.',
    ingredients: [
      { zh: '瘦肉', en: 'Lean pork' },
      { zh: '紅棗／蜜棗', en: 'Red dates / candied dates' },
      { zh: '枸杞（可選）', en: 'Goji berries (optional)' },
      { zh: '薑片', en: 'Ginger slices' }
    ]
  },

  // ==========================================================
  // 🍽️ 其他經典廣東家常菜 MORE CLASSIC CANTONESE DISHES
  // ==========================================================
  {
    id: 'pan-fried-pork-chop',
    category: 'meat',
    zh: '香煎豬扒',
    en: 'Pan-Fried Pork Chop',
    image: 'images/pan-fried-pork-chop.jpg',
    prepTime: '20 min',
    methodZh: '煎',
    methodEn: 'Pan-fry',
    tipZh: '先用刀背拍鬆豬扒，醃15分鐘再中火煎至兩面金黃。',
    tipEn: 'Tenderize pork chops with back of knife, marinate 15 mins, pan-fry until golden brown.',
    ingredients: [
      { zh: '豬扒', en: 'Pork chops' },
      { zh: '蒜頭', en: 'Garlic' },
      { zh: '豉油', en: 'Soy sauce' },
      { zh: '生粉', en: 'Cornstarch' },
      { zh: '蔥花', en: 'Scallions' }
    ]
  },
  {
    id: 'soy-sauce-chicken-wings',
    category: 'meat',
    zh: '豉油雞翼',
    en: 'Soy Sauce Chicken Wings',
    image: 'images/soy-sauce-chicken-wings.jpg',
    prepTime: '25 min',
    methodZh: '燜',
    methodEn: 'Braise',
    tipZh: '雞翼略煎至微黃，加老抽、生抽、冰糖及薑片燜煮收汁。',
    tipEn: 'Sear wings lightly, then braise with light & dark soy sauce, rock sugar, and ginger until glazed.',
    ingredients: [
      { zh: '雞中翼', en: 'Mid-joint chicken wings' },
      { zh: '薑片', en: 'Ginger slices' },
      { zh: '生抽及老抽', en: 'Light & dark soy sauce' },
      { zh: '冰糖', en: 'Rock sugar' }
    ]
  },
  {
    id: 'steamed-mushroom-chicken',
    category: 'meat',
    zh: '冬菇蒸雞',
    en: 'Steamed Chicken with Shiitake Mushrooms',
    image: 'images/steamed-mushroom-chicken.jpg',
    prepTime: '30 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '冬菇預先浸軟切片，同雞件、薑絲醃好後大火蒸15分鐘。',
    tipEn: 'Soak and slice dried shiitake mushrooms, marinate with chicken and ginger, steam 15 mins.',
    ingredients: [
      { zh: '雞件／雞扒', en: 'Chicken pieces / thighs' },
      { zh: '冬菇', en: 'Dried shiitake mushrooms' },
      { zh: '薑絲', en: 'Shredded ginger' },
      { zh: '枸杞（可選）', en: 'Goji berries (optional)' },
      { zh: '蔥', en: 'Scallions' }
    ]
  },
  {
    id: 'beef-broccoli',
    category: 'meat',
    zh: '西蘭花炒牛肉',
    en: 'Stir-Fried Beef with Broccoli',
    image: 'images/beef-broccoli.jpg',
    prepTime: '20 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '西蘭花先汆水，牛肉快炒至八成熟後回鍋同炒加少許蠔油。',
    tipEn: 'Blanch broccoli first; sear marinated beef quickly, toss together with garlic and oyster sauce.',
    ingredients: [
      { zh: '牛肉片', en: 'Sliced beef' },
      { zh: '西蘭花', en: 'Broccoli' },
      { zh: '蒜頭', en: 'Garlic' },
      { zh: '蠔油', en: 'Oyster sauce' }
    ]
  },
  {
    id: 'pan-fried-fish',
    category: 'seafood',
    zh: '香煎紅衫魚',
    en: 'Pan-Fried Fish (Golden Threadfin Bream)',
    image: 'images/pan-fried-fish.jpg',
    prepTime: '20 min',
    methodZh: '煎',
    methodEn: 'Pan-fry',
    tipZh: '魚身印乾水分抹少許鹽，熱鑊下薑片中火煎至兩面金黃香脆。',
    tipEn: 'Pat fish completely dry, rub with a pinch of salt, pan-fry with ginger until skin is crisp and golden.',
    ingredients: [
      { zh: '紅衫魚（或當日鮮魚）', en: 'Red fish / Golden threadfin bream' },
      { zh: '薑片', en: 'Ginger slices' },
      { zh: '豉油', en: 'Soy sauce' },
      { zh: '鹽', en: 'Salt' }
    ]
  },
  {
    id: 'steamed-fish',
    category: 'seafood',
    zh: '清蒸魚',
    en: 'Cantonese Steamed Fish with Ginger & Scallion',
    image: 'images/steamed-fish.jpg',
    prepTime: '20 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '水滾大火蒸約8-10分鐘，倒去腥水，鋪蔥絲淋滾油及蒸魚豉油。',
    tipEn: 'Steam over boiling water 8–10 mins, discard water, top with scallions, hot oil & steamed fish soy sauce.',
    ingredients: [
      { zh: '新鮮海魚（如石斑／倉魚）', en: 'Fresh whole fish (garoupa / pomfret)' },
      { zh: '薑絲', en: 'Shredded ginger' },
      { zh: '蔥絲', en: 'Shredded scallions' },
      { zh: '芫荽', en: 'Cilantro' },
      { zh: '蒸魚豉油', en: 'Steamed fish soy sauce' }
    ]
  },
  {
    id: 'prawn-scrambled-eggs',
    category: 'seafood',
    zh: '滑蛋蝦仁',
    en: 'Scrambled Eggs with Prawns',
    image: 'images/prawn-scrambled-eggs.jpg',
    prepTime: '15 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '蝦仁先炒熟盛起，轉細火落蛋液輕推至剛剛凝固即熄火保持嫩滑。',
    tipEn: 'Cook prawns first, then pour in beaten eggs over low heat and fold gently until silky.',
    ingredients: [
      { zh: '中蝦／蝦仁', en: 'Fresh prawns / shrimp' },
      { zh: '雞蛋（4隻）', en: 'Eggs (4 pcs)' },
      { zh: '蔥花', en: 'Chopped scallions' }
    ]
  },
  {
    id: 'garlic-choy-sum',
    category: 'veg',
    zh: '蒜蓉炒菜心',
    en: 'Stir-Fried Choy Sum with Garlic',
    image: 'images/garlic-choy-sum.jpg',
    prepTime: '10 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '蒜蓉爆香，先炒菜莖再落菜葉大火快炒，加少許鹽調味。',
    tipEn: 'Sauté minced garlic, stir-fry choy sum stems first then leaves on high heat with a pinch of salt.',
    ingredients: [
      { zh: '菜心', en: 'Choy sum' },
      { zh: '蒜頭', en: 'Garlic' }
    ]
  },
  {
    id: 'garlic-gai-lan',
    category: 'veg',
    zh: '蒜蓉炒芥蘭',
    en: 'Stir-Fried Gai Lan (Chinese Broccoli)',
    image: 'images/garlic-gai-lan.jpg',
    prepTime: '12 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '芥蘭梗削去硬皮，加少許薑片、蒜蓉同少少糖大火快炒更爽甜。',
    tipEn: 'Peel tough stems, stir-fry quickly with garlic, ginger, and a pinch of sugar for sweetness.',
    ingredients: [
      { zh: '芥蘭', en: 'Gai lan (Chinese broccoli)' },
      { zh: '蒜頭', en: 'Garlic' },
      { zh: '薑片', en: 'Ginger slices' }
    ]
  },
  {
    id: 'tomato-scrambled-eggs',
    category: 'egg-tofu',
    zh: '番茄炒蛋',
    en: 'Stir-Fried Tomato & Scrambled Eggs',
    image: 'images/tomato-scrambled-eggs.jpg',
    prepTime: '12 min',
    methodZh: '炒',
    methodEn: 'Stir-fry',
    tipZh: '先炒好滑蛋盛起，番茄煮軟出汁加少許糖，最後放回雞蛋拌勻。',
    tipEn: 'Scramble eggs softly and set aside; cook tomatoes with a pinch of sugar, then fold eggs back in.',
    ingredients: [
      { zh: '番茄（2-3個）', en: 'Tomatoes (2–3 pcs)' },
      { zh: '雞蛋（4隻）', en: 'Eggs (4 pcs)' },
      { zh: '蔥花', en: 'Scallions' }
    ]
  },
  {
    id: 'steamed-egg-custard',
    category: 'egg-tofu',
    zh: '肉碎蒸水蛋',
    en: 'Steamed Silky Egg Custard with Minced Pork',
    image: 'images/steamed-egg-custard.jpg',
    prepTime: '18 min',
    methodZh: '蒸',
    methodEn: 'Steam',
    tipZh: '蛋液加1.5倍溫水過篩，中小火蓋碟蒸8-10分鐘，淋上炒香肉碎同豉油。',
    tipEn: 'Whisk eggs with 1.5x warm water, strain, steam gently 8–10 mins, top with savory minced pork & soy sauce.',
    ingredients: [
      { zh: '雞蛋（3-4隻）', en: 'Eggs (3–4 pcs)' },
      { zh: '少許免治豬肉', en: 'Minced pork (small amount)' },
      { zh: '蔥花', en: 'Scallions' },
      { zh: '豉油', en: 'Soy sauce' }
    ]
  },
  {
    id: 'braised-tofu',
    category: 'egg-tofu',
    zh: '紅燒豆腐',
    en: 'Braised Tofu with Mushrooms',
    image: 'images/braised-tofu.jpg',
    prepTime: '18 min',
    methodZh: '燜',
    methodEn: 'Braise',
    tipZh: '老豆腐煎至兩面金黃，加入冬菇片同蠔油芡汁燜煮5分鐘。',
    tipEn: 'Pan-fry firm tofu slices until golden, then braise with sliced mushrooms in savory oyster sauce glaze.',
    ingredients: [
      { zh: '硬豆腐／布包豆腐', en: 'Firm tofu' },
      { zh: '冬菇', en: 'Shiitake mushrooms' },
      { zh: '紅蘿蔔（少許）', en: 'Carrot (a few slices)' },
      { zh: '蠔油', en: 'Oyster sauce' },
      { zh: '蔥', en: 'Scallions' }
    ]
  },
  {
    id: 'carrot-pork-soup',
    category: 'soup',
    zh: '青紅蘿蔔豬骨湯',
    en: 'Green & Red Carrot Pork Bone Soup',
    image: 'images/carrot-pork-soup.jpg',
    prepTime: '90 min',
    methodZh: '老火湯',
    methodEn: 'Slow boil',
    tipZh: '豬骨汆水後，與青紅蘿蔔、蜜棗同煲約1.5小時，清甜潤肺。',
    tipEn: 'Blanch pork bones, slow-boil with green radish, carrots, and candied dates for ~1.5 hours.',
    ingredients: [
      { zh: '青蘿蔔', en: 'Green radish' },
      { zh: '紅蘿蔔', en: 'Carrots' },
      { zh: '豬骨／西施骨', en: 'Pork soup bones' },
      { zh: '蜜棗（2粒）', en: 'Candied dates (2 pcs)' },
      { zh: '粟米（可選）', en: 'Sweet corn (optional)' }
    ]
  }
];
