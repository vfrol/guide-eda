import { ingredients } from '../data.js';

export function calculateShoppingList(plan, allMeals, gender) {
  const totals = {};
  for (const day of plan) {
    for (const slot of ['breakfast', 'snack', 'lunch', 'dinner']) {
      const meal = allMeals[day[slot]];
      if (!meal) continue;
      for (const item of meal.ingredients) {
        const g = typeof item.grams === 'object' ? (item.grams[gender] ?? 0) : item.grams;
        totals[item.id] = (totals[item.id] || 0) + g;
      }
    }
  }
  return Object.entries(totals)
    .map(([id, grams]) => ({
      id,
      name:    ingredients[id]?.name || id,
      grams:   Math.round(grams),
      display: grams >= 900
        ? `${(grams / 1000).toFixed(1).replace('.0', '')} кг`
        : `${Math.round(grams)} г`,
    }))
    .sort((a, b) => b.grams - a.grams);
}
