import { ingredients } from '../data.js';
import { calculateMealMacros, perPieceMacros } from './calculator.js';

let activeModal = null;

export function openModal(meal, gender) {
  if (activeModal) _remove(activeModal, true);

  const total = calculateMealMacros(meal, gender);
  const pp    = perPieceMacros(meal, gender); // null if not portioned

  // For portioned meals: main chips show per-piece values; for others: total
  const display = pp ?? total;
  const kcalKey  = pp ? `ккал / 1 ${pp.unit.replace(/а$/, '').replace(/ка$/, 'ок')}` : 'ккал';
  const macroKey = pp ? `на 1 ${pp.unit.replace(/а$/, '').replace(/ка$/, 'ок')}` : 'г';

  // "Порция: X шт = Y ккал" summary line for portioned meals
  const portionSummary = pp ? `
    <div class="modal-portion-summary">
      Ваша порция: <strong>${pp.count} ${pp.unit}</strong>
      <span class="mps-sep">·</span>
      всего <strong>${total.kcal} ккал</strong>
      <span class="mps-sep">·</span>
      Б <strong>${total.protein}г</strong>
      Ж <strong>${total.fat}г</strong>
      У <strong>${total.carbs}г</strong>
    </div>` : '';

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="${meal.name}">
      <button class="modal-close" aria-label="Закрыть">✕</button>
      <div class="modal-img-wrap">
        <img class="modal-img" src="${meal.image}" alt="${meal.name}">
        <div class="modal-img-grad"></div>
        <div class="modal-img-title">
          <span class="modal-img-emoji">${meal.emoji}</span>
          <span>${meal.name}</span>
        </div>
      </div>

      <div class="modal-body">
        <div class="modal-macros">
          <div class="modal-macro modal-macro--kcal">
            <span class="modal-macro-val">${display.kcal}</span>
            <span class="modal-macro-key">${kcalKey}</span>
          </div>
          <div class="modal-macro">
            <span class="modal-macro-val">${display.protein}<small>г</small></span>
            <span class="modal-macro-key">белки</span>
          </div>
          <div class="modal-macro">
            <span class="modal-macro-val">${display.fat}<small>г</small></span>
            <span class="modal-macro-key">жиры</span>
          </div>
          <div class="modal-macro">
            <span class="modal-macro-val">${display.carbs}<small>г</small></span>
            <span class="modal-macro-key">углеводы</span>
          </div>
        </div>

        ${portionSummary}

        <div class="modal-section">
          <h3 class="modal-section-title">Ингредиенты на порцию</h3>
          <ul class="modal-ing-list">
            ${meal.ingredients.map(item => {
              const ing = ingredients[item.id];
              const g   = typeof item.grams === 'object' ? item.grams[gender] : item.grams;
              const gPer = pp ? ` <span class="ing-per-piece">(${Math.round(g / pp.count)} г/шт)</span>` : '';
              return `<li class="modal-ing-item">
                <span class="modal-ing-name">${ing?.name ?? item.id}${gPer}</span>
                <span class="modal-ing-g">${g} г</span>
              </li>`;
            }).join('')}
          </ul>
        </div>

        <div class="modal-section">
          <h3 class="modal-section-title">Приготовление</h3>
          <ol class="modal-recipe">
            ${meal.recipe.map(step => `<li>${step}</li>`).join('')}
          </ol>
        </div>
      </div>
    </div>
  `;

  overlay.addEventListener('click', e => {
    if (e.target === overlay || e.target.closest('.modal-close')) closeModal();
  });

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => overlay.classList.add('active'));
  });
  activeModal = overlay;
}

export function closeModal() {
  if (!activeModal) return;
  _remove(activeModal, false);
  activeModal = null;
}

function _remove(el, immediate) {
  document.body.style.overflow = '';
  if (immediate) {
    el.remove();
    return;
  }
  el.classList.remove('active');
  el.addEventListener('transitionend', () => el.remove(), { once: true });
}
