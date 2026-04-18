export const vegetables = [
  { id: 'broccoli', name: "Брокколи", kcal: 34, emoji: "🥦" },
  { id: 'carrot',   name: "Морковь",  kcal: 41, emoji: "🥕" },
  { id: 'cucumber', name: "Огурцы",   kcal: 15, emoji: "🥒" },
  { id: 'tomato',   name: "Помидоры", kcal: 18, emoji: "🍅" },
  { id: 'cabbage',  name: "Капуста",  kcal: 25, emoji: "🥬" },
  { id: 'pepper',   name: "Перец",    kcal: 31, emoji: "🫑" },
];

// per 100g
export const ingredients = {
  cottage_cheese: { name: "Творог",    kcal: 120, protein: 17, fat: 5,  carbs: 3  },
  chicken:        { name: "Курица",    kcal: 165, protein: 31, fat: 4,  carbs: 0  },
  fish:           { name: "Рыба",      kcal: 140, protein: 22, fat: 6,  carbs: 0  },
  shrimp:         { name: "Креветки",  kcal: 100, protein: 20, fat: 1,  carbs: 0  },
  egg:            { name: "Яйцо",      kcal: 70,  protein: 6,  fat: 5,  carbs: 0  },
  pasta:          { name: "Макароны",  kcal: 350, protein: 12, fat: 2,  carbs: 70 },
  rice:           { name: "Рис",       kcal: 340, protein: 7,  fat: 1,  carbs: 75 },
  flour:          { name: "Мука",      kcal: 330, protein: 10, fat: 1,  carbs: 70 },
  oil:            { name: "Масло",     kcal: 900, protein: 0,  fat: 99, carbs: 0  },
};

export const meals = {
  syrniki: {
    id: "syrniki", name: "Сырники", image: "./images/syrniki.jpg",
    category: "breakfast", emoji: "🍰",
    pieces: { female: 3, male: 4, unit: "шт" },
    ingredients: [
      { id: "cottage_cheese", grams: { female: 180, male: 250 } },
      { id: "egg",            grams: { female: 50,  male: 100 } },
      { id: "flour",          grams: { female: 30,  male: 40  } },
    ],
    recipe: [
      "Смешать творог, яйцо и муку до однородной массы",
      "Сформировать круглые сырники (∅ 7–8 см), слегка обвалять в муке",
      "Готовить в духовке 12–15 мин при 180°C или на сковороде по 3–4 мин с каждой стороны",
    ],
  },
  zapekanka: {
    id: "zapekanka", name: "Запеканка", image: "./images/zapekanka.jpg",
    category: "breakfast", emoji: "🍰",
    pieces: { female: 2, male: 3, unit: "кусочка" },
    ingredients: [
      { id: "cottage_cheese", grams: { female: 200, male: 280 } },
      { id: "egg",            grams: { female: 50,  male: 100 } },
      { id: "flour",          grams: { female: 20,  male: 30  } },
    ],
    recipe: [
      "Смешать творог, яйца и муку до однородности",
      "Вылить в форму для запекания, смазанную маслом",
      "Запекать при 180°C 30–35 мин до золотистой корочки",
    ],
  },
  cottage_muffins: {
    id: "cottage_muffins", name: "Творожные кексы", image: "./images/muffins.jpg",
    category: "breakfast", emoji: "🍰",
    pieces: { female: 2, male: 3, unit: "шт" },
    ingredients: [
      { id: "cottage_cheese", grams: { female: 180, male: 250 } },
      { id: "egg",            grams: { female: 50,  male: 100 } },
      { id: "flour",          grams: { female: 40,  male: 60  } },
    ],
    recipe: [
      "Смешать творог, яйца, муку и щепотку соли",
      "Разлить тесто по формочкам для маффинов на ⅔ высоты",
      "Запекать 20–25 мин при 180°C",
    ],
  },
  chicken_salad: {
    id: "chicken_salad", name: "Салат с курицей", image: "./images/chicken_salad.jpg",
    category: "snack", emoji: "🥗",
    ingredients: [
      { id: "chicken", grams: { female: 150, male: 220 } },
      { id: "egg",     grams: { female: 50,  male: 100 } },
      { id: "oil",     grams: { female: 5,   male: 10  } },
    ],
    recipe: [
      "Отварить или запечь куриное филе, остудить и нарезать кубиками",
      "Нарезать яйца, добавить свежие овощи по вкусу",
      "Заправить оливковым маслом и лимонным соком, посолить",
    ],
  },
  tuna_salad: {
    id: "tuna_salad", name: "Салат с тунцом", image: "./images/tuna_salad.jpg",
    category: "snack", emoji: "🥗",
    ingredients: [
      { id: "fish", grams: { female: 150, male: 200 } },
      { id: "egg",  grams: { female: 50,  male: 100 } },
      { id: "oil",  grams: { female: 5,   male: 10  } },
    ],
    recipe: [
      "Тунец из банки слить, слегка размять вилкой",
      "Нарезать яйца и свежие овощи",
      "Смешать, заправить маслом или натуральным йогуртом",
    ],
  },
  veg_egg: {
    id: "veg_egg", name: "Овощи + яйцо", image: "./images/veg_egg.jpg",
    category: "snack", emoji: "🥗",
    ingredients: [
      { id: "egg", grams: { female: 100, male: 150 } },
      { id: "oil", grams: { female: 5,   male: 5   } },
    ],
    recipe: [
      "Сварить яйца вкрутую (8–10 мин), остудить и очистить",
      "Нарезать любые свежие овощи из списка",
      "Подать вместе, посолить, добавить зелень по вкусу",
    ],
  },
  shrimp_pasta: {
    id: "shrimp_pasta", name: "Паста с креветками", image: "./images/shrimp_pasta.jpg",
    category: "lunch", emoji: "🍝",
    ingredients: [
      { id: "pasta",  grams: { female: 80,  male: 120 } },
      { id: "shrimp", grams: { female: 150, male: 200 } },
      { id: "oil",    grams: { female: 10,  male: 15  } },
    ],
    recipe: [
      "Отварить макароны al dente согласно инструкции на упаковке",
      "Обжарить креветки с чесноком на оливковом масле 3–4 мин",
      "Смешать пасту с креветками, посолить, добавить зелень",
    ],
  },
  chicken_rice: {
    id: "chicken_rice", name: "Рис + курица", image: "./images/chicken_rice.jpg",
    category: "lunch", emoji: "🍝",
    ingredients: [
      { id: "rice",    grams: { female: 80,  male: 120 } },
      { id: "chicken", grams: { female: 150, male: 220 } },
      { id: "oil",     grams: { female: 5,   male: 10  } },
    ],
    recipe: [
      "Промыть рис, варить 18–20 мин в подсолённой воде",
      "Куриное филе нарезать, обжарить или запечь до готовности",
      "Подавать вместе с любыми овощами из списка",
    ],
  },
  chicken_pasta: {
    id: "chicken_pasta", name: "Паста с курицей", image: "./images/chicken_pasta.jpg",
    category: "lunch", emoji: "🍝",
    ingredients: [
      { id: "pasta",   grams: { female: 80,  male: 120 } },
      { id: "chicken", grams: { female: 150, male: 220 } },
      { id: "oil",     grams: { female: 10,  male: 15  } },
    ],
    recipe: [
      "Отварить пасту al dente",
      "Куриное филе нарезать кубиками, обжарить с чесноком и специями",
      "Смешать пасту с курицей, добавить масло, посолить",
    ],
  },
  fish_veg: {
    id: "fish_veg", name: "Рыба + овощи", image: "./images/fish_veg.jpg",
    category: "dinner", emoji: "🐟",
    ingredients: [
      { id: "fish", grams: { female: 200, male: 280 } },
      { id: "oil",  grams: { female: 5,   male: 10  } },
    ],
    recipe: [
      "Рыбу промыть, просушить, сбрызнуть лимонным соком",
      "Выложить на противень с нарезанными овощами, смазать маслом",
      "Запекать при 200°C 20–25 мин",
    ],
  },
  shrimp_veg: {
    id: "shrimp_veg", name: "Креветки + овощи", image: "./images/shrimp_veg.jpg",
    category: "dinner", emoji: "🐟",
    ingredients: [
      { id: "shrimp", grams: { female: 200, male: 280 } },
      { id: "oil",    grams: { female: 5,   male: 10  } },
    ],
    recipe: [
      "Обжарить креветки с чесноком и паприкой 3–5 мин",
      "Добавить нарезанные овощи из выбранного списка",
      "Тушить ещё 5–7 мин, приправить по вкусу",
    ],
  },
  fish_bowl: {
    id: "fish_bowl", name: "Рыбный боул", image: "./images/fish_bowl.jpg",
    category: "dinner", emoji: "🐟",
    ingredients: [
      { id: "fish", grams: { female: 180, male: 260 } },
      { id: "rice", grams: { female: 60,  male: 80  } },
      { id: "oil",  grams: { female: 5,   male: 10  } },
    ],
    recipe: [
      "Отварить рис",
      "Запечь или обжарить рыбу при 200°C 15–20 мин",
      "Собрать боул: рис → рыба → свежие овощи → заправка из масла и лимона",
    ],
  },
};

export const weekPlan = [
  { day: 1, breakfast: "syrniki",         snack: "chicken_salad", lunch: "shrimp_pasta",  dinner: "fish_veg"   },
  { day: 2, breakfast: "syrniki",         snack: "chicken_salad", lunch: "shrimp_pasta",  dinner: "fish_veg"   },
  { day: 3, breakfast: "zapekanka",       snack: "tuna_salad",    lunch: "chicken_rice",  dinner: "shrimp_veg" },
  { day: 4, breakfast: "zapekanka",       snack: "tuna_salad",    lunch: "chicken_rice",  dinner: "shrimp_veg" },
  { day: 5, breakfast: "cottage_muffins", snack: "veg_egg",       lunch: "chicken_pasta", dinner: "fish_bowl"  },
  { day: 6, breakfast: "cottage_muffins", snack: "veg_egg",       lunch: "chicken_pasta", dinner: "fish_bowl"  },
  { day: 7, breakfast: "cottage_muffins", snack: "veg_egg",       lunch: "chicken_pasta", dinner: "fish_bowl"  },
];

export const categoryMeta = {
  breakfast: { label: "Завтрак", emoji: "🍰" },
  snack:     { label: "Перекус", emoji: "🥗" },
  lunch:     { label: "Обед",    emoji: "🍝" },
  dinner:    { label: "Ужин",    emoji: "🐟" },
};

export const mealsByCategory = {
  breakfast: ["syrniki", "zapekanka", "cottage_muffins"],
  snack:     ["chicken_salad", "tuna_salad", "veg_egg"],
  lunch:     ["shrimp_pasta", "chicken_rice", "chicken_pasta"],
  dinner:    ["fish_veg", "shrimp_veg", "fish_bowl"],
};
