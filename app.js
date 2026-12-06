(() => {
  const STORAGE_KEYS = {
    customDishes: 'hk_dinner_custom_dishes_v1',
    photoOverrides: 'hk_dinner_photo_overrides_v1',
    favorites: 'hk_dinner_favorites_v1',
    history: 'hk_dinner_history_v1',
    draft: 'hk_dinner_draft_v1',
    appearance: 'hk_dinner_appearance_v1',
    storePrefs: 'hk_dinner_store_prefs_v1',
    customRestock: 'hk_dinner_custom_restock_v1',
    weeklyPlan: 'hk_dinner_weekly_plan_v1'
  };

  const THEMES = [
    // Dark Mystical & Space Themes (Featured at top!)
    { id: 'dior-tarot', zh: '🃏 奢金塔羅', en: 'Dior Tarot Gold', swatches: ['#0A0910', '#DFB868', '#2A223A'] },
    { id: 'magic-circle', zh: '🔮 秘境魔法陣', en: 'Arcane Magic Circle', swatches: ['#0D061A', '#C78BFF', '#F2C97D'] },
    { id: 'starry', zh: '🌌 璀璨星空', en: 'Starry Night', swatches: ['#080D1F', '#5B7CFA', '#FFD875'] },
    { id: 'nebula', zh: '🪐 深空星雲', en: 'Cosmic Nebula', swatches: ['#070414', '#EC74C8', '#536DFE'] },
    { id: 'moonlight', zh: '🌕 銀月森林', en: 'Silver Moonlit', swatches: ['#07101C', '#A9CFF8', '#78D6C6'] },
    { id: 'aurora', zh: '🌈 極光夢境', en: 'Aurora Borealis', swatches: ['#07171B', '#3EE0B8', '#7E6BFF'] },
    { id: 'obsidian-rose', zh: '🥀 黑曜玫瑰', en: 'Obsidian Rose', swatches: ['#13080D', '#E890A4', '#E3B688'] },
    { id: 'night', zh: '🌙 深夜食堂', en: 'Night Kitchen', swatches: ['#171A18', '#222724', '#E27756'] },
    // Warm & Light Themes
    { id: 'warm', zh: '🪵 暖木家常', en: 'Warm Kitchen', swatches: ['#FAF6F0', '#C84B31', '#2A6F4E'] },
    { id: 'celadon', zh: '🍵 青瓷茶居', en: 'Celadon Jade', swatches: ['#F1F6F3', '#227359', '#499E80'] },
    { id: 'hk-cafe', zh: '🧋 港式茶記', en: 'Retro HK Cafe', swatches: ['#FBF6EA', '#1C7258', '#C98223'] },
    { id: 'blush', zh: '🌸 溫柔蜜桃', en: 'Sakura Blush', swatches: ['#FDF5F5', '#C84B68', '#E88B8C'] },
    { id: 'lavender', zh: '💜 薰衣草霧', en: 'Lavender Mist', swatches: ['#F6F2FC', '#7348CC', '#B57BEE'] },
    { id: 'matcha', zh: '🌿 宇治抹茶', en: 'Matcha Latte', swatches: ['#F6F7F0', '#567D46', '#A67B5B'] },
    { id: 'sunset', zh: '🌅 晚霞橘光', en: 'Sunset Glow', swatches: ['#FFF5ED', '#E05A33', '#F2A541'] },
    { id: 'ocean', zh: '🌊 海鹽藍調', en: 'Ocean Breeze', swatches: ['#EFF7FB', '#1B75AB', '#24A89B'] },
    { id: 'minimal', zh: '🤍 極簡北歐', en: 'Minimal Slate', swatches: ['#F4F6F9', '#3657C7', '#1A2230'] }
  ];

  const BG_PATTERNS = [
    { id: 'tarot-gold', zh: '🃏 奢金塔羅星盤', en: 'Tarot Celestial' },
    { id: 'magic-rune', zh: '🔮 旋轉魔法陣', en: 'Magic Circle' },
    { id: 'deep-cosmos', zh: '🪐 浩瀚星雲太空', en: 'Deep Space' },
    { id: 'moon-halo', zh: '🌕 銀月星圖', en: 'Moon & Stars' },
    { id: 'starry-sky', zh: '🌌 閃爍星空', en: 'Twinkling Stars' },
    { id: 'warm-glow', zh: '✨ 柔光漸層', en: 'Soft Glow' },
    { id: 'solid', zh: '🧼 素雅純色', en: 'Clean Solid' },
    { id: 'dots', zh: '⚪ 和紙波點', en: 'Soft Dots' },
    { id: 'grid', zh: '🪟 廚房磚格', en: 'Kitchen Tile' },
    { id: 'gingham', zh: '🧺 餐布斜紋', en: 'Tablecloth' }
  ];

  const CURSOR_EFFECTS = [
    { id: 'wand', icon: '🪄', zh: '星光魔法棒', en: 'Magic Wand (Zero-G)' },
    { id: 'meteor', icon: '🌠', zh: '閃爍流星', en: 'Shooting Star' },
    { id: 'tarot', icon: '🌙', zh: '塔羅金月星塵', en: 'Gold Tarot Dust' },
    { id: 'cherry', icon: '🌸', zh: '櫻花花瓣', en: 'Sakura Petals' },
    { id: 'cats', icon: '🐱', zh: '招財貓掌', en: 'Cute Kitty & Paws' },
    { id: 'bunnies', icon: '🐰', zh: '軟萌兔仔', en: 'Fluffy Bunnies' },
    { id: 'hearts', icon: '💖', zh: '閃亮愛心', en: 'Sparkling Hearts' },
    { id: 'bubbles', icon: '🫧', zh: '夢幻泡泡', en: 'Rainbow Bubbles' },
    { id: 'foodie', icon: '🥟', zh: '美食公仔', en: 'Cute Foodies' },
    { id: 'off', icon: '🚫', zh: '關閉特效', en: 'Off' }
  ];

  const savedAppearance = loadJSON(STORAGE_KEYS.appearance, {
    theme: 'starry',
    bg: 'starry-sky',
    cursorEffect: 'meteor'
  });

  const resolvedCursorEffect = savedAppearance.cursorEffect
    ? savedAppearance.cursorEffect
    : (savedAppearance.meteorTrail === false ? 'off' : 'meteor');

  const WEEKDAYS = [
    { key: 'mon', zh: '星期一', en: 'Monday' },
    { key: 'tue', zh: '星期二', en: 'Tuesday' },
    { key: 'wed', zh: '星期三', en: 'Wednesday' },
    { key: 'thu', zh: '星期四', en: 'Thursday' },
    { key: 'fri', zh: '星期五', en: 'Friday' }
  ];

  const savedWeekly = loadJSON(STORAGE_KEYS.weeklyPlan, null);

  // App state
  const state = {
    category: 'all',
    search: '',
    onlyHomeMenu: false,
    onlyKidFriendly: false,
    onlyFavorites: false,
    selectedIds: [],
    selectedNotes: ['less-oil'],
    customNote: '',
    people: 3,
    dinnerDate: getTodayISO(),
    theme: savedAppearance.theme || 'starry',
    bgPattern: savedAppearance.bg || 'starry-sky',
    cursorEffect: resolvedCursorEffect,
    customDishes: loadJSON(STORAGE_KEYS.customDishes, []),
    photoOverrides: loadJSON(STORAGE_KEYS.photoOverrides, {}),
    storePrefs: loadJSON(STORAGE_KEYS.storePrefs, {}),
    customRestockItems: loadJSON(STORAGE_KEYS.customRestock, []),
    selectedRestockIds: [],
    pickupMode: 'none', // 'none' | '17:00' | '17:30' | 'custom'
    pickupCustomTime: '16:30',
    medicineTimes: [], // ['breakfast', 'after-school', 'after-dinner']
    medicineNote: '',
    shoppingChecks: {},
    extraShopItems: [],
    weeklyPrefs: (savedWeekly && savedWeekly.prefs) ? savedWeekly.prefs : {
      dailyFish: true,
      wedRoyalPork: true,
      includeSoup: true,
      allowBeefPrawn: false
    },
    weeklyDays: (savedWeekly && savedWeekly.days) ? savedWeekly.days : null,
    weeklyLocks: (savedWeekly && savedWeekly.locks) ? savedWeekly.locks : {},
    swapContext: null, // { dayKey, dishIdx (null for add), filter, search }
    favorites: loadJSON(STORAGE_KEYS.favorites, ['steamed-ma-yau', 'steamed-pork-patty', 'pan-fried-salmon', 'double-boiled-lean-pork-soup']),
    history: loadJSON(STORAGE_KEYS.history, []),
    uploadedPhotoDataUrl: ''
  };

  // Restore draft selection if saved today
  const savedDraft = loadJSON(STORAGE_KEYS.draft, null);
  if (savedDraft) {
    if (Array.isArray(savedDraft.selectedIds)) state.selectedIds = savedDraft.selectedIds;
    if (Array.isArray(savedDraft.selectedNotes)) state.selectedNotes = savedDraft.selectedNotes;
    if (typeof savedDraft.customNote === 'string') state.customNote = savedDraft.customNote;
    if (typeof savedDraft.people === 'number') state.people = savedDraft.people;
    if (savedDraft.shoppingChecks && typeof savedDraft.shoppingChecks === 'object') {
      state.shoppingChecks = savedDraft.shoppingChecks;
    }
    if (Array.isArray(savedDraft.extraShopItems)) {
      state.extraShopItems = savedDraft.extraShopItems;
    }
    if (Array.isArray(savedDraft.selectedRestockIds)) {
      state.selectedRestockIds = savedDraft.selectedRestockIds;
    }
    if (typeof savedDraft.pickupMode === 'string') {
      state.pickupMode = savedDraft.pickupMode;
    }
    if (typeof savedDraft.pickupCustomTime === 'string') {
      state.pickupCustomTime = savedDraft.pickupCustomTime;
    }
    if (Array.isArray(savedDraft.medicineTimes)) {
      state.medicineTimes = savedDraft.medicineTimes;
    }
    if (typeof savedDraft.medicineNote === 'string') {
      state.medicineNote = savedDraft.medicineNote;
    }
  }

  // DOM references
  const els = {
    categoryTabs: document.getElementById('categoryTabs'),
    searchInput: document.getElementById('searchInput'),
    dishGrid: document.getElementById('dishGrid'),
    dishCountLabel: document.getElementById('dishCountLabel'),
    emptyState: document.getElementById('emptyState'),
    btnResetFilters: document.getElementById('btnResetFilters'),
    btnWeeklyPlan: document.getElementById('btnWeeklyPlan'),
    btnToggleHomeFilter: document.getElementById('btnToggleHomeFilter'),
    btnToggleKidFilter: document.getElementById('btnToggleKidFilter'),
    btnToggleFavFilter: document.getElementById('btnToggleFavFilter'),
    selectedBadge: document.getElementById('selectedBadge'),
    selectedList: document.getElementById('selectedList'),
    dinnerDate: document.getElementById('dinnerDate'),
    peopleCount: document.getElementById('peopleCount'),
    btnPeopleMinus: document.getElementById('btnPeopleMinus'),
    btnPeoplePlus: document.getElementById('btnPeoplePlus'),
    quickNotesGrid: document.getElementById('quickNotesGrid'),
    customNoteInput: document.getElementById('customNoteInput'),
    shoppingPreview: document.getElementById('shoppingPreview'),
    shoppingCountLabel: document.getElementById('shoppingCountLabel'),
    shoppingGroups: document.getElementById('shoppingGroups'),
    btnOpenRestockFromSidebar: document.getElementById('btnOpenRestockFromSidebar'),
    btnShopSelectMains: document.getElementById('btnShopSelectMains'),
    btnShopSelectNone: document.getElementById('btnShopSelectNone'),
    extraShopStore: document.getElementById('extraShopStore'),
    extraShopInput: document.getElementById('extraShopInput'),
    btnAddExtraShop: document.getElementById('btnAddExtraShop'),
    btnRestock: document.getElementById('btnRestock'),
    restockHeaderBadge: document.getElementById('restockHeaderBadge'),
    restockModal: document.getElementById('restockModal'),
    restockModalCount: document.getElementById('restockModalCount'),
    restockGroupsGrid: document.getElementById('restockGroupsGrid'),
    restockAddGroup: document.getElementById('restockAddGroup'),
    restockAddInput: document.getElementById('restockAddInput'),
    btnAddCustomRestock: document.getElementById('btnAddCustomRestock'),
    btnClearRestock: document.getElementById('btnClearRestock'),
    btnRestockCopy: document.getElementById('btnRestockCopy'),
    btnRestockWhatsApp: document.getElementById('btnRestockWhatsApp'),
    pickupOptions: document.getElementById('pickupOptions'),
    customPickupWrap: document.getElementById('customPickupWrap'),
    customPickupInput: document.getElementById('customPickupInput'),
    medicineOptions: document.getElementById('medicineOptions'),
    medicineNoteInput: document.getElementById('medicineNoteInput'),
    weeklyModal: document.getElementById('weeklyModal'),
    btnRegenerateWeek: document.getElementById('btnRegenerateWeek'),
    weeklyDaysList: document.getElementById('weeklyDaysList'),
    btnWeeklyCopy: document.getElementById('btnWeeklyCopy'),
    btnWeeklyPrint: document.getElementById('btnWeeklyPrint'),
    btnWeeklyWhatsApp: document.getElementById('btnWeeklyWhatsApp'),
    weeklySwapModal: document.getElementById('weeklySwapModal'),
    weeklySwapTitle: document.getElementById('weeklySwapTitle'),
    weeklySwapSub: document.getElementById('weeklySwapSub'),
    swapFilterTabs: document.getElementById('swapFilterTabs'),
    swapSearchInput: document.getElementById('swapSearchInput'),
    swapDishList: document.getElementById('swapDishList'),
    btnHelperView: document.getElementById('btnHelperView'),
    btnWhatsApp: document.getElementById('btnWhatsApp'),
    btnCopyText: document.getElementById('btnCopyText'),
    btnClearMenu: document.getElementById('btnClearMenu'),
    menuSidebar: document.getElementById('menuSidebar'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    btnCloseMobileDrawer: document.getElementById('btnCloseMobileDrawer'),
    mobileBarOpenBtn: document.getElementById('mobileBarOpenBtn'),
    mobileBarAction: document.getElementById('mobileBarAction'),
    mobileBadge: document.getElementById('mobileBadge'),
    mobileBarTitle: document.getElementById('mobileBarTitle'),
    mobileBarSub: document.getElementById('mobileBarSub'),
    helperModal: document.getElementById('helperModal'),
    helperCardContent: document.getElementById('helperCardContent'),
    btnHelperWhatsApp: document.getElementById('btnHelperWhatsApp'),
    btnHelperCopy: document.getElementById('btnHelperCopy'),
    btnHelperPrint: document.getElementById('btnHelperPrint'),
    detailModal: document.getElementById('detailModal'),
    detailModalContent: document.getElementById('detailModalContent'),
    addDishModal: document.getElementById('addDishModal'),
    btnAddDish: document.getElementById('btnAddDish'),
    addDishForm: document.getElementById('addDishForm'),
    inputPhoto: document.getElementById('inputPhoto'),
    photoPreviewWrap: document.getElementById('photoPreviewWrap'),
    photoPreviewImg: document.getElementById('photoPreviewImg'),
    btnRemovePhoto: document.getElementById('btnRemovePhoto'),
    historyModal: document.getElementById('historyModal'),
    btnHistory: document.getElementById('btnHistory'),
    historyList: document.getElementById('historyList'),
    themeModal: document.getElementById('themeModal'),
    btnTheme: document.getElementById('btnTheme'),
    themePaletteGrid: document.getElementById('themePaletteGrid'),
    bgPatternGrid: document.getElementById('bgPatternGrid'),
    cursorEffectGrid: document.getElementById('cursorEffectGrid'),
    starfieldCanvas: document.getElementById('starfieldCanvas'),
    cursorTrailCanvas: document.getElementById('cursorTrailCanvas'),
    toast: document.getElementById('toast')
  };

  function getTodayISO() {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (err) {
      console.warn('Storage save failed:', err);
    }
  }

  function saveDraft() {
    saveJSON(STORAGE_KEYS.draft, {
      selectedIds: state.selectedIds,
      selectedNotes: state.selectedNotes,
      customNote: state.customNote,
      people: state.people,
      shoppingChecks: state.shoppingChecks,
      extraShopItems: state.extraShopItems,
      selectedRestockIds: state.selectedRestockIds,
      pickupMode: state.pickupMode,
      pickupCustomTime: state.pickupCustomTime,
      medicineTimes: state.medicineTimes,
      medicineNote: state.medicineNote
    });
  }

  // ===== Cha Cha Schedule & Medicine Helpers =====
  const MEDICINE_SLOTS = [
    { id: 'breakfast', icon: '🌅', zh: '早餐', en: 'Breakfast' },
    { id: 'after-school', icon: '🎒', zh: '放學後', en: 'After school' },
    { id: 'after-dinner', icon: '🍽️', zh: '晚餐後', en: 'After dinner' }
  ];

  function formatTime12h(hhmm) {
    if (!hhmm || !hhmm.includes(':')) return hhmm || '';
    const [hStr, mStr] = hhmm.split(':');
    let h = parseInt(hStr, 10);
    if (Number.isNaN(h)) return hhmm;
    const suffix = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${mStr} ${suffix}`;
  }

  function getChaChaPickupLabel() {
    if (state.pickupMode === '17:00') return { zh: '下午 5:00', en: '5:00 PM' };
    if (state.pickupMode === '17:30') return { zh: '下午 5:30', en: '5:30 PM' };
    if (state.pickupMode === 'custom' && state.pickupCustomTime) {
      const t12 = formatTime12h(state.pickupCustomTime);
      return { zh: state.pickupCustomTime, en: t12 };
    }
    return null;
  }

  function getSelectedMedicineSlots() {
    return MEDICINE_SLOTS.filter(s => state.medicineTimes.includes(s.id));
  }

  function hasChaChaInstructions() {
    return Boolean(getChaChaPickupLabel()) || state.medicineTimes.length > 0;
  }

  function renderChaChaControls() {
    if (!els.pickupOptions || !els.medicineOptions) return;

    els.pickupOptions.querySelectorAll('[data-pickup]').forEach(btn => {
      const active = btn.dataset.pickup === state.pickupMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    els.customPickupWrap.classList.toggle('hidden', state.pickupMode !== 'custom');
    if (els.customPickupInput.value !== state.pickupCustomTime) {
      els.customPickupInput.value = state.pickupCustomTime;
    }

    els.medicineOptions.querySelectorAll('[data-med]').forEach(btn => {
      const active = state.medicineTimes.includes(btn.dataset.med);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const hasMed = state.medicineTimes.length > 0;
    els.medicineNoteInput.classList.toggle('hidden', !hasMed);
    if (els.medicineNoteInput.value !== state.medicineNote) {
      els.medicineNoteInput.value = state.medicineNote;
    }
  }

  function getAllDishes() {
    return [...state.customDishes, ...window.DEFAULT_DISHES].map(d => (
      state.photoOverrides[d.id] ? { ...d, image: state.photoOverrides[d.id] } : d
    ));
  }

  function getDishById(id) {
    return getAllDishes().find(d => d.id === id);
  }

  function getCategoryInfo(catId) {
    return window.CATEGORIES.find(c => c.id === catId) || { zh: '家常菜', en: 'Home Dish', icon: '🍽️' };
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2500);
  }

  // ===== Theme & Background =====
  function applyAppearance() {
    if (state.theme === 'warm') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', state.theme);
    }
    document.body.setAttribute('data-bg', state.bgPattern);
    const themeColorMap = {
      'dior-tarot': '#0A0910',
      'magic-circle': '#0D061A',
      starry: '#080D1F',
      nebula: '#070414',
      moonlight: '#07101C',
      aurora: '#07171B',
      'obsidian-rose': '#13080D',
      night: '#171A18',
      warm: '#FAF6F0',
      celadon: '#F1F6F3',
      'hk-cafe': '#FBF6EA',
      blush: '#FDF5F5',
      lavender: '#F6F2FC',
      matcha: '#F6F7F0',
      sunset: '#FFF5ED',
      ocean: '#EFF7FB',
      minimal: '#F4F6F9'
    };
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', themeColorMap[state.theme] || '#080D1F');
    }
    saveJSON(STORAGE_KEYS.appearance, {
      theme: state.theme,
      bg: state.bgPattern,
      cursorEffect: state.cursorEffect
    });
    updateStarEffectsState();
  }

  function renderThemeModal() {
    els.themePaletteGrid.innerHTML = THEMES.map(t => `
      <button class="theme-card ${state.theme === t.id ? 'active' : ''}" type="button" data-pick-theme="${t.id}">
        <span class="theme-swatch">${t.swatches.map(c => `<span style="background:${c}"></span>`).join('')}</span>
        <span>
          <strong>${t.zh}</strong>
          <small>${t.en}</small>
        </span>
      </button>
    `).join('');

    els.bgPatternGrid.innerHTML = BG_PATTERNS.map(b => `
      <button class="bg-choice ${state.bgPattern === b.id ? 'active' : ''}" type="button" data-pick-bg="${b.id}">
        <strong>${b.zh}</strong>
        <small>${b.en}</small>
      </button>
    `).join('');

    if (els.cursorEffectGrid) {
      els.cursorEffectGrid.innerHTML = CURSOR_EFFECTS.map(fxItem => `
        <button class="cursor-fx-card ${state.cursorEffect === fxItem.id ? 'active' : ''}" type="button" data-pick-cursor="${fxItem.id}">
          <span class="cursor-fx-icon">${fxItem.icon}</span>
          <span>
            <strong>${fxItem.zh}</strong>
            <small>${fxItem.en}</small>
          </span>
        </button>
      `).join('');
    }
  }

  // ===== Starfield + Sparkling Meteor Cursor Trail (with Light Gravity) =====
  const fx = {
    rafId: null,
    w: window.innerWidth,
    h: window.innerHeight,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    stars: [],
    bgMeteors: [],
    cursorTrail: [],
    sparkles: [],
    wandRings: [],
    wandPos: null,
    wandTarget: null,
    wandTilt: 0,
    lastPointer: null,
    lastBgMeteorAt: 0
  };

  function resizeFxCanvases() {
    fx.w = window.innerWidth;
    fx.h = window.innerHeight;
    fx.dpr = Math.min(window.devicePixelRatio || 1, 2);

    [els.starfieldCanvas, els.cursorTrailCanvas].forEach(c => {
      if (!c) return;
      c.width = Math.floor(fx.w * fx.dpr);
      c.height = Math.floor(fx.h * fx.dpr);
    });

    // Rebuild twinkling stars proportional to screen size
    const starCount = Math.min(180, Math.max(85, Math.floor((fx.w * fx.h) / 9500)));
    fx.stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * fx.w,
      y: Math.random() * fx.h,
      r: 0.6 + Math.random() * 1.7,
      baseAlpha: 0.25 + Math.random() * 0.65,
      twinkleSpeed: 0.015 + Math.random() * 0.035,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() < 0.25 ? '#FFE7A3' : (Math.random() < 0.5 ? '#B8D4FF' : '#FFFFFF')
    }));
  }

  const DARK_THEMES = new Set(['starry', 'aurora', 'night', 'dior-tarot', 'magic-circle', 'nebula', 'moonlight', 'obsidian-rose']);
  const ANIMATED_BGS = new Set(['starry-sky', 'tarot-gold', 'magic-rune', 'deep-cosmos', 'moon-halo']);

  function isStarfieldVisible() {
    return DARK_THEMES.has(state.theme) && state.theme !== 'night' || ANIMATED_BGS.has(state.bgPattern);
  }

  // Draw Intricate Haute-Couture Dior Tarot Celestial Astrolabe
  function drawTarotCelestial(ctx, w, h, ts) {
    const cx = w * 0.5;
    const cy = h * 0.48;
    const R = Math.min(w, h) * 0.47;
    const rotSlow = ts * 0.00007;
    const rotMed = -ts * 0.00011;
    const rotFast = ts * 0.00015;
    const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(228, 190, 110, 0.34)';
    ctx.fillStyle = 'rgba(236, 200, 122, 0.42)';

    // 1. Multi-layered gilded outer astrolabe rings
    [1.0, 0.96, 0.84, 0.78, 0.62, 0.34, 0.16].forEach((ratio, idx) => {
      ctx.lineWidth = idx === 0 || idx === 2 ? 1.4 : 0.95;
      ctx.beginPath();
      ctx.arc(0, 0, R * ratio, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Fine dashed celestial meridian rings
    ctx.save();
    ctx.setLineDash([3, 7]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 2. Rotating outer zodiac dial: 72 fine degree ticks + 12 spokes + Roman numerals + pearls
    ctx.save();
    ctx.rotate(rotSlow);
    for (let i = 0; i < 72; i++) {
      const a = (i * Math.PI * 2) / 72;
      const isMajor = i % 6 === 0;
      const rIn = isMajor ? R * 0.84 : R * 0.93;
      const rOut = R * 0.96;
      ctx.lineWidth = isMajor ? 1.3 : 0.7;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
      ctx.lineTo(Math.cos(a) * rOut, Math.sin(a) * rOut);
      ctx.stroke();
    }

    // 12 zodiac dividers, Roman numerals & alternating diamond/star pips
    ctx.font = `600 ${Math.max(9, Math.round(R * 0.044))}px Georgia, "Times New Roman", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * R * 0.62, Math.sin(a) * R * 0.62);
      ctx.lineTo(Math.cos(a) * R * 0.84, Math.sin(a) * R * 0.84);
      ctx.stroke();

      // Roman numeral centered in each zodiac sector
      const midA = a + Math.PI / 12;
      ctx.save();
      ctx.rotate(midA + Math.PI / 2);
      ctx.fillStyle = 'rgba(242, 208, 134, 0.45)';
      ctx.fillText(romans[i], 0, -R * 0.9);
      ctx.restore();

      // Tiny pearl & 4-point star accent on inner band
      const sx = Math.cos(midA) * R * 0.73;
      const sy = Math.sin(midA) * R * 0.73;
      drawFourPointStar(ctx, sx, sy, 5.2, 1.7, midA);

      // Decorative scalloped outer arch connecting each sector
      const nextA = ((i + 1) * Math.PI * 2) / 12;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * R * 0.78, Math.sin(a) * R * 0.78);
      ctx.quadraticCurveTo(Math.cos(midA) * R * 0.86, Math.sin(midA) * R * 0.86, Math.cos(nextA) * R * 0.78, Math.sin(nextA) * R * 0.78);
      ctx.stroke();
    }

    // Interlocking 12-point star lattice (three rotated squares)
    ctx.strokeStyle = 'rgba(228, 190, 110, 0.24)';
    ctx.lineWidth = 1;
    for (let s = 0; s < 3; s++) {
      ctx.save();
      ctx.rotate((s * Math.PI) / 6);
      const half = R * 0.55;
      ctx.strokeRect(-half, -half, half * 2, half * 2);
      ctx.restore();
    }
    ctx.restore();

    // 3. Counter-rotating ornate 8-point Dior compass rose + secondary 8-point star + planetary moons
    ctx.save();
    ctx.rotate(rotMed);
    ctx.strokeStyle = 'rgba(242, 209, 136, 0.46)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const r = i % 2 === 0 ? R * 0.62 : R * 0.19;
      const a = (i * Math.PI) / 8;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();

    // Faceted inner compass ridges
    ctx.lineWidth = 0.9;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * R * 0.62, Math.sin(a) * R * 0.62);
      ctx.stroke();
    }

    // Secondary offset 8-point filigree star
    ctx.strokeStyle = 'rgba(228, 190, 110, 0.26)';
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const r = i % 2 === 0 ? R * 0.46 : R * 0.22;
      const a = (i * Math.PI) / 8 + Math.PI / 8;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();

    // Orbiting Crescent Moon & Radiant Sun Medallions on opposite poles
    const orbR = R * 0.78;
    // Crescent Moon
    ctx.save();
    ctx.translate(orbR, 0);
    ctx.fillStyle = 'rgba(248, 222, 152, 0.48)';
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(6, -3, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Radiant Mini Sun on opposite side
    ctx.save();
    ctx.translate(-orbR, 0);
    ctx.strokeStyle = 'rgba(248, 222, 152, 0.5)';
    ctx.fillStyle = 'rgba(248, 222, 152, 0.36)';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (let k = 0; k < 12; k++) {
      const ra = (k * Math.PI * 2) / 12;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ra) * 11, Math.sin(ra) * 11);
      ctx.lineTo(Math.cos(ra) * (k % 2 === 0 ? 18 : 14), Math.sin(ra) * (k % 2 === 0 ? 18 : 14));
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();

    // 4. Central spinning sunburst core
    ctx.save();
    ctx.rotate(rotFast);
    ctx.strokeStyle = 'rgba(246, 218, 148, 0.42)';
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI * 2) / 24;
      ctx.lineWidth = i % 2 === 0 ? 1.1 : 0.7;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * R * 0.16, Math.sin(a) * R * 0.16);
      ctx.lineTo(Math.cos(a) * R * (i % 2 === 0 ? 0.32 : 0.24), Math.sin(a) * R * (i % 2 === 0 ? 0.32 : 0.24));
      ctx.stroke();
    }
    drawFourPointStar(ctx, 0, 0, R * 0.12, R * 0.04, 0);
    ctx.restore();

    ctx.restore();
  }

  // Draw Intricate Multi-Ring Sacred Arcane Magic Circle (Grimoire Seal)
  function drawArcaneMagicCircle(ctx, w, h, ts) {
    const cx = w * 0.5;
    const cy = h * 0.48;
    const R = Math.min(w, h) * 0.47;
    const r1 = ts * 0.00016;
    const r2 = -ts * 0.00022;
    const r3 = ts * 0.00028;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowBlur = 16;
    ctx.shadowColor = 'rgba(199, 139, 255, 0.62)';
    ctx.strokeStyle = 'rgba(206, 152, 255, 0.42)';
    ctx.lineWidth = 1.4;

    // 1. Triple engraved outer containment rings
    [1.0, 0.94, 0.84, 0.78, 0.54, 0.46, 0.24].forEach((ratio, idx) => {
      ctx.lineWidth = idx === 0 || idx === 2 || idx === 4 ? 1.45 : 0.95;
      ctx.beginPath();
      ctx.arc(0, 0, R * ratio, 0, Math.PI * 2);
      ctx.stroke();
    });

    // 2. Outer rotating arcane glyph / rune band (24 geometric rune sigils)
    ctx.save();
    ctx.rotate(r1);
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI * 2) / 24;
      ctx.save();
      ctx.rotate(a);
      // Divider bar
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(R * 0.84, 0);
      ctx.lineTo(R * 0.94, 0);
      ctx.stroke();

      // Geometric arcane rune mark in each cell
      ctx.rotate(Math.PI / 24);
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(242, 201, 125, 0.46)' : 'rgba(216, 168, 255, 0.46)';
      ctx.lineWidth = 1.1;
      const rr = R * 0.89;
      ctx.beginPath();
      if (i % 3 === 0) {
        ctx.moveTo(rr - 5, -5);
        ctx.lineTo(rr + 5, 0);
        ctx.lineTo(rr - 5, 5);
        ctx.moveTo(rr - 2, 0);
        ctx.lineTo(rr + 5, 0);
      } else if (i % 3 === 1) {
        ctx.moveTo(rr - 4, -5);
        ctx.lineTo(rr + 4, 5);
        ctx.moveTo(rr + 4, -5);
        ctx.lineTo(rr - 4, 5);
        ctx.moveTo(rr, -6);
        ctx.lineTo(rr, 6);
      } else {
        ctx.moveTo(rr - 4, -4);
        ctx.lineTo(rr + 4, -4);
        ctx.lineTo(rr, 5);
        ctx.closePath();
      }
      ctx.stroke();
      ctx.restore();
    }

    // Interlocking 12-point star (four rotated equilateral triangles)
    ctx.strokeStyle = 'rgba(206, 152, 255, 0.36)';
    ctx.lineWidth = 1.25;
    for (let t = 0; t < 4; t++) {
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3 + (t * Math.PI) / 6;
        const px = Math.cos(a) * R * 0.78;
        const py = Math.sin(a) * R * 0.78;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }

    // 6 orbiting satellite mini-magic circles at major hexagram vertices
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const nx = Math.cos(a) * R * 0.78;
      const ny = Math.sin(a) * R * 0.78;
      const sr = R * 0.115;

      ctx.save();
      ctx.translate(nx, ny);
      ctx.rotate(r2 * 2.2);
      ctx.strokeStyle = 'rgba(242, 201, 125, 0.52)';
      ctx.fillStyle = 'rgba(242, 201, 125, 0.65)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, sr * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      // Mini triangle inside satellite circle
      ctx.beginPath();
      for (let k = 0; k < 3; k++) {
        const ka = (k * Math.PI * 2) / 3;
        if (k === 0) ctx.moveTo(Math.cos(ka) * sr * 0.72, Math.sin(ka) * sr * 0.72);
        else ctx.lineTo(Math.cos(ka) * sr * 0.72, Math.sin(ka) * sr * 0.72);
      }
      ctx.closePath();
      ctx.stroke();
      drawFourPointStar(ctx, 0, 0, 5.5, 1.9, r3);
      ctx.restore();
    }
    ctx.restore();

    // 3. Counter-rotating inner octagram + diamond filigree mesh
    ctx.save();
    ctx.rotate(r2);
    ctx.strokeStyle = 'rgba(242, 201, 125, 0.36)';
    ctx.lineWidth = 1.2;
    for (let q = 0; q < 3; q++) {
      ctx.save();
      ctx.rotate((q * Math.PI) / 6);
      const s = R * 0.38;
      ctx.strokeRect(-s, -s, s * 2, s * 2);
      ctx.restore();
    }

    // 12 petal arcs blooming around inner ring
    ctx.strokeStyle = 'rgba(206, 152, 255, 0.34)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const nextA = ((i + 1) * Math.PI * 2) / 12;
      const midA = a + Math.PI / 12;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * R * 0.24, Math.sin(a) * R * 0.24);
      ctx.quadraticCurveTo(Math.cos(midA) * R * 0.56, Math.sin(midA) * R * 0.56, Math.cos(nextA) * R * 0.24, Math.sin(nextA) * R * 0.24);
      ctx.stroke();
    }
    ctx.restore();

    // 4. Inner rotating luminous magic core star
    ctx.save();
    ctx.rotate(r3);
    ctx.fillStyle = 'rgba(235, 198, 255, 0.45)';
    drawFourPointStar(ctx, 0, 0, R * 0.16, R * 0.045, 0);
    ctx.fillStyle = 'rgba(248, 218, 146, 0.55)';
    drawFourPointStar(ctx, 0, 0, R * 0.11, R * 0.032, Math.PI / 4);
    ctx.restore();

    ctx.restore();
  }

  // Draw Deep Space Ringed Planet & Nebula Stardust
  function drawDeepSpacePlanet(ctx, w, h, ts) {
    const px = w * 0.84;
    const py = h * 0.22;
    const pr = Math.min(w, h) * 0.085;
    const bob = Math.sin(ts * 0.0008) * 6;

    ctx.save();
    ctx.translate(px, py + bob);

    // Soft planet glow
    const pGrad = ctx.createRadialGradient(-pr * 0.3, -pr * 0.3, pr * 0.1, 0, 0, pr * 1.1);
    pGrad.addColorStop(0, 'rgba(240, 146, 224, 0.48)');
    pGrad.addColorStop(0.6, 'rgba(92, 108, 255, 0.34)');
    pGrad.addColorStop(1, 'rgba(18, 12, 48, 0.08)');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(0, 0, pr, 0, Math.PI * 2);
    ctx.fill();

    // Tilted Saturn-like rings
    ctx.rotate(-0.34);
    ctx.strokeStyle = 'rgba(196, 228, 255, 0.36)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, pr * 1.85, pr * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(236, 116, 200, 0.28)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, pr * 2.15, pr * 0.52, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Draw Silver Moon & Connected Constellation Lines
  function drawSilverMoonConstellations(ctx, w, h, ts) {
    const mx = w * 0.83;
    const my = h * 0.16;
    const mr = Math.min(w, h) * 0.065;

    ctx.save();
    // Soft moon atmospheric halo
    const halo = ctx.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 3.2);
    halo.addColorStop(0, 'rgba(220, 238, 255, 0.32)');
    halo.addColorStop(0.5, 'rgba(140, 192, 248, 0.12)');
    halo.addColorStop(1, 'rgba(140, 192, 248, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(mx, my, mr * 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Luminous pearl moon disc
    ctx.fillStyle = 'rgba(238, 246, 255, 0.72)';
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();

    // Delicate constellation lines connecting nearby bright stars
    const bright = fx.stars.filter(s => s.r > 1.45).slice(0, 18);
    ctx.strokeStyle = 'rgba(182, 216, 252, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i < bright.length; i++) {
      for (let j = i + 1; j < bright.length; j++) {
        const dist = Math.hypot(bright[i].x - bright[j].x, bright[i].y - bright[j].y);
        if (dist < 170) {
          ctx.beginPath();
          ctx.moveTo(bright[i].x, bright[i].y);
          ctx.lineTo(bright[j].x, bright[j].y);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  function drawFourPointStar(ctx, x, y, outerR, innerR, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / 4;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawFivePointStar(ctx, x, y, outerR, innerR, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Draw an exquisite gilded celestial Magic Wand following the cursor (handle angled to the RIGHT, zero gravity!)
  function drawMagicWand(ctx, x, y, tilt, ts) {
    const pulse = 0.85 + 0.15 * Math.sin(ts * 0.006);
    ctx.save();
    ctx.translate(x, y);
    // Negative rotation swings the wand handle cleanly to the bottom-right while the glowing crystal star sits at the cursor tip!
    ctx.rotate(-0.72 + tilt);

    // 1. Soft radiant magic aura behind the crystal star head
    const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, 24 * pulse);
    aura.addColorStop(0, 'rgba(255, 248, 214, 0.92)');
    aura.addColorStop(0.45, 'rgba(255, 212, 122, 0.45)');
    aura.addColorStop(0.75, 'rgba(204, 152, 255, 0.22)');
    aura.addColorStop(1, 'rgba(204, 152, 255, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 24 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // 2. Slender tapered gilded pearlescent wand shaft
    const shaftGrad = ctx.createLinearGradient(0, 8, 0, 56);
    shaftGrad.addColorStop(0, '#FFF4CE');
    shaftGrad.addColorStop(0.25, '#E8BE68');
    shaftGrad.addColorStop(0.6, '#B88430');
    shaftGrad.addColorStop(0.85, '#F2CE7E');
    shaftGrad.addColorStop(1, '#9E6D22');

    ctx.shadowBlur = 10;
    ctx.shadowColor = 'rgba(240, 198, 108, 0.7)';
    ctx.fillStyle = shaftGrad;
    ctx.beginPath();
    ctx.moveTo(-2.6, 8);
    ctx.lineTo(2.6, 8);
    ctx.lineTo(1.7, 56);
    ctx.arc(0, 56, 1.7, 0, Math.PI);
    ctx.closePath();
    ctx.fill();

    // Delicate gold filigree collar rings & pommel gem
    ctx.fillStyle = '#FFF2C6';
    ctx.fillRect(-3.6, 11, 7.2, 2.2);
    ctx.fillRect(-3.1, 16, 6.2, 1.8);
    ctx.beginPath();
    ctx.arc(0, 58, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // 3. Delicate twin golden celestial wings flanking the star head
    ctx.strokeStyle = 'rgba(255, 232, 168, 0.9)';
    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, 6);
    ctx.quadraticCurveTo(-15, 2, -13, -5);
    ctx.quadraticCurveTo(-9, 0, -4, 3);
    ctx.moveTo(5, 6);
    ctx.quadraticCurveTo(15, 2, 13, -5);
    ctx.quadraticCurveTo(9, 0, 4, 3);
    ctx.stroke();

    // 4. Faceted glowing crystal star crown at tip (0, 0)
    ctx.shadowBlur = 16;
    ctx.shadowColor = 'rgba(255, 230, 150, 0.95)';
    ctx.fillStyle = '#FFE08A';
    drawFivePointStar(ctx, 0, 0, 11.5 * pulse, 4.8 * pulse, Math.sin(ts * 0.002) * 0.14);

    // Bright pearl-white inner star gem
    ctx.fillStyle = '#FFFFFF';
    drawFourPointStar(ctx, 0, 0, 7.5 * pulse, 2.2, ts * 0.0018);

    ctx.restore();
  }

  function drawSakuraPetal(ctx, x, y, size, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.85, -size * 0.7, size * 0.9, size * 0.45, 0, size);
    ctx.bezierCurveTo(-size * 0.9, size * 0.45, -size * 0.85, -size * 0.7, 0, -size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  const EMOJI_TRAIL_SETS = {
    tarot: ['🌙', '✦', '☀️', '✨', '⭐'],
    cats: ['🐱', '🐾', '✨', '😺', '🐾'],
    bunnies: ['🐰', '🥕', '✨', '🐇', '⭐'],
    hearts: ['💖', '💕', '✨', '💗', '💛'],
    foodie: ['🥟', '🍤', '🐟', '🍚', '🥢', '✨']
  };

  function spawnSparkles(x, y, vx, vy, count) {
    const mode = state.cursorEffect;
    if (mode === 'off') return;

    if (mode === 'wand') {
      const wandPalette = ['#FFFFFF', '#FFF2BF', '#FFD87A', '#E2B8FF', '#B8E0FF'];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.12 + Math.random() * 0.55;
        fx.sparkles.push({
          kind: 'wand-spark',
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0, // Strictly ZERO gravity — floats weightlessly in place!
          life: 1,
          decay: 0.016 + Math.random() * 0.014,
          size: 2.5 + Math.random() * 4.2,
          isStar: Math.random() < 0.72,
          rot: Math.random() * Math.PI,
          rotSpeed: (Math.random() - 0.5) * 0.08,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.24 + Math.random() * 0.2,
          color: wandPalette[Math.floor(Math.random() * wandPalette.length)]
        });
      }
    } else if (mode === 'meteor') {
      const palette = ['#FFFFFF', '#FFF1B8', '#FFD77A', '#B5D6FF', '#DFC6FF'];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.25 + Math.random() * 1.15;
        fx.sparkles.push({
          kind: 'meteor',
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: vx * 0.16 + Math.cos(angle) * speed,
          vy: vy * 0.16 + Math.sin(angle) * speed - 0.25,
          gravity: 0.038 + Math.random() * 0.028,
          life: 1,
          decay: 0.014 + Math.random() * 0.014,
          size: 2.2 + Math.random() * 4.4,
          isStar: Math.random() < 0.62,
          rot: Math.random() * Math.PI,
          rotSpeed: (Math.random() - 0.5) * 0.11,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.22 + Math.random() * 0.25,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }
    } else if (mode === 'cherry') {
      const pinks = ['#FFB7CE', '#FF9BB9', '#FFD4E2', '#FFF0F5'];
      for (let i = 0; i < Math.min(2, count); i++) {
        fx.sparkles.push({
          kind: 'cherry',
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: vx * 0.12 + (Math.random() - 0.5) * 1.1,
          vy: 0.35 + Math.random() * 0.7,
          gravity: 0.024 + Math.random() * 0.016,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.08 + Math.random() * 0.06,
          life: 1,
          decay: 0.011 + Math.random() * 0.008,
          size: 5.5 + Math.random() * 5,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.09,
          color: pinks[Math.floor(Math.random() * pinks.length)]
        });
      }
    } else if (mode === 'bubbles') {
      const tints = ['rgba(140, 224, 255, 0.85)', 'rgba(255, 182, 232, 0.85)', 'rgba(176, 255, 224, 0.85)', 'rgba(255, 240, 178, 0.85)'];
      for (let i = 0; i < Math.min(2, count); i++) {
        fx.sparkles.push({
          kind: 'bubble',
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: vx * 0.08 + (Math.random() - 0.5) * 0.9,
          vy: -(0.5 + Math.random() * 0.9),
          gravity: -0.015, // Gently floats upward
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.07 + Math.random() * 0.05,
          life: 1,
          decay: 0.012 + Math.random() * 0.009,
          size: 6 + Math.random() * 9,
          color: tints[Math.floor(Math.random() * tints.length)]
        });
      }
    } else if (EMOJI_TRAIL_SETS[mode]) {
      const set = EMOJI_TRAIL_SETS[mode];
      const spawnN = count >= 5 ? 4 : 1;
      for (let i = 0; i < spawnN; i++) {
        fx.sparkles.push({
          kind: 'emoji',
          glyph: set[Math.floor(Math.random() * set.length)],
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 16,
          vx: vx * 0.12 + (Math.random() - 0.5) * 1.4,
          vy: mode === 'hearts' ? -(0.6 + Math.random() * 0.9) : (vy * 0.1 - 0.7 + Math.random() * 0.6),
          gravity: mode === 'hearts' ? 0.012 : 0.048,
          life: 1,
          decay: 0.014 + Math.random() * 0.01,
          size: 14 + Math.random() * 10,
          rot: (Math.random() - 0.5) * 0.45,
          rotSpeed: (Math.random() - 0.5) * 0.04,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.16
        });
      }
    }

    if (fx.sparkles.length > 150) {
      fx.sparkles.splice(0, fx.sparkles.length - 150);
    }
  }

  function stepFx(ts) {
    const showStars = isStarfieldVisible();
    const showTrail = state.cursorEffect !== 'off';

    // 1. Render Starfield Canvas
    if (els.starfieldCanvas) {
      const sCtx = els.starfieldCanvas.getContext('2d');
      sCtx.setTransform(fx.dpr, 0, 0, fx.dpr, 0, 0);
      sCtx.clearRect(0, 0, fx.w, fx.h);

      if (showStars) {
        const isDarkStarry = DARK_THEMES.has(state.theme);
        fx.stars.forEach(s => {
          s.phase += s.twinkleSpeed;
          const twinkle = 0.45 + 0.55 * Math.sin(s.phase);
          const alpha = s.baseAlpha * twinkle * (isDarkStarry ? 1 : 0.42);
          sCtx.globalAlpha = alpha;
          sCtx.fillStyle = isDarkStarry ? (state.theme === 'dior-tarot' ? '#F6D992' : s.hue) : '#5B7CFA';
          if (s.r > 1.75) {
            drawFourPointStar(sCtx, s.x, s.y, s.r * 2.1, s.r * 0.65, s.phase * 0.2);
          } else {
            sCtx.beginPath();
            sCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            sCtx.fill();
          }
        });
        sCtx.globalAlpha = 1;

        // Draw signature animated mystical / space backdrop layer
        if (state.bgPattern === 'tarot-gold' || (state.theme === 'dior-tarot' && !ANIMATED_BGS.has(state.bgPattern))) {
          drawTarotCelestial(sCtx, fx.w, fx.h, ts);
        } else if (state.bgPattern === 'magic-rune' || (state.theme === 'magic-circle' && !ANIMATED_BGS.has(state.bgPattern))) {
          drawArcaneMagicCircle(sCtx, fx.w, fx.h, ts);
        } else if (state.bgPattern === 'deep-cosmos' || (state.theme === 'nebula' && !ANIMATED_BGS.has(state.bgPattern))) {
          drawDeepSpacePlanet(sCtx, fx.w, fx.h, ts);
        } else if (state.bgPattern === 'moon-halo' || (state.theme === 'moonlight' && !ANIMATED_BGS.has(state.bgPattern))) {
          drawSilverMoonConstellations(sCtx, fx.w, fx.h, ts);
        }

        // Occasional distant background shooting star
        if (isDarkStarry && ts - fx.lastBgMeteorAt > 4200 && Math.random() < 0.025) {
          fx.lastBgMeteorAt = ts;
          fx.bgMeteors.push({
            x: fx.w * (0.2 + Math.random() * 0.75),
            y: fx.h * (0.04 + Math.random() * 0.28),
            vx: -(6 + Math.random() * 5),
            vy: 2.5 + Math.random() * 2.4,
            len: 70 + Math.random() * 65,
            life: 1
          });
        }

        for (let i = fx.bgMeteors.length - 1; i >= 0; i--) {
          const m = fx.bgMeteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life -= 0.018;
          if (m.life <= 0) {
            fx.bgMeteors.splice(i, 1);
            continue;
          }
          const grad = sCtx.createLinearGradient(m.x, m.y, m.x - m.vx * 11, m.y - m.vy * 11);
          grad.addColorStop(0, `rgba(255, 248, 224, ${0.9 * m.life})`);
          grad.addColorStop(0.45, `rgba(154, 198, 255, ${0.45 * m.life})`);
          grad.addColorStop(1, 'rgba(154, 198, 255, 0)');
          sCtx.globalAlpha = 1;
          sCtx.strokeStyle = grad;
          sCtx.lineWidth = 2.2;
          sCtx.lineCap = 'round';
          sCtx.beginPath();
          sCtx.moveTo(m.x, m.y);
          sCtx.lineTo(m.x - m.vx * 11, m.y - m.vy * 11);
          sCtx.stroke();
        }
        sCtx.globalAlpha = 1;
      }
    }

    // 2. Render Cursor Trail Canvas (Meteor / Sakura / Cute Characters / Bubbles)
    if (els.cursorTrailCanvas) {
      const cCtx = els.cursorTrailCanvas.getContext('2d');
      cCtx.setTransform(fx.dpr, 0, 0, fx.dpr, 0, 0);
      cCtx.clearRect(0, 0, fx.w, fx.h);

      if (showTrail || fx.cursorTrail.length > 0 || fx.sparkles.length > 0 || fx.wandRings.length > 0) {
        const isDark = DARK_THEMES.has(state.theme);

        // Smooth zero-gravity wand follow & spell rings
        if (state.cursorEffect === 'wand' && fx.wandTarget) {
          if (!fx.wandPos) {
            fx.wandPos = { x: fx.wandTarget.x, y: fx.wandTarget.y };
          } else {
            const dx = fx.wandTarget.x - fx.wandPos.x;
            const dy = fx.wandTarget.y - fx.wandPos.y;
            fx.wandPos.x += dx * 0.26;
            fx.wandPos.y += dy * 0.26;
            const targetTilt = Math.max(-0.42, Math.min(0.42, dx * 0.014));
            fx.wandTilt += (targetTilt - fx.wandTilt) * 0.18;
          }

          // Subtle idle ambient fairy sparkle around wand tip
          if (Math.random() < 0.14) {
            spawnSparkles(fx.wandPos.x, fx.wandPos.y, 0, 0, 1);
          }
        }

        // Expanding zero-gravity magic spell rings on click
        for (let i = fx.wandRings.length - 1; i >= 0; i--) {
          const ring = fx.wandRings[i];
          ring.r += 2.2;
          ring.life -= 0.032;
          if (ring.life <= 0) {
            fx.wandRings.splice(i, 1);
            continue;
          }
          cCtx.save();
          cCtx.globalAlpha = Math.max(0, ring.life * 0.78);
          cCtx.strokeStyle = isDark ? '#FFE49E' : '#D99B2B';
          cCtx.shadowBlur = 12;
          cCtx.shadowColor = 'rgba(255, 224, 138, 0.85)';
          cCtx.lineWidth = 1.6;
          cCtx.beginPath();
          cCtx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
          cCtx.stroke();
          cCtx.restore();
        }

        // Age comet ribbon points (shown in meteor mode)
        for (let i = fx.cursorTrail.length - 1; i >= 0; i--) {
          const pt = fx.cursorTrail[i];
          pt.age += 0.055;
          pt.vy += 0.018;
          pt.y += pt.vy;
          if (pt.age >= 1) fx.cursorTrail.splice(i, 1);
        }

        if (state.cursorEffect === 'meteor' && fx.cursorTrail.length > 1) {
          cCtx.lineCap = 'round';
          cCtx.lineJoin = 'round';
          for (let i = 1; i < fx.cursorTrail.length; i++) {
            const prev = fx.cursorTrail[i - 1];
            const curr = fx.cursorTrail[i];
            const progress = i / fx.cursorTrail.length;
            const alpha = Math.max(0, (1 - curr.age) * progress);
            if (alpha <= 0.01) continue;

            cCtx.save();
            cCtx.shadowBlur = isDark ? 14 : 9;
            cCtx.shadowColor = isDark ? 'rgba(148, 194, 255, 0.85)' : 'rgba(235, 168, 52, 0.72)';
            cCtx.strokeStyle = isDark
              ? `rgba(255, 245, 206, ${alpha * 0.92})`
              : `rgba(238, 162, 46, ${alpha * 0.8})`;
            cCtx.lineWidth = Math.max(0.8, progress * 5.2 * (1 - curr.age * 0.5));
            cCtx.beginPath();
            cCtx.moveTo(prev.x, prev.y);
            cCtx.lineTo(curr.x, curr.y);
            cCtx.stroke();
            cCtx.restore();
          }

          const head = fx.cursorTrail[fx.cursorTrail.length - 1];
          if (head && head.age < 0.4) {
            const headAlpha = 1 - head.age * 2.2;
            cCtx.save();
            cCtx.globalAlpha = Math.max(0, headAlpha);
            cCtx.shadowBlur = 16;
            cCtx.shadowColor = isDark ? '#FFE7A3' : '#F2A93B';
            cCtx.fillStyle = isDark ? '#FFFFFF' : '#FFE08A';
            drawFourPointStar(cCtx, head.x, head.y, 7.5, 2.4, ts * 0.004);
            cCtx.restore();
          }
        }

        // Update & draw particles across all modes
        for (let i = fx.sparkles.length - 1; i >= 0; i--) {
          const p = fx.sparkles[i];
          p.vx *= 0.985;
          p.vy = p.vy * 0.992 + p.gravity;
          if (p.swayPhase !== undefined) {
            p.swayPhase += p.swaySpeed;
            p.x += Math.sin(p.swayPhase) * 0.55;
          }
          p.x += p.vx;
          p.y += p.vy;
          if (p.rotSpeed) p.rot += p.rotSpeed;
          if (p.twinkleSpeed) p.twinklePhase += p.twinkleSpeed;
          p.life -= p.decay;

          if (p.life <= 0) {
            fx.sparkles.splice(i, 1);
            continue;
          }

          cCtx.save();
          if (p.kind === 'wand-spark') {
            // Pure weightless hovering shimmer (zero gravity)
            p.vx *= 0.94;
            p.vy *= 0.94;
            const shimmer = 0.4 + 0.6 * Math.abs(Math.sin(p.twinklePhase));
            cCtx.globalAlpha = Math.max(0, p.life * shimmer);
            cCtx.shadowBlur = isDark ? 12 : 7;
            cCtx.shadowColor = isDark ? p.color : '#E0A12C';
            cCtx.fillStyle = isDark ? p.color : (p.color === '#FFFFFF' ? '#F5C44E' : p.color);
            if (p.isStar) {
              const r = p.size * (0.65 + 0.35 * p.life);
              drawFourPointStar(cCtx, p.x, p.y, r * 1.65, r * 0.42, p.rot);
            } else {
              cCtx.beginPath();
              cCtx.arc(p.x, p.y, p.size * 0.45 * p.life, 0, Math.PI * 2);
              cCtx.fill();
            }
          } else if (p.kind === 'meteor') {
            const shimmer = 0.45 + 0.55 * Math.abs(Math.sin(p.twinklePhase));
            cCtx.globalAlpha = Math.max(0, p.life * shimmer);
            cCtx.shadowBlur = isDark ? 10 : 6;
            cCtx.shadowColor = isDark ? p.color : '#E69F2C';
            cCtx.fillStyle = isDark ? p.color : (p.color === '#FFFFFF' ? '#F7C95B' : p.color);
            if (p.isStar) {
              const r = p.size * (0.55 + 0.45 * p.life);
              drawFourPointStar(cCtx, p.x, p.y, r * 1.55, r * 0.42, p.rot);
            } else {
              cCtx.beginPath();
              cCtx.arc(p.x, p.y, p.size * 0.45 * p.life, 0, Math.PI * 2);
              cCtx.fill();
            }
          } else if (p.kind === 'cherry') {
            cCtx.globalAlpha = Math.max(0, p.life * 0.92);
            cCtx.shadowBlur = 6;
            cCtx.shadowColor = 'rgba(255, 160, 195, 0.55)';
            cCtx.fillStyle = p.color;
            drawSakuraPetal(cCtx, p.x, p.y, p.size * (0.65 + 0.35 * p.life), p.rot);
          } else if (p.kind === 'bubble') {
            const r = p.size * (0.75 + 0.35 * (1 - p.life));
            cCtx.globalAlpha = Math.max(0, p.life * 0.82);
            cCtx.strokeStyle = p.color;
            cCtx.lineWidth = 1.6;
            cCtx.beginPath();
            cCtx.arc(p.x, p.y, r, 0, Math.PI * 2);
            cCtx.stroke();
            cCtx.fillStyle = 'rgba(255,255,255,0.55)';
            cCtx.beginPath();
            cCtx.arc(p.x - r * 0.32, p.y - r * 0.32, Math.max(1.4, r * 0.24), 0, Math.PI * 2);
            cCtx.fill();
          } else if (p.kind === 'emoji') {
            const scale = 0.65 + 0.45 * p.life;
            cCtx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.15));
            cCtx.translate(p.x, p.y);
            cCtx.rotate(p.rot);
            cCtx.font = `${Math.round(p.size * scale)}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
            cCtx.textAlign = 'center';
            cCtx.textBaseline = 'middle';
            cCtx.fillText(p.glyph, 0, 0);
          }
          cCtx.restore();
        }

        // Draw the Magic Wand on top so its crystal star stays crisp and gleaming
        if (state.cursorEffect === 'wand' && fx.wandPos) {
          drawMagicWand(cCtx, fx.wandPos.x + 12, fx.wandPos.y + 12, fx.wandTilt, ts);
        }
      }
    }

    if (showStars || showTrail || fx.cursorTrail.length > 0 || fx.sparkles.length > 0 || fx.wandRings.length > 0) {
      fx.rafId = requestAnimationFrame(stepFx);
    } else {
      fx.rafId = null;
    }
  }

  function updateStarEffectsState() {
    const needLoop = isStarfieldVisible() || state.cursorEffect !== 'off' || fx.cursorTrail.length > 0 || fx.sparkles.length > 0;
    if (needLoop && !fx.rafId) {
      fx.rafId = requestAnimationFrame(stepFx);
    }
  }

  function bindStarCursorEvents() {
    window.addEventListener('resize', resizeFxCanvases);
    let lastEmojiAt = 0;

    window.addEventListener('pointermove', (e) => {
      if (state.cursorEffect === 'off') return;
      const x = e.clientX;
      const y = e.clientY;
      const prev = fx.lastPointer;
      const dx = prev ? x - prev.x : 0;
      const dy = prev ? y - prev.y : 0;
      const dist = Math.hypot(dx, dy);

      if (state.cursorEffect === 'wand') {
        fx.wandTarget = { x, y };
        if (dist > 6) {
          spawnSparkles(x + 12, y + 12, 0, 0, Math.min(3, Math.max(1, Math.floor(dist / 16))));
        }
      } else if (state.cursorEffect === 'meteor') {
        fx.cursorTrail.push({ x, y, vy: 0.08, age: 0 });
        if (fx.cursorTrail.length > 26) fx.cursorTrail.shift();
        if (dist > 3) {
          const emitCount = Math.min(4, Math.max(1, Math.floor(dist / 12)));
          spawnSparkles(x, y, dx * 0.18, dy * 0.18, emitCount);
        }
      } else {
        const now = performance.now();
        const minGap = state.cursorEffect === 'cherry' || state.cursorEffect === 'bubbles' ? 45 : 70;
        if (dist > 8 && now - lastEmojiAt > minGap) {
          lastEmojiAt = now;
          spawnSparkles(x, y, dx * 0.16, dy * 0.16, 1);
        }
      }

      fx.lastPointer = { x, y };
      updateStarEffectsState();
    }, { passive: true });

    window.addEventListener('pointerdown', (e) => {
      if (state.cursorEffect === 'off') return;
      if (state.cursorEffect === 'wand') {
        fx.wandTarget = { x: e.clientX, y: e.clientY };
        fx.wandRings.push({ x: e.clientX + 12, y: e.clientY + 12, r: 6, life: 1 });
        spawnSparkles(e.clientX + 12, e.clientY + 12, 0, 0, 10);
      } else {
        spawnSparkles(e.clientX, e.clientY, 0, -1.2, state.cursorEffect === 'meteor' ? 9 : 5);
      }
      updateStarEffectsState();
    }, { passive: true });
  }

  function getDishWeeklyMeta(dish) {
    const meta = (window.DISH_WEEKLY_META && window.DISH_WEEKLY_META[dish.id]) || {};
    return {
      protein: meta.protein || dish.category,
      wedPack: meta.wedPack || null,
      kidFriendly: Boolean(dish.kidFriendly || meta.kidFriendly)
    };
  }

  function isDishKidFriendly(dish) {
    return getDishWeeklyMeta(dish).kidFriendly;
  }

  // ===== Filtering =====
  function getFilteredDishes() {
    const q = state.search.trim().toLowerCase();
    return getAllDishes().filter(dish => {
      if (state.category !== 'all' && dish.category !== state.category) return false;
      if (state.onlyHomeMenu && !dish.homeMenu) return false;
      if (state.onlyKidFriendly && !isDishKidFriendly(dish)) return false;
      if (state.onlyFavorites && !state.favorites.includes(dish.id)) return false;
      if (!q) return true;
      const hay = [
        dish.zh,
        dish.en,
        dish.methodZh,
        dish.methodEn,
        ...(dish.ingredients || []).map(i => `${i.zh} ${i.en}`)
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  // ===== Render Categories =====
  function renderCategories() {
    const allDishes = getAllDishes();
    els.categoryTabs.innerHTML = window.CATEGORIES.map(cat => {
      const count = cat.id === 'all'
        ? allDishes.length
        : allDishes.filter(d => d.category === cat.id).length;
      const active = state.category === cat.id ? 'active' : '';
      return `
        <button class="cat-tab ${active}" type="button" role="tab" aria-selected="${state.category === cat.id}" data-cat="${cat.id}">
          <span>${cat.icon} ${cat.zh}</span>
          <span class="cat-en">${cat.en}</span>
          <span class="cat-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  // ===== Render Dish Grid =====
  function renderDishGrid() {
    const dishes = getFilteredDishes();
    els.dishCountLabel.textContent = `顯示 ${dishes.length} 款菜式 · Showing ${dishes.length} ${dishes.length === 1 ? 'dish' : 'dishes'}`;

    if (dishes.length === 0) {
      els.dishGrid.innerHTML = '';
      els.emptyState.classList.remove('hidden');
      return;
    }

    els.emptyState.classList.add('hidden');
    els.dishGrid.innerHTML = dishes.map(dish => {
      const isSelected = state.selectedIds.includes(dish.id);
      const selIndex = state.selectedIds.indexOf(dish.id) + 1;
      const isFav = state.favorites.includes(dish.id);
      const cat = getCategoryInfo(dish.category);
      const mediaHtml = dish.image
        ? `<img src="${escapeHtml(dish.image)}" alt="${escapeHtml(dish.zh)} ${escapeHtml(dish.en)}" loading="lazy" />`
        : `<div class="dish-placeholder">${cat.icon}</div>`;

      return `
        <article class="dish-card ${isSelected ? 'selected' : ''}" data-dish-id="${escapeHtml(dish.id)}" tabindex="0" role="button" aria-pressed="${isSelected}">
          <div class="dish-media">
            ${mediaHtml}
            <span class="method-pill">${escapeHtml(dish.methodZh || cat.zh)} · ${escapeHtml(dish.methodEn || cat.en)}</span>
            ${dish.homeMenu ? '<span class="home-tag">🏠 屋企常食</span>' : ''}
            ${isDishKidFriendly(dish) ? '<span class="kid-tag">👶 啱BB</span>' : ''}
            <div class="card-top-right">
              <button class="fav-btn" type="button" data-fav-id="${escapeHtml(dish.id)}" title="${isFav ? '取消最愛 Remove Favorite' : '加入最愛 Favorite'}" aria-label="Favorite">
                ${isFav ? '❤️' : '🤍'}
              </button>
              <span class="select-indicator" aria-hidden="true">${isSelected ? selIndex : '✓'}</span>
            </div>
          </div>
          <div class="dish-body">
            <h3 class="dish-zh">${escapeHtml(dish.zh)}</h3>
            <p class="dish-en">${escapeHtml(dish.en)}</p>
            <div class="dish-footer">
              <span class="prep-time">⏱ ${escapeHtml(dish.prepTime || '20 min')}</span>
              <button class="info-link" type="button" data-info-id="${escapeHtml(dish.id)}">材料 · Info</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // ===== Smart Shopping List Classifier (Wet Market vs Supermarket vs Pantry) =====
  const PANTRY_KEYWORDS = [
    '豉油', '生抽', '老抽', '蠔油', '叉燒醬', '生粉', '冰糖', '蜜糖',
    '鹽', '胡椒粉', '黑椒', '醋', '麻油', '白芝麻', '豆豉', '茄汁',
    'soy sauce', 'oyster sauce', 'cornstarch', 'sugar', 'honey', 'salt',
    'pepper', 'vinegar', 'sesame oil', 'black beans', 'char siu sauce'
  ];

  const SUPERMARKET_KEYWORDS = [
    '三文魚', '雞中翼', '雞件', '雞扒', '雞脾', '雞胸', '雞蛋', '餃子',
    '檸檬', '冬菇', '蝦米', '紅棗', '蜜棗', '枸杞', '清雞湯', '牛奶',
    'salmon', 'wing', 'chicken', 'egg', 'dumpling', 'lemon', 'shiitake',
    'dried shrimp', 'date', 'goji', 'broth', 'frozen'
  ];

  function getIngredientKey(ing) {
    return `${ing.zh.trim()}|${ing.en.trim().toLowerCase()}`;
  }

  function classifyIngredient(ing) {
    const key = getIngredientKey(ing);
    const hay = `${ing.zh} ${ing.en}`.toLowerCase();
    const isPantry = PANTRY_KEYWORDS.some(k => hay.includes(k));
    if (state.storePrefs[key]) {
      return { store: state.storePrefs[key], isPantry };
    }
    if (isPantry) {
      return { store: 'supermarket', isPantry: true };
    }
    if (SUPERMARKET_KEYWORDS.some(k => hay.includes(k))) {
      return { store: 'supermarket', isPantry: false };
    }
    return { store: 'market', isPantry: false };
  }

  function getShoppingPlan() {
    const map = new Map();

    // Dish ingredients
    state.selectedIds.forEach(id => {
      const dish = getDishById(id);
      if (!dish || !Array.isArray(dish.ingredients)) return;
      dish.ingredients.forEach(ing => {
        const key = getIngredientKey(ing);
        if (!map.has(key)) {
          const { store, isPantry } = classifyIngredient(ing);
          const defaultChecked = !isPantry;
          const checked = key in state.shoppingChecks ? Boolean(state.shoppingChecks[key]) : defaultChecked;
          map.set(key, {
            key,
            zh: ing.zh.trim(),
            en: ing.en.trim(),
            store,
            isPantry,
            isExtra: false,
            checked
          });
        }
      });
    });

    // User-added extra items
    state.extraShopItems.forEach(extra => {
      const key = extra.key;
      const checked = key in state.shoppingChecks ? Boolean(state.shoppingChecks[key]) : true;
      map.set(key, {
        key,
        zh: extra.zh,
        en: extra.en,
        store: state.storePrefs[key] || extra.store || 'supermarket',
        isPantry: false,
        isExtra: true,
        checked
      });
    });

    const all = Array.from(map.values());
    const market = all.filter(i => !i.isPantry && i.store === 'market');
    const supermarket = all.filter(i => !i.isPantry && i.store === 'supermarket');
    const pantry = all.filter(i => i.isPantry);

    // Final ordered unified "To Buy" list:
    // Wet Market items first -> Supermarket items -> Ticked Pantry -> Ticked Household Restock
    const buyMarket = all.filter(i => i.checked && !i.isPantry && i.store === 'market');
    const buySupermarket = all.filter(i => i.checked && !i.isPantry && i.store === 'supermarket');
    const buyPantry = all.filter(i => i.checked && i.isPantry);
    const buyRestockGroups = getSelectedRestockByGroup();
    const buyRestockFlat = buyRestockGroups.flatMap(g => g.items.map(item => ({
      key: `restock-${item.id}`,
      restockId: item.id,
      zh: item.zh,
      en: item.en,
      isRestock: true
    })));
    const buyRestockCount = buyRestockFlat.length;

    // Merged ordered display list (Wet Market first, then Supermarket, then Restock)
    const orderedMainItems = [...market, ...supermarket];
    const buyUnified = [...buyMarket, ...buySupermarket, ...buyPantry, ...buyRestockFlat];

    return {
      all,
      market,
      supermarket,
      orderedMainItems,
      pantry,
      buyMarket,
      buySupermarket,
      buyPantry,
      buyRestockGroups,
      buyRestockFlat,
      buyRestockCount,
      buyUnified
    };
  }

  // ===== Household Restock List Helpers =====
  function getAllRestockGroups() {
    return (window.RESTOCK_GROUPS || []).map(group => {
      const customForGroup = state.customRestockItems.filter(c => c.groupId === group.id);
      return {
        ...group,
        items: [
          ...group.items.map(i => ({ ...i, isCustom: false })),
          ...customForGroup.map(i => ({ ...i, isCustom: true }))
        ]
      };
    });
  }

  function getSelectedRestockByGroup() {
    return getAllRestockGroups()
      .map(g => ({
        ...g,
        items: g.items.filter(i => state.selectedRestockIds.includes(i.id))
      }))
      .filter(g => g.items.length > 0);
  }

  function renderRestockModal() {
    const groups = getAllRestockGroups();
    const totalPicked = state.selectedRestockIds.length;
    els.restockModalCount.textContent = totalPicked;
    els.btnRestockCopy.disabled = totalPicked === 0;
    els.btnRestockWhatsApp.disabled = totalPicked === 0;

    els.restockGroupsGrid.innerHTML = groups.map(g => {
      const pickedInGroup = g.items.filter(i => state.selectedRestockIds.includes(i.id)).length;
      return `
        <div class="restock-group-card">
          <div class="restock-group-header">
            <div>
              <h3>${g.icon} ${escapeHtml(g.zh)}</h3>
              <small>${escapeHtml(g.en)}</small>
            </div>
            <span class="restock-group-count ${pickedInGroup > 0 ? 'has-picked' : ''}">
              ${pickedInGroup > 0 ? `已選 ${pickedInGroup}` : `${g.items.length} 項`}
            </span>
          </div>
          <div class="restock-chips">
            ${g.items.map(item => {
              const active = state.selectedRestockIds.includes(item.id);
              return `
                <span class="restock-chip ${active ? 'active' : ''}">
                  <button class="restock-chip-btn" type="button" data-restock-toggle="${escapeHtml(item.id)}" aria-pressed="${active}">
                    <span>${active ? '☑' : '☐'} ${escapeHtml(item.zh)}</span>
                    ${item.en && item.en !== item.zh ? `<small>${escapeHtml(item.en)}</small>` : ''}
                  </button>
                  ${item.isCustom ? `<button class="restock-del-btn" type="button" data-restock-del="${escapeHtml(item.id)}" title="刪除 Remove">✕</button>` : ''}
                </span>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function buildRestockOnlyMessage() {
    const groups = getSelectedRestockByGroup();
    const lines = [
      `🛍️ 日常補貨購買清單 / Household Restock List`,
      `📅 日期 Date: ${state.dinnerDate}`,
      ``
    ];
    groups.forEach(g => {
      lines.push(`【${g.icon} ${g.zh} ${g.en}】`);
      g.items.forEach(i => {
        lines.push(`☐ ${i.zh}${i.en && i.en !== i.zh ? ` (${i.en})` : ''}`);
      });
      lines.push(``);
    });
    lines.push(`唔該晒！Thank you! 🙏`);
    return lines.join('\n');
  }

  function renderShoppingChip(item) {
    return `
      <span class="shop-item-chip ${item.checked ? 'checked' : ''} ${item.isPantry ? 'pantry-chip' : ''}">
        <button class="shop-item-toggle" type="button" data-shop-toggle="${escapeHtml(item.key)}" aria-pressed="${item.checked}">
          <span>${item.checked ? '☑' : '☐'} ${escapeHtml(item.zh)}</span>
          ${item.en && item.en !== item.zh ? `<small>${escapeHtml(item.en)}</small>` : ''}
        </button>
        ${item.isExtra ? `<button class="shop-swap-btn" type="button" data-shop-del="${escapeHtml(item.key)}" title="刪除 Remove">✕</button>` : ''}
      </span>
    `;
  }

  function renderShoppingSection(plan) {
    const totalToBuy = plan.buyUnified.length;
    els.shoppingCountLabel.textContent = `已選 ${totalToBuy} 項要買 · ${totalToBuy} to buy`;

    const mainChipsHtml = [
      ...plan.orderedMainItems.map(renderShoppingChip),
      ...plan.buyRestockFlat.map(item => `
        <span class="shop-item-chip checked">
          <button class="shop-item-toggle" type="button" data-restock-remove="${escapeHtml(item.restockId)}" title="點擊移除">
            <span>☑ ${escapeHtml(item.zh)}</span>
            ${item.en && item.en !== item.zh ? `<small>${escapeHtml(item.en)}</small>` : ''}
          </button>
          <button class="shop-swap-btn" type="button" data-restock-remove="${escapeHtml(item.restockId)}" title="移除 Remove">✕</button>
        </span>
      `)
    ].join('');

    const sections = [];

    if (mainChipsHtml) {
      sections.push(`
        <div class="shop-group">
          <div class="shop-items-wrap">
            ${mainChipsHtml}
          </div>
        </div>
      `);
    }

    if (plan.pantry.length > 0) {
      sections.push(`
        <div class="shop-group">
          <div class="shop-group-title">
            <span>🧂 屋企常備調味（唔夠先剔）· Pantry</span>
            <small>${plan.pantry.filter(i => i.checked).length} 需補貨</small>
          </div>
          <div class="shop-items-wrap">
            ${plan.pantry.map(renderShoppingChip).join('')}
          </div>
        </div>
      `);
    }

    els.shoppingGroups.innerHTML = sections.join('');
  }

  // ===== Render Sidebar & Mobile Bar =====
  function renderSidebar() {
    const selectedDishes = state.selectedIds.map(getDishById).filter(Boolean);
    const count = selectedDishes.length;
    const plan = getShoppingPlan();
    const restockCount = plan.buyRestockCount;

    els.selectedBadge.textContent = count;
    els.mobileBadge.textContent = count || restockCount;
    els.peopleCount.textContent = state.people;
    els.dinnerDate.value = state.dinnerDate;
    els.customNoteInput.value = state.customNote;

    if (els.restockHeaderBadge) {
      els.restockHeaderBadge.textContent = restockCount;
      els.restockHeaderBadge.classList.toggle('hidden', restockCount === 0);
    }

    const hasChaCha = hasChaChaInstructions();
    const hasAnything = count > 0 || restockCount > 0 || hasChaCha;
    els.btnHelperView.disabled = !hasAnything;
    els.btnWhatsApp.disabled = !hasAnything;
    els.btnCopyText.disabled = !hasAnything;
    els.mobileBarAction.disabled = !hasAnything;
    els.btnClearMenu.classList.toggle('hidden', !hasAnything);

    renderChaChaControls();

    if (count === 0) {
      els.selectedList.innerHTML = `
        <div class="selected-empty">
          <div class="empty-icon">🥢</div>
          <div>未揀選任何晚餐菜式</div>
          <div>Tap dishes on the left or open 🛍️ 日常購買!</div>
        </div>
      `;
    } else {
      els.selectedList.innerHTML = selectedDishes.map(dish => {
        const cat = getCategoryInfo(dish.category);
        const thumb = dish.image
          ? `<img class="selected-thumb" src="${escapeHtml(dish.image)}" alt="" />`
          : `<div class="selected-thumb-placeholder">${cat.icon}</div>`;
        return `
          <div class="selected-item">
            ${thumb}
            <div class="selected-info">
              <strong>${escapeHtml(dish.zh)}</strong>
              <span>${escapeHtml(dish.en)}</span>
            </div>
            <button class="remove-item-btn" type="button" data-remove-id="${escapeHtml(dish.id)}" aria-label="移除 Remove">✕</button>
          </div>
        `;
      }).join('');
    }

    if (plan.all.length > 0 || restockCount > 0) {
      els.shoppingPreview.classList.remove('hidden');
      renderShoppingSection(plan);
    } else {
      els.shoppingPreview.classList.add('hidden');
    }

    if (!hasAnything) {
      els.mobileBarTitle.textContent = '未揀餸 · No dishes yet';
      els.mobileBarSub.textContent = '點擊菜式或用「一鍵配搭」· Tap dishes to add';
    } else if (count > 0) {
      const extras = [];
      if (restockCount > 0) extras.push(`${restockCount} 日常補貨`);
      if (hasChaCha) extras.push('👧 茶茶日程');
      const extraHint = extras.length > 0 ? ` ＋ ${extras.join('、')}` : '';
      els.mobileBarTitle.textContent = `已揀 ${count} 款菜式${extraHint}`;
      els.mobileBarSub.textContent = selectedDishes.map(d => d.zh).join('、');
    } else if (restockCount > 0) {
      els.mobileBarTitle.textContent = `已揀 ${restockCount} 項日常補貨${hasChaCha ? ' ＋ 👧 茶茶日程' : ''}`;
      els.mobileBarSub.textContent = plan.buyRestockGroups.flatMap(g => g.items.map(i => i.zh)).join('、');
    } else {
      els.mobileBarTitle.textContent = '👧 茶茶接放學／餵藥提醒';
      const pickup = getChaChaPickupLabel();
      const meds = getSelectedMedicineSlots();
      const parts = [];
      if (pickup) parts.push(`接放學 ${pickup.en}`);
      if (meds.length > 0) parts.push(`餵藥：${meds.map(m => m.zh).join('、')}`);
      els.mobileBarSub.textContent = parts.join(' · ');
    }

    // Quick notes
    els.quickNotesGrid.innerHTML = window.QUICK_NOTES.map(note => {
      const active = state.selectedNotes.includes(note.id) ? 'active' : '';
      return `
        <button class="note-chip ${active}" type="button" data-note-id="${note.id}">
          ${note.zh} · ${note.en}
        </button>
      `;
    }).join('');
  }

  // ===== Toggle Dish =====
  function toggleDish(dishId) {
    const idx = state.selectedIds.indexOf(dishId);
    if (idx >= 0) {
      state.selectedIds.splice(idx, 1);
    } else {
      state.selectedIds.push(dishId);
    }
    saveDraft();
    renderDishGrid();
    renderSidebar();
  }

  function toggleFavorite(dishId) {
    const idx = state.favorites.indexOf(dishId);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast('已從最愛移除 · Removed from favorites');
    } else {
      state.favorites.push(dishId);
      showToast('❤️ 已加入最愛 · Added to favorites');
    }
    saveJSON(STORAGE_KEYS.favorites, state.favorites);
    renderDishGrid();
  }

  // ===== Smart Mon-Fri Weekly Menu Planner (Royal Supermarket Wed Pork + Daily Fish for BB) =====
  function saveWeeklyPlan() {
    saveJSON(STORAGE_KEYS.weeklyPlan, {
      prefs: state.weeklyPrefs,
      days: state.weeklyDays,
      locks: state.weeklyLocks
    });
  }

  function hasBuiltInVeggie(dishId) {
    return [
      'zucchini-pork-slices', 'broccoli-pork-slices', 'okra-pork-slices',
      'steamed-pumpkin-pork', 'beef-broccoli', 'choy-sum-beef', 'potato-braised-chicken',
      'asparagus-chicken', 'asparagus-prawns', 'bell-pepper-chicken', 'bell-pepper-pork',
      'cabbage-pork-slices', 'sweet-potato-pork', 'carrot-corn-minced-pork'
    ].includes(dishId);
  }

  function generateDayDishes(dayKey, usedIds, prefs) {
    const all = getAllDishes();
    const byMeta = (pred) => all.filter(d => pred(d, getDishWeeklyMeta(d)));

    // Priority pools
    const kidFish = byMeta((d, m) => m.protein === 'fish' && m.kidFriendly);
    const allFish = byMeta((d, m) => m.protein === 'fish');
    const chickenPool = byMeta((d, m) => m.protein === 'chicken');
    const beefPrawnPool = byMeta((d, m) => m.protein === 'beef' || m.protein === 'prawn');
    const porkChopPool = byMeta((d, m) => m.wedPack === 'pork-chop');
    const porkCollarPool = byMeta((d, m) => m.wedPack === 'pork-collar' && d.category === 'meat');
    const porkGeneralPool = byMeta((d, m) => m.protein === 'pork' && m.kidFriendly);
    const vegPool = byMeta((d, m) => d.category === 'veg');
    const eggTofuPool = byMeta((d, m) => d.category === 'egg-tofu');
    const soupPool = byMeta((d, m) => d.category === 'soup');

    const picked = [];
    const take = (pool, fallbackPool = []) => {
      const exclude = [...usedIds, ...picked];
      const chosen = pickRandom(pool, exclude) || pickRandom(fallbackPool, exclude) || pickRandom(pool, picked);
      if (chosen && !picked.includes(chosen.id)) {
        picked.push(chosen.id);
        return chosen;
      }
      return null;
    };

    const isWedThuFri = dayKey === 'wed' || dayKey === 'thu' || dayKey === 'fri';

    // 1. Main meat / protein dish
    let mainDish = null;
    if (prefs.wedRoyalPork && dayKey === 'wed') {
      // Wednesday: Royal Supermarket discount Pork Chop pack!
      mainDish = take(porkChopPool, porkCollarPool);
    } else if (prefs.wedRoyalPork && (dayKey === 'thu' || dayKey === 'fri')) {
      // Thu & Fri: Use Wednesday's fresh 梅頭瘦 (pork collar / lean)
      mainDish = take(porkCollarPool, porkGeneralPool);
    } else if (dayKey === 'mon' || dayKey === 'tue') {
      // Mon & Tue: Chicken, light pork, or rare Beef/Prawn (only if enabled & not already used)
      const alreadyHasBeefPrawn = Array.from(usedIds).some(id => {
        const d = getDishById(id);
        if (!d) return false;
        const p = getDishWeeklyMeta(d).protein;
        return p === 'beef' || p === 'prawn';
      });
      if (prefs.allowBeefPrawn && !alreadyHasBeefPrawn && (dayKey === 'tue' || Math.random() < 0.5)) {
        mainDish = take(beefPrawnPool, chickenPool);
      } else {
        mainDish = take(chickenPool, porkGeneralPool);
      }
    } else {
      mainDish = take([...chickenPool, ...porkGeneralPool], all.filter(d => d.category === 'meat'));
    }

    // 2. BB Fish dish (dailyFish = ON ensures a toddler-friendly fish every night!)
    if (prefs.dailyFish) {
      take(kidFish, allFish);
    } else {
      take(eggTofuPool, kidFish);
    }

    // 3. Balanced 3rd dish: if main already contains veggies (e.g. 西蘭花炒肉片 / 翠玉瓜炒肉片), pair with Egg/Tofu; else pair with Veg!
    if (mainDish && hasBuiltInVeggie(mainDish.id)) {
      take(eggTofuPool, vegPool);
    } else {
      take(vegPool, eggTofuPool);
    }

    // 4. Soup on Wed & Fri (using the 2 packs of 西施骨 bought on Wednesday morning!)
    if (prefs.includeSoup && (dayKey === 'wed' || dayKey === 'fri')) {
      take(soupPool);
    }

    return picked;
  }

  function generateWeeklyPlan(respectLocks = true) {
    const nextDays = {};
    const usedIds = new Set();

    // Preserve locked days first
    if (respectLocks && state.weeklyDays) {
      WEEKDAYS.forEach(d => {
        if (state.weeklyLocks[d.key] && Array.isArray(state.weeklyDays[d.key])) {
          nextDays[d.key] = [...state.weeklyDays[d.key]];
          nextDays[d.key].forEach(id => usedIds.add(id));
        }
      });
    }

    // Generate Wednesday first (so Wed gets Pork Chop cleanly), then Thu/Fri (梅頭瘦 + 西施骨湯), then Mon/Tue
    const genOrder = ['wed', 'thu', 'fri', 'mon', 'tue'];
    genOrder.forEach(dayKey => {
      if (nextDays[dayKey]) return;
      const dishIds = generateDayDishes(dayKey, usedIds, state.weeklyPrefs);
      nextDays[dayKey] = dishIds;
      dishIds.forEach(id => usedIds.add(id));
    });

    state.weeklyDays = nextDays;
    saveWeeklyPlan();
  }

  function rerollSingleDay(dayKey) {
    if (!state.weeklyDays) generateWeeklyPlan(false);
    const otherIds = new Set();
    WEEKDAYS.forEach(d => {
      if (d.key !== dayKey && Array.isArray(state.weeklyDays[d.key])) {
        state.weeklyDays[d.key].forEach(id => otherIds.add(id));
      }
    });
    state.weeklyDays[dayKey] = generateDayDishes(dayKey, otherIds, state.weeklyPrefs);
    saveWeeklyPlan();
    renderWeeklyModal();
    const dayObj = WEEKDAYS.find(d => d.key === dayKey);
    showToast(`🎲 已重新配搭${dayObj ? dayObj.zh : ''}餐單！`);
  }

  function getWedPackBadgeForDay(dayKey, dish) {
    if (!state.weeklyPrefs.wedRoyalPork) return null;
    if (dayKey !== 'wed' && dayKey !== 'thu' && dayKey !== 'fri') return null;
    const meta = getDishWeeklyMeta(dish);
    if (!meta.wedPack || !window.WED_ROYAL_PORK_MISSION) return null;
    return window.WED_ROYAL_PORK_MISSION.packs.find(p => p.id === meta.wedPack) || null;
  }

  function renderWeeklyModal() {
    if (!state.weeklyDays) {
      generateWeeklyPlan(false);
    }

    // Sync pref chips
    document.querySelectorAll('[data-wpref]').forEach(btn => {
      const key = btn.dataset.wpref;
      btn.classList.toggle('active', Boolean(state.weeklyPrefs[key]));
    });

    const mission = window.WED_ROYAL_PORK_MISSION;

    els.weeklyDaysList.innerHTML = WEEKDAYS.map(day => {
      const dishIds = (state.weeklyDays[day.key] || []).filter(id => Boolean(getDishById(id)));
      const isLocked = Boolean(state.weeklyLocks[day.key]);
      const isWed = day.key === 'wed';

      const wedBannerHtml = (isWed && state.weeklyPrefs.wedRoyalPork && mission) ? `
        <div class="wed-mission-banner">
          <strong>⏰ ${escapeHtml(mission.timeZh)}</strong>
          <div class="wed-mission-en">${escapeHtml(mission.timeEn)}</div>
          <div class="wed-packs-row">
            ${mission.packs.map(p => `<span class="wed-pack-badge">🛒 ${escapeHtml(p.zh)} · ${escapeHtml(p.en)}</span>`).join('')}
          </div>
        </div>
      ` : '';

      return `
        <div class="week-day-card ${isLocked ? 'locked' : ''} ${isWed && state.weeklyPrefs.wedRoyalPork ? 'wed-special' : ''}">
          <div class="week-day-header">
            <div class="week-day-title">
              <h3>${day.zh}</h3>
              <span class="week-day-en">${day.en}</span>
              ${isWed && state.weeklyPrefs.wedRoyalPork ? '<span class="wed-pill">🛒 來來豬肉折上折日</span>' : ''}
            </div>
            <div class="week-day-controls no-print">
              <button class="w-ctrl-btn ${isLocked ? 'locked-on' : ''}" type="button" data-w-lock="${day.key}" title="鎖定呢日唔好轉">
                ${isLocked ? '🔒 已鎖定' : '📌 鎖定'}
              </button>
              <button class="w-ctrl-btn" type="button" data-w-reroll="${day.key}" title="只換呢一日">
                🎲 換呢日
              </button>
              <button class="w-ctrl-btn use-today" type="button" data-w-use="${day.key}" title="套用到今日晚餐清單">
                📥 用喺今日
              </button>
            </div>
          </div>

          ${wedBannerHtml}

          <div class="week-dish-rows">
            ${dishIds.map((id, idx) => {
              const dish = getDishById(id);
              const meta = getDishWeeklyMeta(dish);
              const wedPack = getWedPackBadgeForDay(day.key, dish);
              const cat = getCategoryInfo(dish.category);
              const thumbHtml = dish.image
                ? `<img class="week-dish-thumb" src="${escapeHtml(dish.image)}" alt="" />`
                : `<div class="selected-thumb-placeholder">${cat.icon}</div>`;
              return `
                <div class="week-dish-row">
                  ${thumbHtml}
                  <div class="week-dish-meta">
                    <strong>
                      <span>${escapeHtml(dish.zh)}</span>
                      ${wedPack ? `<span class="pork-pack-chip">🏷️ ${escapeHtml(wedPack.tagZh)}</span>` : ''}
                      ${meta.protein === 'fish' ? '<span class="fish-kid-chip">🐟 BB魚</span>' : ''}
                    </strong>
                    <small>${escapeHtml(dish.en)}</small>
                  </div>
                  <div class="week-dish-actions no-print">
                    <button class="w-ctrl-btn" type="button" data-w-swap="${day.key}:${idx}">🔀 換</button>
                    <button class="remove-item-btn" type="button" data-w-del="${day.key}:${idx}" aria-label="移除">✕</button>
                  </div>
                </div>
              `;
            }).join('') || '<p style="font-size:0.8rem;color:var(--text-muted);margin:4px 0;">未有菜式，按下面「加菜」揀選</p>'}
          </div>

          <button class="week-add-dish-btn no-print" type="button" data-w-add="${day.key}">
            ＋ 為${day.zh}加多一款菜式 · Add dish to ${day.en}
          </button>
        </div>
      `;
    }).join('');
  }

  // ===== Fast Swap / Add Dish Picker for Weekly Plan =====
  const SWAP_TABS = [
    { id: 'all', label: '全部 All' },
    { id: 'kid', label: '👶 啱三歲BB' },
    { id: 'fish', label: '🐟 魚類 Fish' },
    { id: 'chicken', label: '🍗 雞肉 Chicken' },
    { id: 'pork', label: '🥩 豬肉 Pork' },
    { id: 'veg-egg', label: '🥬 菜／蛋豆腐' },
    { id: 'soup', label: '🍲 湯水 Soup' }
  ];

  function openWeeklySwapModal(dayKey, dishIdx) {
    const dayObj = WEEKDAYS.find(d => d.key === dayKey);
    let defaultFilter = 'all';

    if (dishIdx !== null && state.weeklyDays && state.weeklyDays[dayKey]) {
      const currentDish = getDishById(state.weeklyDays[dayKey][dishIdx]);
      if (currentDish) {
        const meta = getDishWeeklyMeta(currentDish);
        if (meta.protein === 'fish') defaultFilter = 'fish';
        else if (meta.protein === 'chicken') defaultFilter = 'chicken';
        else if (meta.protein === 'pork') defaultFilter = 'pork';
        else if (currentDish.category === 'soup') defaultFilter = 'soup';
        else if (currentDish.category === 'veg' || currentDish.category === 'egg-tofu') defaultFilter = 'veg-egg';
        els.weeklySwapTitle.textContent = `🔀 替換${dayObj.zh}「${currentDish.zh}」`;
      }
    } else {
      els.weeklySwapTitle.textContent = `＋ 為${dayObj.zh}加入菜式 · Add Dish`;
    }

    state.swapContext = { dayKey, dishIdx, filter: defaultFilter, search: '' };
    els.swapSearchInput.value = '';
    renderSwapModal();
    openModal('weeklySwapModal');
  }

  function renderSwapModal() {
    if (!state.swapContext) return;
    const { dayKey, filter, search } = state.swapContext;

    els.swapFilterTabs.innerHTML = SWAP_TABS.map(t => `
      <button class="swap-tab ${filter === t.id ? 'active' : ''}" type="button" data-swap-tab="${t.id}">
        ${t.label}
      </button>
    `).join('');

    const usedInWeek = new Set();
    WEEKDAYS.forEach(d => {
      (state.weeklyDays[d.key] || []).forEach(id => usedInWeek.add(id));
    });

    const q = search.trim().toLowerCase();
    const candidates = getAllDishes().filter(dish => {
      const meta = getDishWeeklyMeta(dish);
      if (filter === 'kid' && !meta.kidFriendly) return false;
      if (filter === 'fish' && meta.protein !== 'fish') return false;
      if (filter === 'chicken' && meta.protein !== 'chicken') return false;
      if (filter === 'pork' && meta.protein !== 'pork') return false;
      if (filter === 'veg-egg' && dish.category !== 'veg' && dish.category !== 'egg-tofu') return false;
      if (filter === 'soup' && dish.category !== 'soup') return false;
      if (q && !`${dish.zh} ${dish.en}`.toLowerCase().includes(q)) return false;
      return true;
    });

    els.swapDishList.innerHTML = candidates.map(dish => {
      const inWeek = usedInWeek.has(dish.id);
      const wedPack = getWedPackBadgeForDay(dayKey, dish);
      const cat = getCategoryInfo(dish.category);
      const thumb = dish.image
        ? `<img class="week-dish-thumb" src="${escapeHtml(dish.image)}" alt="" />`
        : `<div class="selected-thumb-placeholder">${cat.icon}</div>`;
      return `
        <button class="swap-dish-option ${inWeek ? 'already-week' : ''}" type="button" data-swap-pick="${escapeHtml(dish.id)}">
          ${thumb}
          <div class="week-dish-meta">
            <strong>
              <span>${escapeHtml(dish.zh)}</span>
              ${wedPack ? `<span class="pork-pack-chip">${escapeHtml(wedPack.tagZh)}</span>` : ''}
              ${isDishKidFriendly(dish) ? '<span class="fish-kid-chip">👶 啱BB</span>' : ''}
            </strong>
            <small>${escapeHtml(dish.en)}${inWeek ? ' · (本週已選)' : ''}</small>
          </div>
        </button>
      `;
    }).join('') || '<p style="text-align:center;color:var(--text-muted);font-size:0.84rem;padding:20px;">搵唔到相關菜式</p>';
  }

  function buildWeeklyBilingualMessage() {
    if (!state.weeklyDays) generateWeeklyPlan(false);
    const mission = window.WED_ROYAL_PORK_MISSION;
    const lines = [
      `📅 米令的一週晚餐餐單（星期一至五）`,
      `Weekly Dinner Plan (Mon–Fri)`,
      `👨‍👩‍👧 人數 People: ${state.people} 位 / ${state.people} pax`
    ];

    if (state.weeklyPrefs.wedRoyalPork && mission) {
      lines.push(``);
      lines.push(`【⭐ 星期三朝早特別採購 Wednesday Morning Pork Buy】`);
      lines.push(`⏰ ${mission.timeZh}`);
      lines.push(`   (${mission.timeEn})`);
      mission.packs.forEach(p => {
        lines.push(`☐ ${p.zh} (${p.en})`);
      });
    }

    WEEKDAYS.forEach(day => {
      const dishes = (state.weeklyDays[day.key] || []).map(getDishById).filter(Boolean);
      lines.push(``);
      lines.push(`【${day.zh} ${day.en}】`);
      dishes.forEach((d, idx) => {
        const wedPack = getWedPackBadgeForDay(day.key, d);
        const tag = wedPack ? ` [${wedPack.tagZh} / ${wedPack.tagEn}]` : '';
        lines.push(`${idx + 1}. ${d.zh} — ${d.en}${tag}`);
      });
    });

    lines.push(``);
    lines.push(`唔該晒！Thank you! 🙏`);
    return lines.join('\n');
  }

  function openWeeklyModal() {
    if (!state.weeklyDays) {
      generateWeeklyPlan(false);
    }
    renderWeeklyModal();
    openModal('weeklyModal');
  }

  // ===== Quick Combo Generator =====
  function pickRandom(list, excludeIds = []) {
    const pool = list.filter(d => !excludeIds.includes(d.id));
    if (pool.length === 0) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function applyQuickCombo(comboType) {
    const all = getAllDishes();
    const meats = all.filter(d => d.category === 'meat');
    const seafoods = all.filter(d => d.category === 'seafood');
    const vegs = all.filter(d => d.category === 'veg');
    const eggTofus = all.filter(d => d.category === 'egg-tofu');
    const soups = all.filter(d => d.category === 'soup');

    const picked = [];
    const add = (dish) => { if (dish && !picked.includes(dish.id)) picked.push(dish.id); };

    if (comboType === '3-1') {
      add(pickRandom(meats, picked));
      add(pickRandom([...seafoods, ...eggTofus], picked));
      add(pickRandom(vegs, picked));
      add(pickRandom(soups, picked));
      showToast('✨ 已為你配搭「三餸一湯」· 3 Dishes + 1 Soup picked!');
    } else if (comboType === '2-1') {
      add(pickRandom([...meats, ...seafoods], picked));
      add(pickRandom(vegs, picked));
      add(pickRandom(soups, picked));
      showToast('✨ 已為你配搭「兩餸一湯」· 2 Dishes + 1 Soup picked!');
    } else if (comboType === '2-0') {
      add(pickRandom([...meats, ...seafoods, ...eggTofus], picked));
      add(pickRandom(vegs, picked));
      showToast('✨ 已為你配搭「簡單兩餸」· 2 Easy Dishes picked!');
    }

    state.selectedIds = picked;
    saveDraft();
    renderDishGrid();
    renderSidebar();
  }

  // ===== Build Bilingual Share Message =====
  function buildBilingualMessage() {
    const dishes = state.selectedIds.map(getDishById).filter(Boolean);
    const plan = getShoppingPlan();
    const activeNotes = window.QUICK_NOTES.filter(n => state.selectedNotes.includes(n.id));
    const pickup = getChaChaPickupLabel();
    const medSlots = getSelectedMedicineSlots();

    const lines = [
      `🍽️ 米令的每日餐單 / Daily Menu & Schedule`,
      `📅 日期 Date: ${state.dinnerDate}`,
      ...(dishes.length > 0 ? [`👨‍👩‍👧 人數 People: ${state.people} 位 / ${state.people} pax`] : [])
    ];

    if (pickup || medSlots.length > 0) {
      lines.push(``);
      lines.push(`【👧 茶茶重要日程 Cha Cha's Schedule】`);
      if (pickup) {
        lines.push(`🎒 接茶茶放學 Pick up Cha Cha: ${pickup.zh} (${pickup.en})`);
      }
      if (medSlots.length > 0) {
        const medStr = medSlots.map(m => `${m.zh} (${m.en})`).join('、');
        lines.push(`💊 餵藥時間 Give Medicine: ${medStr}`);
        if (state.medicineNote.trim()) {
          lines.push(`📝 藥物備註 Medicine Note: ${state.medicineNote.trim()}`);
        }
      }
    }

    if (dishes.length > 0) {
      lines.push(``);
      lines.push(`【今晚菜式 Dishes】`);
      dishes.forEach((d, idx) => {
        lines.push(`${idx + 1}. ${d.zh} — ${d.en}`);
      });
    }

    if (plan.buyUnified.length > 0) {
      lines.push(``);
      lines.push(`【🛒 買餸及購買清單 Shopping List】`);
      plan.buyUnified.forEach(i => {
        lines.push(`☐ ${i.zh}${i.en && i.en !== i.zh ? ` (${i.en})` : ''}`);
      });
    } else if (dishes.length > 0) {
      lines.push(``);
      lines.push(`【買餸 Shopping】`);
      lines.push(`• 屋企已有材料，唔使買餸 / All ingredients available at home`);
    }

    if (activeNotes.length > 0 || state.customNote.trim()) {
      lines.push(``);
      lines.push(`【備註 Notes】`);
      activeNotes.forEach(n => {
        lines.push(`• ${n.zh} / ${n.en}`);
      });
      if (state.customNote.trim()) {
        lines.push(`• ${state.customNote.trim()}`);
      }
    }

    lines.push(``);
    lines.push(`唔該晒！Thank you! 🙏`);
    return lines.join('\n');
  }

  function recordHistory() {
    const dishes = state.selectedIds.map(getDishById).filter(Boolean);
    if (dishes.length === 0) return;
    const entry = {
      id: Date.now(),
      date: state.dinnerDate,
      people: state.people,
      dishIds: [...state.selectedIds],
      dishNames: dishes.map(d => d.zh)
    };
    // Avoid exact duplicate at top
    const prev = state.history[0];
    if (prev && prev.date === entry.date && JSON.stringify(prev.dishIds) === JSON.stringify(entry.dishIds)) {
      return;
    }
    state.history = [entry, ...state.history].slice(0, 20);
    saveJSON(STORAGE_KEYS.history, state.history);
  }

  async function copyTextHelper(text, toastMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(toastMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(toastMsg);
    }
  }

  async function copyMenuText() {
    if (state.selectedIds.length === 0 && state.selectedRestockIds.length === 0 && !hasChaChaInstructions()) return;
    const text = buildBilingualMessage();
    recordHistory();
    await copyTextHelper(text, '📋 已複製中英文清單！Copied to clipboard');
  }

  function shareViaWhatsApp() {
    if (state.selectedIds.length === 0 && state.selectedRestockIds.length === 0 && !hasChaChaInstructions()) return;
    const text = buildBilingualMessage();
    recordHistory();
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  // ===== Helper Visual Card Modal =====
  function openHelperModal() {
    const dishes = state.selectedIds.map(getDishById).filter(Boolean);
    const plan = getShoppingPlan();
    const pickup = getChaChaPickupLabel();
    const medSlots = getSelectedMedicineSlots();
    if (dishes.length === 0 && plan.buyRestockCount === 0 && !pickup && medSlots.length === 0) return;
    recordHistory();

    const activeNotes = window.QUICK_NOTES.filter(n => state.selectedNotes.includes(n.id));
    const allNoteLines = [
      ...activeNotes.map(n => `${n.zh} · ${n.en}`),
      ...(state.customNote.trim() ? [state.customNote.trim()] : [])
    ];

    const chaChaCardHtml = (pickup || medSlots.length > 0) ? `
      <div class="helper-chacha-card">
        <h4>👧 茶茶重要日程與餵藥提醒 · Cha Cha's Pickup &amp; Medicine</h4>
        <div class="helper-chacha-grid">
          ${pickup ? `
            <div class="helper-chacha-item">
              <div class="hc-label">🎒 接茶茶放學 · Pick up Cha Cha</div>
              <div class="hc-time">${escapeHtml(pickup.en)} <small style="font-size:0.86rem;font-weight:600;">(${escapeHtml(pickup.zh)})</small></div>
            </div>
          ` : ''}
          ${medSlots.length > 0 ? `
            <div class="helper-chacha-item">
              <div class="hc-label">💊 餵藥時間（餵完可勾選）· Give Medicine</div>
              <div class="helper-med-checks">
                ${medSlots.map(m => `
                  <label class="check-row" style="padding:5px 9px;">
                    <input type="checkbox" />
                    <span>${m.icon} <strong>${escapeHtml(m.zh)}</strong> <small>${escapeHtml(m.en)}</small></span>
                  </label>
                `).join('')}
              </div>
              ${state.medicineNote.trim() ? `<p class="helper-med-note">📝 ${escapeHtml(state.medicineNote.trim())}</p>` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    ` : '';

    const shoppingBodyHtml = plan.buyUnified.length > 0
      ? `
        <div class="checklist">
          ${plan.buyUnified.map((ing, idx) => `
            <label class="check-row" data-check-row="${idx}">
              <input type="checkbox" />
              <span><strong>${escapeHtml(ing.zh)}</strong>${ing.en && ing.en !== ing.zh ? `<br /><small>${escapeHtml(ing.en)}</small>` : ''}</span>
            </label>
          `).join('')}
        </div>
      `
      : '<p style="color:var(--text-muted);font-size:0.86rem;">屋企已有材料，今日唔使買餸 · No items to buy today</p>';

    els.helperCardContent.innerHTML = `
      <div class="helper-banner">
        <div>
          <h3>米令的每日餐單 · Daily Menu</h3>
          <p>請準備以下菜式 · Please prepare the following dishes</p>
        </div>
        <div class="helper-meta-badges">
          <span class="helper-badge">📅 ${escapeHtml(state.dinnerDate)}</span>
          <span class="helper-badge">👨‍👩‍👧 ${state.people} 人 / ${state.people} pax</span>
          <span class="helper-badge">🍽️ ${dishes.length} 款 / ${dishes.length} dishes</span>
        </div>
      </div>

      ${chaChaCardHtml}

      ${dishes.length > 0 ? `
        <div class="helper-dishes-grid">
          ${dishes.map((d, idx) => {
            const cat = getCategoryInfo(d.category);
            const imgHtml = d.image
              ? `<img src="${escapeHtml(d.image)}" alt="${escapeHtml(d.zh)}" />`
              : `<div class="dish-placeholder" style="aspect-ratio:4/3;">${cat.icon}</div>`;
            return `
              <div class="helper-dish-card">
                ${imgHtml}
                <div class="helper-dish-info">
                  <p class="h-zh">${idx + 1}. ${escapeHtml(d.zh)}</p>
                  <p class="h-en">${escapeHtml(d.en)}</p>
                  ${d.tipZh ? `<p class="h-tip">${escapeHtml(d.tipZh)}</p>` : ''}
                  ${d.tipEn ? `<p class="h-tip">${escapeHtml(d.tipEn)}</p>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      <div class="helper-section-grid">
        <div class="helper-box">
          <h4>🛒 買餸及購買清單 · Shopping Checklist (${plan.buyUnified.length})</h4>
          ${shoppingBodyHtml}
        </div>

        <div class="helper-box">
          <h4>📝 特別備註 · Special Notes</h4>
          ${allNoteLines.length > 0 ? `
            <ul class="helper-notes-list">
              ${allNoteLines.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
            </ul>
          ` : '<p style="color:var(--text-muted);font-size:0.86rem;">沒有特別備註 · No special notes</p>'}
        </div>
      </div>
    `;

    openModal('helperModal');
    closeMobileDrawer();
  }

  // ===== Dish Detail Modal =====
  function openDetailModal(dishId) {
    const dish = getDishById(dishId);
    if (!dish) return;
    const cat = getCategoryInfo(dish.category);
    const isSelected = state.selectedIds.includes(dish.id);
    const isCustom = state.customDishes.some(d => d.id === dish.id);

    const heroHtml = dish.image
      ? `<img class="detail-hero" src="${escapeHtml(dish.image)}" alt="${escapeHtml(dish.zh)}" />`
      : `<div class="detail-hero dish-placeholder">${cat.icon}</div>`;

    els.detailModalContent.innerHTML = `
      ${heroHtml}
      <div class="detail-body">
        <h2>${escapeHtml(dish.zh)}</h2>
        <p class="detail-en">${escapeHtml(dish.en)}</p>
        <div class="detail-meta-row">
          <span class="meta-tag">${cat.icon} ${cat.zh} · ${cat.en}</span>
          <span class="meta-tag">🔥 ${escapeHtml(dish.methodZh || '家常')} · ${escapeHtml(dish.methodEn || 'Home-style')}</span>
          <span class="meta-tag">⏱ ${escapeHtml(dish.prepTime || '20 min')}</span>
        </div>

        ${(dish.tipZh || dish.tipEn) ? `
          <div class="detail-tip-box">
            ${dish.tipZh ? `<p><strong>煮法貼士：</strong>${escapeHtml(dish.tipZh)}</p>` : ''}
            ${dish.tipEn ? `<p><strong>Cooking Tip:</strong> ${escapeHtml(dish.tipEn)}</p>` : ''}
          </div>
        ` : ''}

        <div class="block-title">
          <span>🥬 主要材料</span>
          <small>Key Ingredients</small>
        </div>
        <div class="detail-ing-list">
          ${(dish.ingredients || []).map(ing => `
            <span class="detail-ing-pill">${escapeHtml(ing.zh)} · ${escapeHtml(ing.en)}</span>
          `).join('') || '<span style="color:var(--text-muted);font-size:0.84rem;">未填寫材料 · Not listed</span>'}
        </div>

        <div class="detail-footer">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <label class="detail-photo-upload">
              📷 更換實物相 Upload Photo
              <input type="file" accept="image/*" data-override-photo="${escapeHtml(dish.id)}" style="display:none;" />
            </label>
            ${isCustom ? `<button class="btn-text-danger" type="button" data-delete-custom="${escapeHtml(dish.id)}">刪除 Delete</button>` : ''}
          </div>
          <button class="btn ${isSelected ? 'btn-outline' : 'btn-primary'}" type="button" data-detail-toggle="${escapeHtml(dish.id)}">
            ${isSelected ? '✓ 已加入清單（點擊移除）Remove' : '＋ 加入今晚菜單 Add to Menu'}
          </button>
        </div>
      </div>
    `;

    openModal('detailModal');
  }

  // ===== History Modal =====
  function openHistoryModal() {
    if (state.history.length === 0) {
      els.historyList.innerHTML = `
        <div class="selected-empty">
          <div class="empty-icon">📅</div>
          <div>暫時未有歷史記錄</div>
          <div>No recent dinner menus yet. Share or open a Helper Card to save!</div>
        </div>
      `;
    } else {
      els.historyList.innerHTML = state.history.map(item => `
        <div class="history-card">
          <div>
            <div class="history-date">📅 ${escapeHtml(item.date)} · ${item.people} 人 / pax</div>
            <div class="history-dishes">${escapeHtml(item.dishNames.join('、'))}</div>
          </div>
          <button class="btn btn-secondary btn-sm" type="button" data-reuse-history="${item.id}">
            重用 Reuse
          </button>
        </div>
      `).join('');
    }
    openModal('historyModal');
  }

  // ===== Modal Helpers =====
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
    const anyOpen = document.querySelector('.modal:not(.hidden)');
    if (!anyOpen) document.body.style.overflow = '';
  }

  function openMobileDrawer() {
    els.menuSidebar.classList.add('open');
    els.drawerBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileDrawer() {
    els.menuSidebar.classList.remove('open');
    els.drawerBackdrop.classList.add('hidden');
    if (!document.querySelector('.modal:not(.hidden)')) {
      document.body.style.overflow = '';
    }
  }

  // ===== Compress Uploaded Photo via Canvas =====
  function handlePhotoUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 640;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        state.uploadedPhotoDataUrl = canvas.toDataURL('image/jpeg', 0.78);
        els.photoPreviewImg.src = state.uploadedPhotoDataUrl;
        els.photoPreviewWrap.classList.remove('hidden');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // ===== Event Bindings =====
  function bindEvents() {
    // Category tabs
    els.categoryTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.cat-tab');
      if (!tab) return;
      state.category = tab.dataset.cat;
      renderCategories();
      renderDishGrid();
    });

    // Quick combos
    document.querySelectorAll('[data-combo]').forEach(btn => {
      btn.addEventListener('click', () => applyQuickCombo(btn.dataset.combo));
    });

    // Weekly Mon-Fri Plan button & modal events
    els.btnWeeklyPlan.addEventListener('click', openWeeklyModal);

    els.btnRegenerateWeek.addEventListener('click', () => {
      generateWeeklyPlan(true);
      renderWeeklyModal();
      showToast('✨ 已重新生成一週餐單（已鎖定日子保留）！');
    });

    document.querySelectorAll('[data-wpref]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.wpref;
        state.weeklyPrefs[key] = !state.weeklyPrefs[key];
        generateWeeklyPlan(true);
        renderWeeklyModal();
      });
    });

    els.weeklyDaysList.addEventListener('click', (e) => {
      const lockBtn = e.target.closest('[data-w-lock]');
      if (lockBtn) {
        const dayKey = lockBtn.dataset.wLock;
        state.weeklyLocks[dayKey] = !state.weeklyLocks[dayKey];
        saveWeeklyPlan();
        renderWeeklyModal();
        return;
      }

      const rerollBtn = e.target.closest('[data-w-reroll]');
      if (rerollBtn) {
        rerollSingleDay(rerollBtn.dataset.wReroll);
        return;
      }

      const useBtn = e.target.closest('[data-w-use]');
      if (useBtn) {
        const dayKey = useBtn.dataset.wUse;
        const dishIds = (state.weeklyDays[dayKey] || []).filter(id => Boolean(getDishById(id)));
        state.selectedIds = [...dishIds];
        saveDraft();
        renderDishGrid();
        renderSidebar();
        closeModal('weeklyModal');
        const dayObj = WEEKDAYS.find(d => d.key === dayKey);
        showToast(`📥 已將${dayObj ? dayObj.zh : ''}餐單載入今日清單！`);
        return;
      }

      const swapBtn = e.target.closest('[data-w-swap]');
      if (swapBtn) {
        const [dayKey, idxStr] = swapBtn.dataset.wSwap.split(':');
        openWeeklySwapModal(dayKey, parseInt(idxStr, 10));
        return;
      }

      const delBtn = e.target.closest('[data-w-del]');
      if (delBtn) {
        const [dayKey, idxStr] = delBtn.dataset.wDel.split(':');
        const idx = parseInt(idxStr, 10);
        if (state.weeklyDays[dayKey]) {
          state.weeklyDays[dayKey].splice(idx, 1);
          saveWeeklyPlan();
          renderWeeklyModal();
        }
        return;
      }

      const addBtn = e.target.closest('[data-w-add]');
      if (addBtn) {
        openWeeklySwapModal(addBtn.dataset.wAdd, null);
      }
    });

    // Fast Swap / Add modal events
    els.swapFilterTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-swap-tab]');
      if (!tab || !state.swapContext) return;
      state.swapContext.filter = tab.dataset.swapTab;
      renderSwapModal();
    });

    els.swapSearchInput.addEventListener('input', (e) => {
      if (!state.swapContext) return;
      state.swapContext.search = e.target.value;
      renderSwapModal();
    });

    els.swapDishList.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-swap-pick]');
      if (!opt || !state.swapContext) return;
      const dishId = opt.dataset.swapPick;
      const { dayKey, dishIdx } = state.swapContext;
      if (!state.weeklyDays[dayKey]) state.weeklyDays[dayKey] = [];
      if (dishIdx === null) {
        if (!state.weeklyDays[dayKey].includes(dishId)) {
          state.weeklyDays[dayKey].push(dishId);
        }
      } else {
        state.weeklyDays[dayKey][dishIdx] = dishId;
      }
      saveWeeklyPlan();
      closeModal('weeklySwapModal');
      renderWeeklyModal();
      const d = getDishById(dishId);
      if (d) showToast(`✅ 已更新為「${d.zh}」`);
    });

    els.btnWeeklyCopy.addEventListener('click', () => {
      copyTextHelper(buildWeeklyBilingualMessage(), '📋 已複製星期一至五一週餐單！');
    });

    els.btnWeeklyWhatsApp.addEventListener('click', () => {
      const url = `https://wa.me/?text=${encodeURIComponent(buildWeeklyBilingualMessage())}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });

    els.btnWeeklyPrint.addEventListener('click', () => window.print());

    // Home daily menu filter
    els.btnToggleHomeFilter.addEventListener('click', () => {
      state.onlyHomeMenu = !state.onlyHomeMenu;
      els.btnToggleHomeFilter.classList.toggle('active', state.onlyHomeMenu);
      els.btnToggleHomeFilter.setAttribute('aria-pressed', String(state.onlyHomeMenu));
      renderDishGrid();
    });

    // Kid-friendly filter
    els.btnToggleKidFilter.addEventListener('click', () => {
      state.onlyKidFriendly = !state.onlyKidFriendly;
      els.btnToggleKidFilter.classList.toggle('active', state.onlyKidFriendly);
      els.btnToggleKidFilter.setAttribute('aria-pressed', String(state.onlyKidFriendly));
      renderDishGrid();
    });

    // Favorites filter
    els.btnToggleFavFilter.addEventListener('click', () => {
      state.onlyFavorites = !state.onlyFavorites;
      els.btnToggleFavFilter.classList.toggle('active', state.onlyFavorites);
      els.btnToggleFavFilter.setAttribute('aria-pressed', String(state.onlyFavorites));
      renderDishGrid();
    });

    // Search
    els.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderDishGrid();
    });

    // Reset filters
    els.btnResetFilters.addEventListener('click', () => {
      state.category = 'all';
      state.search = '';
      state.onlyHomeMenu = false;
      state.onlyKidFriendly = false;
      state.onlyFavorites = false;
      els.searchInput.value = '';
      els.btnToggleHomeFilter.classList.remove('active');
      els.btnToggleKidFilter.classList.remove('active');
      els.btnToggleFavFilter.classList.remove('active');
      renderCategories();
      renderDishGrid();
    });

    // Dish grid click / keyboard
    els.dishGrid.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-fav-id]');
      if (favBtn) {
        e.stopPropagation();
        toggleFavorite(favBtn.dataset.favId);
        return;
      }
      const infoBtn = e.target.closest('[data-info-id]');
      if (infoBtn) {
        e.stopPropagation();
        openDetailModal(infoBtn.dataset.infoId);
        return;
      }
      const card = e.target.closest('.dish-card');
      if (card) {
        toggleDish(card.dataset.dishId);
      }
    });

    els.dishGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.dish-card');
        if (card && e.target === card) {
          e.preventDefault();
          toggleDish(card.dataset.dishId);
        }
      }
    });

    // Sidebar remove dish
    els.selectedList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-id]');
      if (btn) toggleDish(btn.dataset.removeId);
    });

    // Date & People stepper
    els.dinnerDate.addEventListener('change', (e) => {
      state.dinnerDate = e.target.value || getTodayISO();
    });

    els.btnPeopleMinus.addEventListener('click', () => {
      if (state.people > 1) {
        state.people -= 1;
        saveDraft();
        renderSidebar();
      }
    });

    els.btnPeoplePlus.addEventListener('click', () => {
      if (state.people < 12) {
        state.people += 1;
        saveDraft();
        renderSidebar();
      }
    });

    // Cha Cha Pickup Time & Medicine events
    els.pickupOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pickup]');
      if (!btn) return;
      state.pickupMode = btn.dataset.pickup;
      saveDraft();
      renderSidebar();
    });

    els.customPickupInput.addEventListener('input', (e) => {
      state.pickupCustomTime = e.target.value;
      saveDraft();
      renderSidebar();
    });

    els.medicineOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-med]');
      if (!btn) return;
      const medId = btn.dataset.med;
      const idx = state.medicineTimes.indexOf(medId);
      if (idx >= 0) state.medicineTimes.splice(idx, 1);
      else state.medicineTimes.push(medId);
      saveDraft();
      renderSidebar();
    });

    els.medicineNoteInput.addEventListener('input', (e) => {
      state.medicineNote = e.target.value;
      saveDraft();
    });

    // Quick notes chips
    els.quickNotesGrid.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-note-id]');
      if (!chip) return;
      const id = chip.dataset.noteId;
      const idx = state.selectedNotes.indexOf(id);
      if (idx >= 0) state.selectedNotes.splice(idx, 1);
      else state.selectedNotes.push(id);
      saveDraft();
      renderSidebar();
    });

    els.customNoteInput.addEventListener('input', (e) => {
      state.customNote = e.target.value;
      saveDraft();
    });

    // Shopping list interactive toggle, store swap & extra items
    els.shoppingGroups.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-shop-toggle]');
      if (toggleBtn) {
        const key = toggleBtn.dataset.shopToggle;
        const plan = getShoppingPlan();
        const item = plan.all.find(i => i.key === key);
        if (!item) return;
        state.shoppingChecks[key] = !item.checked;
        saveDraft();
        renderSidebar();
        return;
      }

      const swapBtn = e.target.closest('[data-shop-swap]');
      if (swapBtn) {
        const key = swapBtn.dataset.shopSwap;
        const plan = getShoppingPlan();
        const item = plan.all.find(i => i.key === key);
        if (!item) return;
        const nextStore = item.store === 'market' ? 'supermarket' : 'market';
        state.storePrefs[key] = nextStore;
        saveJSON(STORAGE_KEYS.storePrefs, state.storePrefs);
        renderSidebar();
        showToast(nextStore === 'supermarket' ? `🛒 已移至「超級市場」：${item.zh}` : `🥬 已移至「街市」：${item.zh}`);
        return;
      }

      const delBtn = e.target.closest('[data-shop-del]');
      if (delBtn) {
        const key = delBtn.dataset.shopDel;
        state.extraShopItems = state.extraShopItems.filter(x => x.key !== key);
        delete state.shoppingChecks[key];
        saveDraft();
        renderSidebar();
        return;
      }

      const restockRemove = e.target.closest('[data-restock-remove]');
      if (restockRemove) {
        const rid = restockRemove.dataset.restockRemove;
        state.selectedRestockIds = state.selectedRestockIds.filter(id => id !== rid);
        saveDraft();
        renderSidebar();
      }
    });

    // Household Restock Modal events
    function openRestockModal() {
      renderRestockModal();
      openModal('restockModal');
    }

    els.btnRestock.addEventListener('click', openRestockModal);
    els.btnOpenRestockFromSidebar.addEventListener('click', () => {
      closeMobileDrawer();
      openRestockModal();
    });

    els.restockGroupsGrid.addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-restock-del]');
      if (delBtn) {
        const id = delBtn.dataset.restockDel;
        state.customRestockItems = state.customRestockItems.filter(i => i.id !== id);
        state.selectedRestockIds = state.selectedRestockIds.filter(x => x !== id);
        saveJSON(STORAGE_KEYS.customRestock, state.customRestockItems);
        saveDraft();
        renderRestockModal();
        renderSidebar();
        showToast('已刪除自訂日用品 · Custom item removed');
        return;
      }

      const toggleBtn = e.target.closest('[data-restock-toggle]');
      if (toggleBtn) {
        const id = toggleBtn.dataset.restockToggle;
        const idx = state.selectedRestockIds.indexOf(id);
        if (idx >= 0) state.selectedRestockIds.splice(idx, 1);
        else state.selectedRestockIds.push(id);
        saveDraft();
        renderRestockModal();
        renderSidebar();
      }
    });

    function addCustomRestockItem() {
      const raw = els.restockAddInput.value.trim();
      if (!raw) return;
      const groupId = els.restockAddGroup.value;
      const match = raw.match(/^([\u4e00-\u9fff（）()\s]+)\s+([A-Za-z].*)$/);
      const zh = match ? match[1].trim() : raw;
      const en = match ? match[2].trim() : raw;
      const newItem = { id: `rc-${Date.now()}`, groupId, zh, en };
      state.customRestockItems.push(newItem);
      state.selectedRestockIds.push(newItem.id);
      saveJSON(STORAGE_KEYS.customRestock, state.customRestockItems);
      saveDraft();
      els.restockAddInput.value = '';
      renderRestockModal();
      renderSidebar();
      showToast(`✅ 已新增「${zh}」並加入補貨清單！`);
    }

    els.btnAddCustomRestock.addEventListener('click', addCustomRestockItem);
    els.restockAddInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addCustomRestockItem();
      }
    });

    els.btnClearRestock.addEventListener('click', () => {
      state.selectedRestockIds = [];
      saveDraft();
      renderRestockModal();
      renderSidebar();
      showToast('已清空日常補貨項目 · Restock list cleared');
    });

    els.btnRestockCopy.addEventListener('click', () => {
      if (state.selectedRestockIds.length === 0) return;
      copyTextHelper(buildRestockOnlyMessage(), '📋 已複製日常補貨清單！Copied restock list');
    });

    els.btnRestockWhatsApp.addEventListener('click', () => {
      if (state.selectedRestockIds.length === 0) return;
      const url = `https://wa.me/?text=${encodeURIComponent(buildRestockOnlyMessage())}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });

    els.btnShopSelectMains.addEventListener('click', () => {
      const plan = getShoppingPlan();
      plan.all.forEach(item => {
        state.shoppingChecks[item.key] = !item.isPantry;
      });
      saveDraft();
      renderSidebar();
      showToast('已選取全部主菜材料（不含常備調味）');
    });

    els.btnShopSelectNone.addEventListener('click', () => {
      const plan = getShoppingPlan();
      plan.all.forEach(item => {
        state.shoppingChecks[item.key] = false;
      });
      saveDraft();
      renderSidebar();
      showToast('已取消全部買餸項目');
    });

    function addExtraShopItem() {
      const raw = els.extraShopInput.value.trim();
      if (!raw) return;
      const match = raw.match(/^([\u4e00-\u9fff（）()\s]+)\s+([A-Za-z].*)$/);
      const zh = match ? match[1].trim() : raw;
      const en = match ? match[2].trim() : raw;
      const { store } = classifyIngredient({ zh, en });
      const key = `extra-${Date.now()}`;
      state.extraShopItems.push({ key, zh, en, store });
      state.shoppingChecks[key] = true;
      els.extraShopInput.value = '';
      saveDraft();
      renderSidebar();
      showToast(`已加入「${zh}」到買餸清單`);
    }

    els.btnAddExtraShop.addEventListener('click', addExtraShopItem);
    els.extraShopInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addExtraShopItem();
      }
    });

    // Primary actions
    els.btnHelperView.addEventListener('click', openHelperModal);
    els.btnWhatsApp.addEventListener('click', shareViaWhatsApp);
    els.btnCopyText.addEventListener('click', copyMenuText);
    els.btnClearMenu.addEventListener('click', () => {
      state.selectedIds = [];
      state.shoppingChecks = {};
      state.extraShopItems = [];
      state.selectedRestockIds = [];
      state.pickupMode = 'none';
      state.medicineTimes = [];
      state.medicineNote = '';
      saveDraft();
      renderDishGrid();
      renderSidebar();
      showToast('已清空晚餐、日程及補貨清單 · Menu cleared');
    });

    // Helper modal buttons
    els.btnHelperWhatsApp.addEventListener('click', shareViaWhatsApp);
    els.btnHelperCopy.addEventListener('click', copyMenuText);
    els.btnHelperPrint.addEventListener('click', () => window.print());
    els.helperCardContent.addEventListener('change', (e) => {
      const row = e.target.closest('.check-row');
      if (row) row.classList.toggle('checked', e.target.checked);
    });

    // Detail modal photo override upload
    els.detailModalContent.addEventListener('change', (e) => {
      const input = e.target.closest('[data-override-photo]');
      if (!input || !input.files || !input.files[0]) return;
      const dishId = input.dataset.overridePhoto;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 640;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          state.photoOverrides[dishId] = canvas.toDataURL('image/jpeg', 0.8);
          saveJSON(STORAGE_KEYS.photoOverrides, state.photoOverrides);
          renderDishGrid();
          renderSidebar();
          openDetailModal(dishId);
          showToast('📷 已更新菜式相片！Dish photo updated');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(input.files[0]);
    });

    // Detail modal actions
    els.detailModalContent.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-detail-toggle]');
      if (toggleBtn) {
        toggleDish(toggleBtn.dataset.detailToggle);
        closeModal('detailModal');
        return;
      }
      const delBtn = e.target.closest('[data-delete-custom]');
      if (delBtn) {
        const id = delBtn.dataset.deleteCustom;
        state.customDishes = state.customDishes.filter(d => d.id !== id);
        state.selectedIds = state.selectedIds.filter(x => x !== id);
        saveJSON(STORAGE_KEYS.customDishes, state.customDishes);
        saveDraft();
        renderCategories();
        renderDishGrid();
        renderSidebar();
        closeModal('detailModal');
        showToast('已刪除自訂菜式 · Custom dish deleted');
      }
    });

    // Add custom dish modal
    els.btnAddDish.addEventListener('click', () => openModal('addDishModal'));
    els.inputPhoto.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handlePhotoUpload(e.target.files[0]);
      }
    });
    els.btnRemovePhoto.addEventListener('click', () => {
      state.uploadedPhotoDataUrl = '';
      els.inputPhoto.value = '';
      els.photoPreviewWrap.classList.add('hidden');
    });

    els.addDishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const zh = document.getElementById('inputZh').value.trim();
      const en = document.getElementById('inputEn').value.trim();
      const category = document.getElementById('inputCat').value;
      const prepTime = document.getElementById('inputPrep').value.trim() || '20 min';
      const rawIng = document.getElementById('inputIngredients').value.trim();
      const tip = document.getElementById('inputTip').value.trim();

      if (!zh || !en) return;

      const ingredients = rawIng
        ? rawIng.split(/[,，、]/).map(s => s.trim()).filter(Boolean).map(item => {
            // Try splitting "豬扒 Pork chop" into zh/en if space-separated
            const match = item.match(/^([\u4e00-\u9fff（）()\s]+)\s+([A-Za-z].*)$/);
            if (match) return { zh: match[1].trim(), en: match[2].trim() };
            return { zh: item, en: item };
          })
        : [];

      const newDish = {
        id: `custom-${Date.now()}`,
        category,
        zh,
        en,
        image: state.uploadedPhotoDataUrl || '',
        prepTime,
        methodZh: '自家',
        methodEn: 'Family',
        tipZh: tip,
        tipEn: '',
        ingredients
      };

      state.customDishes.unshift(newDish);
      saveJSON(STORAGE_KEYS.customDishes, state.customDishes);
      state.selectedIds.push(newDish.id);
      saveDraft();

      // Reset form
      els.addDishForm.reset();
      state.uploadedPhotoDataUrl = '';
      els.photoPreviewWrap.classList.add('hidden');

      renderCategories();
      renderDishGrid();
      renderSidebar();
      closeModal('addDishModal');
      showToast(`✅ 已新增「${zh}」並加入菜單！`);
    });

    // History modal
    els.btnHistory.addEventListener('click', openHistoryModal);
    els.historyList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-reuse-history]');
      if (!btn) return;
      const item = state.history.find(h => String(h.id) === btn.dataset.reuseHistory);
      if (!item) return;
      state.selectedIds = item.dishIds.filter(id => Boolean(getDishById(id)));
      state.people = item.people || 3;
      saveDraft();
      renderDishGrid();
      renderSidebar();
      closeModal('historyModal');
      showToast('已套用上次晚餐菜單！Menu restored');
    });

    // Mobile drawer controls
    els.mobileBarOpenBtn.addEventListener('click', openMobileDrawer);
    els.mobileBarAction.addEventListener('click', openMobileDrawer);
    els.btnCloseMobileDrawer.addEventListener('click', closeMobileDrawer);
    els.drawerBackdrop.addEventListener('click', closeMobileDrawer);

    // Theme & background modal
    els.btnTheme.addEventListener('click', () => {
      renderThemeModal();
      openModal('themeModal');
    });

    els.themePaletteGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-theme]');
      if (!btn) return;
      state.theme = btn.dataset.pickTheme;
      const defaultBgForTheme = {
        'dior-tarot': 'tarot-gold',
        'magic-circle': 'magic-rune',
        nebula: 'deep-cosmos',
        moonlight: 'moon-halo',
        starry: 'starry-sky',
        aurora: 'starry-sky',
        'obsidian-rose': 'tarot-gold'
      };
      if (defaultBgForTheme[state.theme]) {
        state.bgPattern = defaultBgForTheme[state.theme];
      } else if (ANIMATED_BGS.has(state.bgPattern)) {
        state.bgPattern = 'warm-glow';
      }
      applyAppearance();
      renderThemeModal();
      const info = THEMES.find(t => t.id === state.theme);
      if (info) showToast(`🎨 已切換至「${info.zh}」配色`);
    });

    els.bgPatternGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-bg]');
      if (!btn) return;
      state.bgPattern = btn.dataset.pickBg;
      applyAppearance();
      renderThemeModal();
      const info = BG_PATTERNS.find(b => b.id === state.bgPattern);
      if (info) showToast(`🖼️ 已切換背景：${info.zh}`);
    });

    if (els.cursorEffectGrid) {
      els.cursorEffectGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-pick-cursor]');
        if (!btn) return;
        state.cursorEffect = btn.dataset.pickCursor;
        fx.cursorTrail = [];
        fx.sparkles = [];
        fx.wandRings = [];
        if (state.cursorEffect === 'wand' && fx.lastPointer) {
          fx.wandTarget = { ...fx.lastPointer };
          fx.wandPos = { ...fx.lastPointer };
        } else if (state.cursorEffect !== 'wand') {
          fx.wandPos = null;
          fx.wandTarget = null;
        }
        applyAppearance();
        renderThemeModal();
        const info = CURSOR_EFFECTS.find(c => c.id === state.cursorEffect);
        if (info) showToast(`${info.icon} 已切換滑鼠特效：${info.zh}`);
      });
    }

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach(el => {
      el.addEventListener('click', () => closeModal(el.dataset.closeModal));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!els.weeklySwapModal.classList.contains('hidden')) {
          closeModal('weeklySwapModal');
          return;
        }
        ['helperModal', 'detailModal', 'addDishModal', 'historyModal', 'themeModal', 'restockModal', 'weeklyModal'].forEach(closeModal);
        closeMobileDrawer();
      }
    });
  }

  // Init
  resizeFxCanvases();
  bindStarCursorEvents();
  applyAppearance();
  renderCategories();
  renderDishGrid();
  renderSidebar();
  bindEvents();
})();
