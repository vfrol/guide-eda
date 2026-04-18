import { meals, ingredients, vegetables, weekPlan, categoryMeta, mealsByCategory } from './data.js';
import { calculateMealMacros, calculateDayTotals, perPieceMacros } from './components/calculator.js';
import { calculateShoppingList } from './components/shopping.js';
import { openModal, closeModal } from './components/modal.js';

// ─── STATE ──────────────────────────────────────────────────────────────────

const state = {
  gender:      localStorage.getItem('np_gender') || 'female',
  currentDay:  parseInt(localStorage.getItem('np_day') || '0', 10),
  plan:        JSON.parse(localStorage.getItem('np_plan'))    || weekPlan.map(d => ({ ...d })),
  checked:     JSON.parse(localStorage.getItem('np_checked')) || {},
  selVegs:     JSON.parse(localStorage.getItem('np_vegs'))    || [],
};

function save() {
  localStorage.setItem('np_gender',  state.gender);
  localStorage.setItem('np_day',     state.currentDay);
  localStorage.setItem('np_plan',    JSON.stringify(state.plan));
  localStorage.setItem('np_checked', JSON.stringify(state.checked));
  localStorage.setItem('np_vegs',    JSON.stringify(state.selVegs));
}

// ─── RENDER HELPERS ─────────────────────────────────────────────────────────

function $(id) { return document.getElementById(id); }

function syncGenderBtns() {
  document.querySelectorAll('.gender-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.gender === state.gender)
  );
}

// ─── DASHBOARD ──────────────────────────────────────────────────────────────

function renderDashboard() {
  const t = calculateDayTotals(state.plan[state.currentDay], meals, state.gender);
  const target = state.gender === 'female' ? 1400 : 1900;
  const pct = Math.min(Math.round((t.kcal / target) * 100), 100);

  $('dashboard').innerHTML = `
    <div class="dash-wrap">
      <div class="dash-kcal-block">
        <div class="dash-kcal-main">
          <span class="dash-kcal-num">${t.kcal}</span>
          <span class="dash-kcal-label">/ ${target} ккал</span>
        </div>
        <div class="dash-bar-track">
          <div class="dash-bar-fill" style="width:${pct}%"></div>
        </div>
      </div>
      <div class="dash-macros">
        <div class="dash-macro">
          <span class="dash-m-val">${t.protein}<span class="dash-m-unit">г</span></span>
          <span class="dash-m-key">белки</span>
        </div>
        <div class="dash-macro">
          <span class="dash-m-val">${t.fat}<span class="dash-m-unit">г</span></span>
          <span class="dash-m-key">жиры</span>
        </div>
        <div class="dash-macro">
          <span class="dash-m-val">${t.carbs}<span class="dash-m-unit">г</span></span>
          <span class="dash-m-key">углеводы</span>
        </div>
      </div>
    </div>
  `;
}

// ─── DAY TABS ───────────────────────────────────────────────────────────────

function renderDayTabs() {
  $('day-tabs').innerHTML = state.plan.map((_, i) => `
    <button class="day-tab${i === state.currentDay ? ' active' : ''}" data-day="${i}">
      <span class="day-tab-num">${i + 1}</span>
      <span class="day-tab-lbl">день</span>
    </button>
  `).join('');
}

// ─── PORTION HELPERS ────────────────────────────────────────────────────────

function totalGrams(meal, gender) {
  return meal.ingredients.reduce((sum, item) => {
    const g = typeof item.grams === 'object' ? (item.grams[gender] ?? 0) : item.grams;
    return sum + g;
  }, 0);
}

// ─── MEALS ──────────────────────────────────────────────────────────────────

function renderMeals() {
  const day = state.plan[state.currentDay];
  const slots = Object.entries(categoryMeta);

  $('meals').innerHTML = slots.map(([slot, cat]) => {
    const mealId = day[slot];
    const meal   = meals[mealId];
    if (!meal) return '';
    const m    = calculateMealMacros(meal, state.gender);
    const opts = mealsByCategory[slot];

    const femaleTotal = totalGrams(meal, 'female');
    const maleTotal   = totalGrams(meal, 'male');
    const pp          = perPieceMacros(meal, state.gender); // null for non-portioned

    const ingRows = meal.ingredients.map(item => {
      const name = ingredients[item.id]?.name ?? item.id;
      const gF   = typeof item.grams === 'object' ? item.grams.female : item.grams;
      const gM   = typeof item.grams === 'object' ? item.grams.male   : item.grams;
      return `<div class="portion-row">
        <span class="portion-ing">${name}</span>
        <span class="portion-g${state.gender === 'female' ? ' active' : ''}">${gF} г</span>
        <span class="portion-sep">/</span>
        <span class="portion-g${state.gender === 'male' ? ' active' : ''}">${gM} г</span>
      </div>`;
    }).join('');

    // Header totals: pieces for portioned meals, grams for others
    const fLabel = meal.pieces ? `👩 ${meal.pieces.female} ${meal.pieces.unit}` : `👩 ${femaleTotal} г`;
    const mLabel = meal.pieces ? `👨 ${meal.pieces.male} ${meal.pieces.unit}`   : `👨 ${maleTotal} г`;

    // Per-piece КБЖУ row (only for portioned meals)
    const perPieceRow = pp ? `
      <div class="per-piece-row">
        <span class="per-piece-label">1 ${pp.unit.replace(/а$/, '').replace(/ка$/, 'ок') === pp.unit ? pp.unit : pp.unit.replace(/а$/, '')}:</span>
        <span class="per-piece-val">${pp.kcal} ккал</span>
        <span class="per-piece-dot">·</span>
        <span class="per-piece-val">Б ${pp.protein}г</span>
        <span class="per-piece-dot">·</span>
        <span class="per-piece-val">Ж ${pp.fat}г</span>
        <span class="per-piece-dot">·</span>
        <span class="per-piece-val">У ${pp.carbs}г</span>
      </div>` : '';

    return `
    <div class="meal-card" data-meal-id="${mealId}">
      <div class="meal-img-wrap">
        <img class="meal-img" src="${meal.image}" alt="${meal.name}" loading="lazy">
        <div class="meal-img-overlay"></div>
        <span class="meal-cat-badge">${cat.emoji} ${cat.label}</span>
        <span class="meal-kcal-badge">${m.kcal} ккал</span>
      </div>
      <div class="meal-body">
        <h3 class="meal-name">${meal.name}</h3>

        <div class="meal-macros">
          <span>Б <strong>${m.protein}г</strong></span>
          <span>Ж <strong>${m.fat}г</strong></span>
          <span>У <strong>${m.carbs}г</strong></span>
        </div>

        <div class="portion-block">
          <div class="portion-header">
            <span class="portion-title">Раскладка</span>
            <div class="portion-totals">
              <span class="ptotal${state.gender === 'female' ? ' active' : ''}">${fLabel}</span>
              <span class="ptotal-sep">·</span>
              <span class="ptotal${state.gender === 'male' ? ' active' : ''}">${mLabel}</span>
            </div>
          </div>
          <div class="portion-rows">${ingRows}</div>
          ${perPieceRow}
        </div>

        <div class="meal-actions">
          <select class="meal-swap" data-slot="${slot}">
            ${opts.map(id =>
              `<option value="${id}"${id === mealId ? ' selected' : ''}>${meals[id].name}</option>`
            ).join('')}
          </select>
          <button class="meal-recipe-btn" data-meal-id="${mealId}">Рецепт</button>
        </div>
      </div>
    </div>`;
  }).join('');

  // Open modal on image or recipe button click
  $('meals').querySelectorAll('.meal-img-wrap, .meal-recipe-btn').forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();
      const id = el.closest('[data-meal-id]').dataset.mealId;
      openModal(meals[id], state.gender);
    });
  });

  // Meal swap
  $('meals').querySelectorAll('.meal-swap').forEach(sel => {
    sel.addEventListener('change', () => {
      state.plan[state.currentDay][sel.dataset.slot] = sel.value;
      save();
      renderAll();
    });
  });
}

// ─── VEGETABLES ─────────────────────────────────────────────────────────────

function renderVegetables() {
  $('vegetables').innerHTML = `
    <div class="veg-grid">
      ${vegetables.map(v => {
        const on = state.selVegs.includes(v.id);
        return `
        <label class="veg-chip${on ? ' on' : ''}">
          <input class="veg-cb" type="checkbox" value="${v.id}"${on ? ' checked' : ''}>
          <span class="veg-emoji">${v.emoji}</span>
          <span class="veg-name">${v.name}</span>
          <span class="veg-kcal">${v.kcal}</span>
        </label>`;
      }).join('')}
    </div>
    ${state.selVegs.length ? `
    <p class="veg-hint">
      Выбрано: ${state.selVegs.map(id => vegetables.find(v => v.id === id)?.name).join(', ')}
    </p>` : ''}
  `;

  $('vegetables').querySelectorAll('.veg-cb').forEach(cb => {
    cb.addEventListener('change', () => {
      state.selVegs = cb.checked
        ? [...new Set([...state.selVegs, cb.value])]
        : state.selVegs.filter(v => v !== cb.value);
      save();
      renderVegetables();
    });
  });
}

// ─── SHOPPING LIST ──────────────────────────────────────────────────────────

function renderShopping() {
  const list = calculateShoppingList(state.plan, meals, state.gender);
  const doneCount = list.filter(item => state.checked[item.id]).length;

  $('shopping').innerHTML = `
    <div class="shop-progress">
      <span class="shop-progress-txt">${doneCount} / ${list.length} куплено</span>
      <div class="shop-progress-bar">
        <div class="shop-progress-fill" style="width:${list.length ? Math.round(doneCount/list.length*100) : 0}%"></div>
      </div>
    </div>
    <ul class="shop-list">
      ${list.map(item => {
        const done = !!state.checked[item.id];
        return `
        <li class="shop-item${done ? ' done' : ''}" data-id="${item.id}">
          <label class="shop-label">
            <input class="shop-cb" type="checkbox" value="${item.id}"${done ? ' checked' : ''}>
            <span class="shop-box">${done ? '✓' : ''}</span>
            <span class="shop-name">${item.name}</span>
            <span class="shop-qty">${item.display}</span>
          </label>
        </li>`;
      }).join('')}
    </ul>
    <button class="shop-reset-btn" id="shop-reset">Сбросить отметки</button>
  `;

  $('shopping').querySelectorAll('.shop-cb').forEach(cb => {
    cb.addEventListener('change', () => {
      state.checked[cb.value] = cb.checked;
      save();
      renderShopping();
    });
  });

  document.getElementById('shop-reset')?.addEventListener('click', () => {
    state.checked = {};
    save();
    renderShopping();
  });
}

// ─── RENDER ALL ─────────────────────────────────────────────────────────────

function renderAll() {
  renderDashboard();
  renderDayTabs();
  renderMeals();
  renderVegetables();
  renderShopping();
}

// ─── GLOBAL EVENTS ──────────────────────────────────────────────────────────

function initEvents() {
  // Gender toggle
  document.querySelectorAll('.gender-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.gender = btn.dataset.gender;
      syncGenderBtns();
      save();
      renderAll();
    });
  });

  // Day tab delegation
  $('day-tabs').addEventListener('click', e => {
    const btn = e.target.closest('.day-tab');
    if (!btn) return;
    state.currentDay = parseInt(btn.dataset.day, 10);
    save();
    renderAll();
  });

  // Escape closes modal
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

// ─── BOOT ────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  syncGenderBtns();
  initEvents();
  renderAll();
});
