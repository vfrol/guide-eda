import { ingredients } from '../data.js';

export function calculateMealMacros(meal, gender) {
  let kcal = 0, protein = 0, fat = 0, carbs = 0;
  for (const item of meal.ingredients) {
    const ing = ingredients[item.id];
    if (!ing) continue;
    const g = typeof item.grams === 'object' ? (item.grams[gender] ?? 0) : item.grams;
    const f = g / 100;
    kcal    += (ing.kcal    || 0) * f;
    protein += (ing.protein || 0) * f;
    fat     += (ing.fat     || 0) * f;
    carbs   += (ing.carbs   || 0) * f;
  }
  return {
    kcal:    Math.round(kcal),
    protein: Math.round(protein),
    fat:     Math.round(fat),
    carbs:   Math.round(carbs),
  };
}

// Returns per-piece macros for portioned meals (syrniki, muffins, etc.)
// Returns null for non-portioned meals.
export function perPieceMacros(meal, gender) {
  if (!meal.pieces) return null;
  const total = calculateMealMacros(meal, gender);
  const n = meal.pieces[gender];
  return {
    kcal:    Math.round(total.kcal / n),
    protein: Math.round(total.protein / n),
    fat:     Math.round(total.fat / n),
    carbs:   Math.round(total.carbs / n),
    count:   n,
    unit:    meal.pieces.unit,
  };
}

export function calculateDayTotals(dayPlan, allMeals, gender) {
  const total = { kcal: 0, protein: 0, fat: 0, carbs: 0 };
  for (const slot of ['breakfast', 'snack', 'lunch', 'dinner']) {
    const meal = allMeals[dayPlan[slot]];
    if (!meal) continue;
    const m = calculateMealMacros(meal, gender);
    total.kcal    += m.kcal;
    total.protein += m.protein;
    total.fat     += m.fat;
    total.carbs   += m.carbs;
  }
  return total;
}
