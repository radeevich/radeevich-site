// Парфюмерия Client-Side Mock API
// High-performance client-side simulation for Telegram Mini App & Webfront
// Handles /api/catalog, /api/quote, /api/orders, /api/manager/*, /api/events
(function() {
  'use strict';

  const STORAGE_KEY = 'rp_mock_db_v3';
  const SEED_PRODUCTS = [
  {
    "id": "ganymede",
    "brand": "Marc-Antoine Barrois",
    "name": "Ganymede",
    "aliases": "ганимед марк антуан барруа баруа",
    "family": "woody",
    "notes": [
      "минеральные ноты",
      "шафран",
      "замша"
    ],
    "description": "Прохладный, почти минеральный аромат с мягкой замшей и пряным акцентом шафрана.",
    "kind": "decant",
    "stock": 75,
    "offers": [
      [
        1,
        30000
      ],
      [
        5,
        130000
      ],
      [
        10,
        239000
      ]
    ],
    "image": "ganymede.webp",
    "tone": "sand",
    "tag": "В подборке",
    "source": ""
  },
  {
    "id": "fleur-narcotique",
    "brand": "Ex Nihilo",
    "name": "Fleur Narcotique",
    "aliases": "флер наркотик экс нихило пион личи",
    "family": "floral",
    "notes": [
      "личи",
      "пион",
      "персик"
    ],
    "description": "Сочный личи и персик переходят в прозрачный цветочный аккорд с пионом.",
    "kind": "decant",
    "stock": 60,
    "offers": [
      [
        1,
        26000
      ],
      [
        5,
        107000
      ],
      [
        10,
        194000
      ]
    ],
    "image": "fleur.webp",
    "tone": "rose",
    "tag": "Цветочный",
    "source": ""
  },
  {
    "id": "lost-cherry",
    "brand": "Tom Ford",
    "name": "Lost Cherry",
    "aliases": "лост черри том форд вишневый",
    "family": "gourmand",
    "notes": [
      "вишня",
      "горький миндаль",
      "ваниль"
    ],
    "description": "Спелая вишня с миндальной горчинкой и тёплым ванильным послевкусием.",
    "kind": "decant",
    "stock": 52,
    "offers": [
      [
        1,
        42000
      ],
      [
        5,
        187000
      ],
      [
        10,
        354000
      ]
    ],
    "image": "cherry.webp",
    "tone": "clay",
    "tag": "Гурманский",
    "source": ""
  },
  {
    "id": "fico-di-amalfi",
    "brand": "Acqua di Parma",
    "name": "Fico di Amalfi",
    "aliases": "аква ди парма фико ди амальфи инжир цитрус",
    "family": "fresh",
    "notes": [
      "инжир",
      "грейпфрут",
      "цитрон"
    ],
    "description": "Светлый инжир и искрящийся цитрус — как утро на Средиземном море.",
    "kind": "decant",
    "stock": 52,
    "offers": [
      [
        1,
        18000
      ],
      [
        5,
        70000
      ],
      [
        10,
        119000
      ]
    ],
    "image": "fico.webp",
    "tone": "sage",
    "tag": "Свежий",
    "source": ""
  },
  {
    "id": "tilia",
    "brand": "Marc-Antoine Barrois",
    "name": "Tilia",
    "aliases": "тилия тилиа марк антуан барруа липовый",
    "family": "floral",
    "notes": [
      "липовый цвет",
      "гелиотроп",
      "жасмин"
    ],
    "description": "Солнечный липовый цвет, воздушная пудровость и тёплый жасмин.",
    "kind": "decant",
    "stock": 44,
    "offers": [
      [
        1,
        31000
      ],
      [
        5,
        134000
      ],
      [
        10,
        248000
      ]
    ],
    "image": "tilia.webp",
    "tone": "honey",
    "tag": "",
    "source": ""
  },
  {
    "id": "guidance",
    "brand": "Amouage",
    "name": "Guidance",
    "aliases": "амуаж гайденс гуиданс",
    "family": "floral",
    "notes": [
      "груша",
      "роза",
      "сандал"
    ],
    "description": "Сладковатая груша, роза и сливочная древесность. Для тех, кто любит многослойные композиции.",
    "kind": "decant",
    "stock": 39,
    "offers": [
      [
        1,
        36000
      ],
      [
        5,
        158000
      ],
      [
        10,
        295000
      ]
    ],
    "image": "guidance.webp",
    "tone": "rose",
    "tag": "",
    "source": ""
  },
  {
    "id": "molecule-8",
    "brand": "Zarkoperfume",
    "name": "Molecule № 8",
    "aliases": "молекула 8 заркопарфюм molecule no 8",
    "family": "woody",
    "notes": [
      "мандарин",
      "пачули",
      "уд"
    ],
    "description": "Яркое открытие мандарина, глубокие пачули и тёплый древесный шлейф.",
    "kind": "decant",
    "stock": 47,
    "offers": [
      [
        1,
        19000
      ],
      [
        5,
        72000
      ],
      [
        10,
        123000
      ]
    ],
    "image": "molecule.webp",
    "tone": "sand",
    "tag": "",
    "source": ""
  },
  {
    "id": "bal-afrique-lot",
    "brand": "Byredo",
    "name": "Bal d’Afrique",
    "aliases": "байредо биредо бал дафрик bal d afrique",
    "family": "woody",
    "notes": [
      "бергамот",
      "ветивер",
      "кедр"
    ],
    "description": "Мягкий древесно-цитрусовый аромат. Учебный лот: один остаток в родном флаконе.",
    "kind": "bottle",
    "stock": 1,
    "offers": [
      [
        30,
        555000
      ]
    ],
    "image": "afrique.webp",
    "tone": "clay",
    "tag": "Остаток во флаконе",
    "source": ""
  },
  {
    "id": "ambre-sensuel",
    "brand": "100 Bon",
    "name": "Ambre Sensuel",
    "aliases": "амбре сенсуэль амбровый",
    "family": "gourmand",
    "notes": [
      "амбровый аккорд",
      "ваниль"
    ],
    "description": "Тёплое амбровое направление для любителей мягкого сладковатого звучания.",
    "kind": "decant",
    "stock": 48,
    "offers": [
      [
        1,
        16000
      ],
      [
        5,
        56000
      ],
      [
        10,
        91000
      ]
    ],
    "image": "ambre.webp",
    "tone": "honey",
    "tag": "",
    "source": ""
  },
  {
    "id": "naturally-fierce",
    "brand": "Abercrombie & Fitch",
    "name": "Naturally Fierce",
    "aliases": "аберкромби фич натурали фирс агава",
    "family": "gourmand",
    "notes": [
      "кокос",
      "агава",
      "сандал"
    ],
    "description": "Воздушный кокос рядом с агавой и сливочным сандалом.",
    "kind": "decant",
    "stock": 43,
    "offers": [
      [
        1,
        12000
      ],
      [
        5,
        37000
      ],
      [
        10,
        54000
      ]
    ],
    "image": "fierce.webp",
    "tone": "rose",
    "tag": "",
    "source": ""
  },
  {
    "id": "wandervogel",
    "brand": "27 87",
    "name": "Wandervogel",
    "aliases": "вандерфогель 2787 мятный морской",
    "family": "fresh",
    "notes": [
      "мята",
      "шисо",
      "морской аккорд"
    ],
    "description": "Холодная мята и зелёное шисо напоминают о ветре с воды. Цена требует подтверждения поставки.",
    "kind": "preorder",
    "stock": 0,
    "offers": [
      [
        2,
        119000
      ],
      [
        5,
        230000
      ],
      [
        10,
        364000
      ],
      [
        30,
        802000
      ]
    ],
    "image": "wander.webp",
    "tone": "sage",
    "tag": "Под заказ",
    "source": ""
  },
  {
    "id": "blue-talisman",
    "brand": "Ex Nihilo",
    "name": "Blue Talisman",
    "aliases": "блю талисман экс нихило",
    "family": "fresh",
    "notes": [
      "груша",
      "бергамот",
      "мускус"
    ],
    "description": "Сияющая груша, прохладный бергамот и чистый мускус. Для этой позиции в витрине указан объём под заказ.",
    "kind": "preorder",
    "stock": 0,
    "offers": [
      [
        30,
        1026000
      ]
    ],
    "image": "blue.webp",
    "tone": "sky",
    "tag": "Под заказ",
    "source": ""
  }
];

  function defaultState() {
    const stockMap = {};
    SEED_PRODUCTS.forEach(p => {
      stockMap[p.id] = p.stock;
    });

    const now = Math.floor(Date.now() / 1000);
    const seedOrders = [
      {
        code: 'RP-B101',
        status: 'new',
        created: now - 300,
        updated: now - 300,
        subtotal: 555000,
        discount: 0,
        total: 555000,
        channel: 'telegram',
        source: 'telegram_post',
        contact: '@olga_m',
        tg_id: 8492011,
        notification: 'pending',
        lines: [
          { id: 'bal-afrique-lot', brand: 'Byredo', name: 'Bal d’Afrique', ml: 30, qty: 1, unit: 555000, sum: 555000, kind: 'bottle' }
        ]
      },
      {
        code: 'RP-B102',
        status: 'new',
        created: now - 180,
        updated: now - 180,
        subtotal: 555000,
        discount: 0,
        total: 555000,
        channel: 'telegram',
        source: 'direct',
        contact: '@anna_k',
        tg_id: 9283712,
        notification: 'pending',
        lines: [
          { id: 'bal-afrique-lot', brand: 'Byredo', name: 'Bal d’Afrique', ml: 30, qty: 1, unit: 555000, sum: 555000, kind: 'bottle' }
        ]
      },
      {
        code: 'RP-A401',
        status: 'new',
        created: now - 90,
        updated: now - 90,
        subtotal: 367000,
        discount: 18350,
        total: 348650,
        channel: 'telegram',
        source: 'telegram_post',
        contact: '@elena_parfum',
        tg_id: 7192841,
        notification: 'pending',
        lines: [
          { id: 'ganymede', brand: 'Marc-Antoine Barrois', name: 'Ganymede', ml: 5, qty: 1, unit: 130000, sum: 130000, kind: 'decant' },
          { id: 'fico-di-amalfi', brand: 'Acqua di Parma', name: 'Fico di Amalfi', ml: 5, qty: 1, unit: 70000, sum: 70000, kind: 'decant' },
          { id: 'tilia', brand: 'Marc-Antoine Barrois', name: 'Tilia', ml: 5, qty: 1, unit: 134000, sum: 134000, kind: 'decant' },
          { id: 'naturally-fierce', brand: 'Abercrombie & Fitch', name: 'Naturally Fierce', ml: 1, qty: 1, unit: 12000, sum: 12000, kind: 'decant' }
        ]
      },
      {
        code: 'RP-8F92',
        status: 'confirmed',
        created: now - 7200,
        updated: now - 5400,
        subtotal: 42000,
        discount: 0,
        total: 42000,
        channel: 'telegram',
        source: 'direct',
        contact: '@sergey_k',
        tg_id: 3948291,
        notification: 'sent',
        lines: [
          { id: 'lost-cherry', brand: 'Tom Ford', name: 'Lost Cherry', ml: 1, qty: 1, unit: 42000, sum: 42000, kind: 'decant' }
        ]
      }
    ];

    const seedEvents = {
      catalog_view: 184,
      box_open: 52,
      checkout_open: 28,
      add_to_cart: 76,
      filter_used: 64,
      search_used: 39,
      site_view: 95
    };

    return { stock: stockMap, orders: seedOrders, events: seedEvents, quotes: {}, requests: {} };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = defaultState();
        saveState(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.orders) || !parsed.stock || typeof parsed.stock !== 'object' || Array.isArray(parsed.stock)) {
        const fresh = defaultState();
        saveState(fresh);
        return fresh;
      }
      if (!parsed.events || typeof parsed.events !== 'object' || Array.isArray(parsed.events)) parsed.events = {};
      if (!parsed.quotes || typeof parsed.quotes !== 'object' || Array.isArray(parsed.quotes)) parsed.quotes = {};
      if (!parsed.requests || typeof parsed.requests !== 'object' || Array.isArray(parsed.requests)) parsed.requests = {};
      return parsed;
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function getCatalog(st) {
    const promo = { percent: 5, min_distinct: 3 };
    const products = SEED_PRODUCTS.map(p => {
      const free = st.stock[p.id] !== undefined ? st.stock[p.id] : p.stock;
      const offers = p.offers.map(([ml, cents]) => {
        let avail = false;
        if (p.kind === 'preorder') avail = true;
        else if (p.kind === 'bottle') avail = free >= 1;
        else avail = free >= ml;
        return { ml: ml, price: cents, available: avail };
      });
      return {
        id: p.id,
        brand: p.brand,
        name: p.name,
        aliases: p.aliases,
        family: p.family,
        notes: p.notes,
        description: p.description,
        kind: p.kind,
        image: p.image,
        tone: p.tone,
        tag: p.tag || '',
        offers: offers
      };
    });
    return { products, promotion: promo };
  }

  function apiError(message, status = 400, code = 'invalid_request', details = {}) {
    const error = new Error(message);
    error.status = status;
    error.code = code;
    Object.assign(error, details);
    return error;
  }

  function jsonResponse(status, payload) {
    return new Response(JSON.stringify(payload), {
      status,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  function readJsonBody(options) {
    try {
      const value = JSON.parse(options.body || '{}');
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
      return value;
    } catch (e) {
      return null;
    }
  }

  function normalizeLines(rawLines) {
    if (!Array.isArray(rawLines) || rawLines.length === 0) {
      throw apiError('Корзина пуста.', 400, 'invalid_cart');
    }
    if (rawLines.length > 25) {
      throw apiError('В одной заявке не больше 25 позиций.', 400, 'invalid_cart');
    }
    const seen = new Set();
    return rawLines.map((row, index) => {
      if (!row || typeof row !== 'object' || Array.isArray(row)) {
        throw apiError(`Некорректная позиция ${index + 1}.`, 400, 'invalid_cart');
      }
      const { id, ml, qty } = row;
      if (typeof id !== 'string' || !/^[a-z0-9-]{1,60}$/.test(id)) {
        throw apiError(`Некорректный идентификатор позиции ${index + 1}.`, 400, 'invalid_cart');
      }
      if (!Number.isInteger(ml) || ml <= 0 || !Number.isInteger(qty) || qty < 1 || qty > 10) {
        throw apiError('Объём и количество должны быть целыми положительными числами; количество — не больше 10.', 400, 'invalid_quantity');
      }
      const lineKey = id + '\u0000' + ml;
      if (seen.has(lineKey)) {
        throw apiError('Одна позиция не должна повторяться в корзине.', 400, 'duplicate_line');
      }
      seen.add(lineKey);
      return { id, ml, qty };
    });
  }

  function computeQuote(st, rawLines) {
    const input = normalizeLines(rawLines);
    const lines = [];
    const requirements = new Map();
    const prodMap = new Map(SEED_PRODUCTS.map(p => [p.id, p]));

    for (const r of input) {
      const p = prodMap.get(r.id);
      if (!p) throw apiError('Позиция ' + r.id + ' не найдена.', 400, 'product_not_found');
      const pair = p.offers.find(o => o[0] === r.ml);
      if (!pair) throw apiError('Некорректный объём ' + r.ml + ' мл для ' + p.name, 400, 'invalid_volume');
      if (p.kind === 'bottle' && r.qty !== 1) {
        throw apiError('Родной флакон можно добавить только в количестве 1.', 400, 'invalid_quantity');
      }
      const unit = pair[1];
      const sum = unit * r.qty;
      lines.push({
        id: p.id,
        brand: p.brand,
        name: p.name,
        ml: r.ml,
        qty: r.qty,
        unit,
        sum,
        kind: p.kind
      });
      if (p.kind !== 'preorder') {
        const needed = p.kind === 'bottle' ? r.qty : r.ml * r.qty;
        requirements.set(p.id, (requirements.get(p.id) || 0) + needed);
      }
    }

    const missing = [];
    for (const [id, needed] of requirements) {
      const p = prodMap.get(id);
      const free = Number(st.stock[id] !== undefined ? st.stock[id] : p.stock);
      if (!Number.isFinite(free) || free < needed) {
        missing.push(`${p.brand} ${p.name} (нужно ${needed}, свободно ${Number.isFinite(free) ? free : 0})`);
      }
    }
    if (missing.length) {
      throw apiError('Недостаточно остатков: ' + missing.join(', ') + '.', 409, 'stock_changed', { missing });
    }

    const decants = lines.filter(l => l.kind === 'decant');
    const distinct = new Set(decants.map(l => l.id)).size;
    const eligible = decants.reduce((acc, l) => acc + l.sum, 0);
    const subtotal = lines.reduce((acc, l) => acc + l.sum, 0);
    const discount = distinct >= 3 ? Math.floor((eligible * 5 + 50) / 100) : 0;
    const total = subtotal - discount;
    const quote_id = 'qid_' + Math.random().toString(36).slice(2) + Date.now().toString(36);

    return { lines, subtotal, discount, total, distinct, promo_percent: 5, promo_min: 3, quote_id };
  }

  function saveQuote(st, quote, input) {
    if (!st.quotes || typeof st.quotes !== 'object' || Array.isArray(st.quotes)) st.quotes = {};
    st.quotes[quote.quote_id] = {
      quote,
      input: input.map(({ id, ml, qty }) => ({ id, ml, qty })),
      created: Math.floor(Date.now() / 1000)
    };
    const ids = Object.keys(st.quotes);
    if (ids.length > 40) {
      ids.sort((a, b) => (st.quotes[b].created || 0) - (st.quotes[a].created || 0));
      ids.slice(40).forEach(id => delete st.quotes[id]);
    }
    saveState(st);
  }

  function quoteErrorResponse(error) {
    const payload = { error: error.code || 'quote_failed', message: error.message };
    if (error.missing) payload.missing = error.missing;
    return jsonResponse(error.status || 400, payload);
  }

  function changeOrderStock(st, lines, mode) {
    const products = new Map(SEED_PRODUCTS.map(p => [p.id, p]));
    const changes = new Map();
    for (const line of lines) {
      const product = products.get(line.id);
      if (!product || product.kind === 'preorder') continue;
      if (!Number.isInteger(line.qty) || line.qty < 1 || (line.kind === 'decant' && (!Number.isInteger(line.ml) || line.ml <= 0))) {
        throw apiError('В заявке найдена некорректная позиция', 409, 'stock_changed');
      }
      const needed = product.kind === 'bottle' ? line.qty : line.ml * line.qty;
      changes.set(product.id, (changes.get(product.id) || 0) + needed);
    }
    if (mode === 'reserve') {
      const missing = [];
      for (const [id, needed] of changes) {
        const product = products.get(id);
        const free = Number(st.stock[id] !== undefined ? st.stock[id] : product.stock);
        if (!Number.isFinite(free) || free < needed) missing.push(product.brand + ' ' + product.name);
      }
      if (missing.length) throw apiError('Изменилось наличие: ' + missing.join(', ') + '.', 409, 'stock_changed', { missing });
    }
    for (const [id, needed] of changes) {
      const current = Number(st.stock[id] !== undefined ? st.stock[id] : products.get(id).stock);
      st.stock[id] = mode === 'reserve' ? current - needed : current + needed;
    }
  }

  function handleMockApi(path, options = {}) {
    const st = loadState();
    const method = (options.method || 'GET').toUpperCase();
    const cleanPath = path.split('?')[0];
    const query = new URLSearchParams(path.includes('?') ? path.split('?')[1] : '');

    // 1. GET /api/catalog
    if (cleanPath === '/api/catalog' && method === 'GET') {
      return new Response(JSON.stringify(getCatalog(st)), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 2. POST /api/quote
    if (cleanPath === '/api/quote' && method === 'POST') {
      const data = readJsonBody(options);
      if (!data) return jsonResponse(400, { error: 'invalid_json', message: 'Некорректный JSON-запрос' });
      try {
        const input = normalizeLines(data.lines);
        const quote = computeQuote(st, input);
        saveQuote(st, quote, input);
        return jsonResponse(200, quote);
      } catch (err) {
        return quoteErrorResponse(err);
      }
    }

    // 3. GET /api/orders (Client order history)
    if (cleanPath === '/api/orders' && method === 'GET') {
      return jsonResponse(200, { orders: st.orders });
    }

    // 4. POST /api/orders (Client order intake)
    if (cleanPath === '/api/orders' && method === 'POST') {
      const data = readJsonBody(options);
      if (!data) return jsonResponse(400, { error: 'invalid_json', message: 'Некорректный JSON-запрос' });

      const requestId = data.request_id;
      const quoteId = data.quote_id;
      if (typeof requestId !== 'string' || !/^[a-f0-9]{48}$/i.test(requestId)) {
        return jsonResponse(400, { error: 'invalid_request_id', message: 'Нужен корректный request_id' });
      }
      if (typeof quoteId !== 'string' || !/^qid_[a-z0-9]+$/i.test(quoteId)) {
        return jsonResponse(400, { error: 'invalid_quote_id', message: 'Нужен корректный quote_id' });
      }

      let input;
      try {
        input = normalizeLines(data.lines);
      } catch (err) {
        return quoteErrorResponse(err);
      }
      const source = data.source || 'direct';
      if (typeof source !== 'string' || !/^[a-zA-Z0-9_-]{1,32}$/.test(source)) {
        return jsonResponse(400, { error: 'invalid_source', message: 'Некорректный источник заявки' });
      }
      if (data.contact !== undefined && (typeof data.contact !== 'string' || data.contact.length > 80)) {
        return jsonResponse(400, { error: 'invalid_contact', message: 'Некорректный контакт' });
      }
      if (data.consent !== undefined && typeof data.consent !== 'boolean') {
        return jsonResponse(400, { error: 'invalid_consent', message: 'Некорректное согласие' });
      }

      const fingerprint = JSON.stringify({
        quote_id: quoteId,
        lines: input,
        source,
        contact: data.contact ?? null,
        consent: data.consent ?? null
      });
      const previous = st.requests[requestId];
      if (previous) {
        if (previous.fingerprint !== fingerprint) {
          return jsonResponse(409, { error: 'request_conflict', message: 'Этот request_id уже использован для другой заявки' });
        }
        const existingOrder = st.orders.find(order => order.code === previous.code);
        if (!existingOrder) {
          return jsonResponse(409, { error: 'request_conflict', message: 'Исходная заявка не найдена' });
        }
        return jsonResponse(200, { order: existingOrder, duplicate: true });
      }

      const savedQuote = st.quotes[quoteId];
      if (!savedQuote?.quote || !Array.isArray(savedQuote.input)) {
        return jsonResponse(409, { error: 'quote_expired', message: 'Расчёт устарел. Откройте заявку и проверьте состав заново.' });
      }

      let currentQuote;
      try {
        currentQuote = computeQuote(st, input);
      } catch (err) {
        return quoteErrorResponse(err);
      }
      const sameInput = JSON.stringify(input) === JSON.stringify(savedQuote.input);
      const sameQuote = JSON.stringify(currentQuote.lines) === JSON.stringify(savedQuote.quote.lines)
        && currentQuote.subtotal === savedQuote.quote.subtotal
        && currentQuote.discount === savedQuote.quote.discount
        && currentQuote.total === savedQuote.quote.total;
      if (!sameInput || !sameQuote) {
        saveQuote(st, currentQuote, input);
        return jsonResponse(409, {
          error: 'quote_changed',
          message: 'Состав или цена изменились. Проверьте обновлённый расчёт.',
          quote: currentQuote
        });
      }

      let code;
      do {
        code = 'RP-' + Math.random().toString(16).slice(2, 6).toUpperCase();
      } while (st.orders.some(order => order.code === code));
      const now = Math.floor(Date.now() / 1000);
      const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
      const contact = data.contact || (tgUser ? ('@' + (tgUser.username || tgUser.first_name)) : '@гость_демо');
      const isDemo = document.body?.dataset?.mode === 'demo';
      const order = {
        code,
        status: 'new',
        created: now,
        updated: now,
        subtotal: currentQuote.subtotal,
        discount: currentQuote.discount,
        total: currentQuote.total,
        channel: tgUser ? 'telegram' : (isDemo ? 'demo' : 'web'),
        source,
        lines: currentQuote.lines,
        contact,
        tg_id: tgUser?.id || null,
        notification: 'not_sent',
        quote_id: quoteId,
        request_id: requestId,
        stock_adjusted: false
      };

      st.orders.unshift(order);
      st.requests[requestId] = { code, fingerprint };
      st.events.requests = (st.events.requests || 0) + 1;
      saveState(st);
      return jsonResponse(201, { order, duplicate: false });
    }

    // 5. GET /api/manager/orders
    if (cleanPath === '/api/manager/orders' && method === 'GET') {
      const statusFilter = query.get('status') || '';
      const filtered = statusFilter ? st.orders.filter(o => o.status === statusFilter) : st.orders;
      const counts = { new: 0, confirmed: 0, completed: 0, cancelled: 0 };
      st.orders.forEach(o => {
        if (counts[o.status] !== undefined) counts[o.status]++;
      });
      return new Response(JSON.stringify({ orders: filtered, counts }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 6. PATCH /api/manager/orders/:code
    if (cleanPath.startsWith('/api/manager/orders/') && method === 'PATCH') {
      const code = decodeURIComponent(cleanPath.replace('/api/manager/orders/', ''));
      const data = readJsonBody(options);
      if (!data) return jsonResponse(400, { error: 'invalid_json', message: 'Некорректный JSON-запрос' });
      const targetStatus = data.status;
      const order = st.orders.find(o => o.code === code);
      if (!order) return jsonResponse(404, { error: 'not_found', message: 'Заявка не найдена' });
      if (!['new', 'confirmed', 'completed', 'cancelled'].includes(targetStatus)) {
        return jsonResponse(400, { error: 'invalid_status', message: 'Неизвестный статус заявки' });
      }
      if (targetStatus === order.status) return jsonResponse(200, { order });

      const allowedTransitions = {
        new: ['confirmed', 'cancelled'],
        confirmed: ['completed', 'cancelled']
      };
      if (!allowedTransitions[order.status]?.includes(targetStatus)) {
        return jsonResponse(409, { error: 'invalid_transition', message: 'Недопустимый переход статуса заявки' });
      }

      const previousStatus = order.status;
      try {
        if (targetStatus === 'confirmed' && previousStatus === 'new') {
          changeOrderStock(st, order.lines, 'reserve');
          order.stock_adjusted = true;
        } else if (targetStatus === 'cancelled' && previousStatus === 'confirmed') {
          // Legacy confirmed orders did not carry the flag; treat them as reserved.
          if (order.stock_adjusted !== false) changeOrderStock(st, order.lines, 'release');
          order.stock_adjusted = false;
        }
      } catch (err) {
        return quoteErrorResponse(err);
      }

      order.status = targetStatus;
      order.updated = Math.floor(Date.now() / 1000);
      saveState(st);
      return jsonResponse(200, { order });
    }

    // 7. GET /api/manager/stock
    if (cleanPath === '/api/manager/stock' && method === 'GET') {
      const stockList = SEED_PRODUCTS.map(p => ({
        id: p.id,
        brand: p.brand,
        name: p.name,
        kind: p.kind,
        free: st.stock[p.id] !== undefined ? st.stock[p.id] : p.stock
      }));
      return new Response(JSON.stringify({ stock: stockList }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 8. PATCH /api/manager/stock/:sku
    if (cleanPath.startsWith('/api/manager/stock/') && method === 'PATCH') {
      const sku = decodeURIComponent(cleanPath.replace('/api/manager/stock/', ''));
      const product = SEED_PRODUCTS.find(p => p.id === sku);
      if (!product) return jsonResponse(404, { error: 'not_found', message: 'Товар не найден' });
      const data = readJsonBody(options);
      if (!data) return jsonResponse(400, { error: 'invalid_json', message: 'Некорректный JSON-запрос' });
      const free = Number(data.free);
      const max = product.kind === 'bottle' ? 1 : 10000;
      if (!Number.isInteger(free) || free < 0 || free > max) {
        return jsonResponse(400, { error: 'bad_stock', message: `Остаток должен быть целым числом от 0 до ${max}` });
      }
      st.stock[sku] = free;
      saveState(st);
      return jsonResponse(200, { ok: true, free });
    }

    // 9. GET /api/manager/metrics
    if (cleanPath === '/api/manager/metrics' && method === 'GET') {
      const requests = st.orders.length;
      const completed = st.orders.filter(o => o.status === 'completed').length;
      const value = st.orders.filter(o => o.status === 'completed').reduce((acc, o) => acc + o.total, 0);

      const sourceMap = {};
      st.orders.forEach(o => {
        const src = o.source || 'direct';
        sourceMap[src] = (sourceMap[src] || 0) + 1;
      });
      const sources = Object.entries(sourceMap).map(([source, n]) => ({ source, n }));

      return new Response(JSON.stringify({
        days: 14,
        events: st.events,
        requests,
        completed,
        value,
        sources
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 10. POST /api/events
    if (cleanPath === '/api/events' && method === 'POST') {
      const data = readJsonBody(options);
      if (!data) return jsonResponse(400, { error: 'invalid_json', message: 'Некорректный JSON-запрос' });
      const allowedEvents = new Set(['catalog_view', 'box_open', 'checkout_open', 'add_to_cart', 'filter_used', 'search_used', 'site_view']);
      if (typeof data.event === 'string' && allowedEvents.has(data.event)) {
        st.events[data.event] = (st.events[data.event] || 0) + 1;
        saveState(st);
      }
      return new Response(null, { status: 204, statusText: 'No Content' });
    }

    // Fallback 404
    return new Response(JSON.stringify({ error: 'not_found', message: 'Endpoint not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  // Intercept window.fetch globally
  const origFetch = window.fetch;
  window.fetch = function(resource, init) {
    const url = typeof resource === 'string' ? resource : (resource?.url || '');
    if (url.startsWith('/api/') || url.includes('/api/')) {
      return Promise.resolve(handleMockApi(url, init));
    }
    return origFetch.apply(this, arguments);
  };

})();
