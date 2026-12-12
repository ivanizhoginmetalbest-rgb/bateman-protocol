(function () {
  'use strict';

  /* =========================================================
     Данные тренировок
     A/B: [название, [Блок 1, Блок 2, Блок 3], отдых, техника]
     C:   [название, подходы, отдых, как усложнять]
     ========================================================= */

  var workouts = {
    A: [
      ['Жим гантелей на наклонной 30°', ['3×8–12', '4×8–12', '4×6–10'], '2 мин', 'Лопатки сведены, локти ~45°, без отбива.'],
      ['Жим гантелей сидя', ['3×8–12', '3×8–12', '3×6–10'], '2 мин', 'Не прогибайте поясницу, рёбра вниз.'],
      ['Махи гантелями в стороны', ['3×12–15', '4×12–15', '4×12–20'], '60 с', 'Средняя дельта — главный акцент V-силуэта.'],
      ['Сведения в кроссовере / пек-дек', ['3×12–15', '3×12–15', '3×12–15'], '60 с', 'Пауза 1 с в точке максимального сокращения.'],
      ['Приседания или жим ногами', ['3×8–12', '4×8–12', '4×5–8'], '2–3 мин', 'Глубина до параллели, колени по направлению стоп.'],
      ['Разгибания ног', ['3×12–15', '3×12–15', '3×12–15'], '60 с', 'Контроль вниз 3 секунды.'],
      ['Трицепс на блоке (канат)', ['3×10–15', '3×10–15', '3×10–15'], '60 с', 'Локти прижаты, разведение каната в конце.'],
      ['Подъём ног в висе', ['3×10–15', '3×12–15', '3×12–20'], '60 с', 'Без раскачки, опускание медленное.']
    ],
    B: [
      ['Подтягивания с весом / верхняя тяга', ['3×8–10', '4×8–10', '4×5–8'], '2 мин', 'Тяните локтями вниз, грудь к перекладине.'],
      ['Тяга гантели в наклоне / T-гриф', ['3×8–12', '4×8–12', '4×6–10'], '2 мин', 'Корпус неподвижен, без рывков.'],
      ['Пулловер на блоке прямыми руками', ['3×12–15', '3×12–15', '3×12–15'], '60 с', 'Растяжение широчайших вверху.'],
      ['Face pull', ['3×15–20', '3×15–20', '3×15–20'], '60 с', 'Задние дельты и здоровье плеч.'],
      ['Румынская тяга', ['3×8–10', '4×8–10', '4×5–8'], '2–3 мин', 'Таз назад, спина нейтральная.'],
      ['Сгибания ног лёжа', ['3×10–15', '3×10–15', '3×10–15'], '60 с', 'Медленный эксцентрик.'],
      ['Бицепс на наклонной скамье', ['3×10–12', '3×10–12', '3×10–12'], '60 с', 'Полная амплитуда, без читинга.'],
      ['Скручивания на блоке', ['3×12–15', '3×12–15', '3×12–15'], '60 с', 'Скругляйте спину, не тяните руками.']
    ],
    C: [
      ['Подтягивания средним/широким хватом', '4×6–12', '2 мин', 'Негативы 5 с → пауза 2 с вверху'],
      ['Австралийские подтягивания (низкий турник) или тяга под столом', '4×10–15', '90 с', 'Ноги на полу → на стуле'],
      ['Отжимания с ногами на возвышении', '4×8–15', '90 с', 'Выше опора → пауза 2 с внизу'],
      ['Pike push-up (уголок)', '4×6–12', '90 с', 'Ноги на стуле → стойка у стены'],
      ['Y-T-W лёжа (задние дельты)', '3×10–12', '45 с', 'Медленный темп, пауза вверху'],
      ['Болгарский сплит-присед без веса', '3×12–15 / ногу', '90 с', 'Пауза 2 с → пистолетик с опорой'],
      ['Ягодичный мост на одной ноге / нордические', '3×10–15', '60 с', 'Одна нога, медленный эксцентрик'],
      ['Суперсет: алмазные отжимания + подтягивания обратным хватом', '3×8–15', '60 с', 'Узкий хват, пауза внизу'],
      ['Подъём коленей/ног в висе', '3×10–20', '60 с', 'Прямые ноги, медленный опуск'],
      ['Планка / боковая планка / «лодочка»', '3×40–60 с', '45 с', 'Усложнить рычаг']
    ]
  };

  var blockInfo = {
    1: { hint: 'База и техника · RPE 7–8' },
    2: { hint: 'Объём · 4 подхода · RPE 8–9' },
    3: { hint: 'Сила · тяжёлый подход + бэкоффы' }
  };

  var state = { block: 1 };
  try {
    var savedBlock = Number(localStorage.getItem('bp.block'));
    if (savedBlock === 1 || savedBlock === 2 || savedBlock === 3) state.block = savedBlock;
  } catch (e) { /* localStorage недоступен — не критично */ }

  /* =========================================================
     Рендер тренировок
     ========================================================= */

  function renderWorkout(key) {
    var target = document.getElementById('table-' + key);
    if (!target) return;

    var isHome = key === 'C';
    var columns = isHome
      ? ['№', 'Упражнение', 'Подходы × повторы', 'Отдых', 'Как усложнять']
      : ['№', 'Упражнение', 'Подходы × повторы', 'Отдых'];

    var head = '<thead><tr>' + columns.map(function (c) {
      return '<th scope="col">' + c + '</th>';
    }).join('') + '</tr></thead>';

    var bodyRows = workouts[key].map(function (row, i) {
      var name = row[0];
      var prescription = Array.isArray(row[1]) ? row[1][state.block - 1] : row[1];
      var rest = row[2];
      var tip = row[3] || '';
      var number = ('0' + (i + 1)).slice(-2);

      var cells = '<td class="num">' + number + '</td>' +
        '<td class="exercise">' + name + (isHome ? '' : '<span class="note">' + tip + '</span>') + '</td>' +
        '<td class="sets">' + prescription + '</td>' +
        '<td class="rest"><button type="button" class="rest-btn" data-rest="' + rest + '" aria-label="Таймер отдыха: ' + rest + '">' + rest + '</button></td>';

      if (isHome) cells += '<td class="note-cell">' + tip + '</td>';

      return '<tr>' + cells + '</tr>';
    }).join('');

    target.innerHTML = '<div class="table-wrap"><table>' + head + '<tbody>' + bodyRows + '</tbody></table></div>';
  }

  function updateBlockUI() {
    var hint = document.getElementById('blockHint');
    if (hint) hint.textContent = blockInfo[state.block].hint;

    document.querySelectorAll('.segmented [data-block]').forEach(function (btn) {
      var active = Number(btn.getAttribute('data-block')) === state.block;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-row]').forEach(function (row) {
      row.classList.toggle('is-active', Number(row.getAttribute('data-row')) === state.block);
    });
  }

  function renderAll() {
    renderWorkout('A');
    renderWorkout('B');
    renderWorkout('C');
    updateBlockUI();
  }

  document.querySelectorAll('.segmented [data-block]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.block = Number(btn.getAttribute('data-block'));
      try { localStorage.setItem('bp.block', String(state.block)); } catch (e) {}
      renderAll();
    });
  });

  renderAll();

  /* =========================================================
     Таймер отдыха
     ========================================================= */

  var timerEl = document.getElementById('timer');
  var timerTime = document.getElementById('timerTime');
  var timerBar = document.getElementById('timerBar');
  var timerStop = document.getElementById('timerStop');
  var timerInterval = null;
  var timerHide = null;
  var timerEnd = 0;
  var timerTotal = 0;

  function formatTime(seconds) {
    var m = Math.floor(seconds / 60);
    var s = seconds % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function parseRest(text) {
    var numbers = (String(text).match(/\d+/g) || ['60']).map(Number);
    var max = Math.max.apply(null, numbers);
    return /мин/.test(text) ? max * 60 : max;
  }

  function tick() {
    var left = timerEnd - Date.now();
    if (left <= 0) {
      finishTimer();
      return;
    }
    timerTime.textContent = formatTime(Math.ceil(left / 1000));
    timerBar.style.transform = 'scaleX(' + (left / timerTotal) + ')';
  }

  function startTimer(seconds) {
    if (!timerEl || !timerTime || !timerBar) return;
    clearInterval(timerInterval);
    clearTimeout(timerHide);

    timerEl.hidden = false;
    timerEl.classList.remove('is-done');
    timerTotal = seconds * 1000;
    timerEnd = Date.now() + timerTotal;
    timerTime.textContent = formatTime(seconds);
    timerBar.style.transform = 'scaleX(1)';

    timerInterval = setInterval(tick, 200);
  }

  function finishTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerEl.classList.add('is-done');
    timerTime.textContent = 'Готово';
    timerBar.style.transform = 'scaleX(0)';
    if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
    timerHide = setTimeout(function () {
      timerEl.hidden = true;
      timerEl.classList.remove('is-done');
    }, 4000);
  }

  function stopTimer() {
    clearInterval(timerInterval);
    clearTimeout(timerHide);
    timerInterval = null;
    if (timerEl) {
      timerEl.hidden = true;
      timerEl.classList.remove('is-done');
    }
  }

  if (timerStop) timerStop.addEventListener('click', stopTimer);

  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.rest-btn') : null;
    if (!btn) return;
    startTimer(parseRest(btn.getAttribute('data-rest')));
  });

  /* =========================================================
     Дневник веса
     ========================================================= */

  var WEIGHTS_KEY = 'bp.weights.v1';

  function getWeights() {
    try {
      var raw = JSON.parse(localStorage.getItem(WEIGHTS_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw.filter(function (x) {
        return x && typeof x.kg === 'number' && isFinite(x.kg) && typeof x.ts === 'number';
      });
    } catch (e) {
      return [];
    }
  }

  function saveWeights(list) {
    try { localStorage.setItem(WEIGHTS_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function fmtKg(value) {
    return value.toFixed(1).replace('.', ',');
  }

  function fmtDelta(value) {
    return (value > 0 ? '+' : '') + fmtKg(value);
  }

  function dateFmt(ts) {
    var d = new Date(ts);
    return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' }) + ' · ' +
      d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  }

  function renderWeights() {
    var stats = document.getElementById('weightStats');
    var wrap = document.getElementById('weightTable');
    if (!stats || !wrap) return;

    var list = getWeights();
    if (!list.length) {
      stats.innerHTML = '';
      wrap.innerHTML = '';
      return;
    }

    var chrono = list.slice().sort(function (a, b) { return a.ts - b.ts; });
    var first = chrono[0];
    var last = chrono[chrono.length - 1];
    var total = last.kg - first.kg;

    stats.innerHTML =
      '<div class="tracker__stat"><b>' + fmtKg(last.kg) + '</b><span>Текущий вес, кг</span></div>' +
      '<div class="tracker__stat"><b class="' + (total >= 0 ? 'delta-pos' : 'delta-neg') + '">' + fmtDelta(total) + '</b><span>От старта, кг</span></div>' +
      '<div class="tracker__stat"><b>' + chrono.length + '</b><span>Записей</span></div>';

    var rows = chrono.map(function (entry, i) {
      var prev = i > 0 ? chrono[i - 1].kg : null;
      var dPrev = prev !== null ? entry.kg - prev : null;
      var dFirst = entry.kg - first.kg;
      return '<tr>' +
        '<td>' + dateFmt(entry.ts) + '</td>' +
        '<td>' + fmtKg(entry.kg) + ' кг</td>' +
        '<td class="' + (dPrev === null ? '' : (dPrev >= 0 ? 'delta-pos' : 'delta-neg')) + '">' + (dPrev === null ? '—' : fmtDelta(dPrev)) + '</td>' +
        '<td class="' + (dFirst >= 0 ? 'delta-pos' : 'delta-neg') + '">' + fmtDelta(dFirst) + '</td>' +
        '</tr>';
    }).reverse().join('');

    wrap.innerHTML = '<div class="table-wrap"><table>' +
      '<thead><tr><th scope="col">Дата</th><th scope="col">Вес</th><th scope="col">Δ к пред.</th><th scope="col">Δ от старта</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>';
  }

  var weightForm = document.getElementById('weightForm');
  var weightInput = document.getElementById('weightInput');

  if (weightForm && weightInput) {
    weightForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = parseFloat(String(weightInput.value).replace(',', '.'));
      if (!isFinite(value) || value < 30 || value > 200) {
        weightInput.focus();
        return;
      }
      var list = getWeights();
      list.push({ ts: Date.now(), kg: Math.round(value * 10) / 10 });
      saveWeights(list);
      renderWeights();
      weightInput.value = '';
    });
  }

  var weightClear = document.getElementById('weightClear');
  if (weightClear) {
    weightClear.addEventListener('click', function () {
      if (window.confirm('Удалить все записи дневника веса?')) {
        saveWeights([]);
        renderWeights();
      }
    });
  }

  renderWeights();

  /* =========================================================
     Навигация, прогресс, мобильное меню
     ========================================================= */

  var progressBar = document.getElementById('progressBar');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = navLinks.map(function (a) {
    return document.getElementById(a.getAttribute('href').slice(1));
  }).filter(Boolean);

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;

    if (progressBar) {
      progressBar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
    }

    if (!sections.length) return;
    var probe = y + Math.min(window.innerHeight * 0.3, 280);
    var current = sections[0];

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top + y <= probe) current = section;
    });

    navLinks.forEach(function (link) {
      var match = link.getAttribute('href') === '#' + current.id;
      link.classList.toggle('is-active', match);
      if (match) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  var menuBtn = document.getElementById('menuBtn');
  var backdrop = document.getElementById('backdrop');
  var body = document.body;

  function openNav() {
    body.classList.add('nav-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeNav() {
    body.classList.remove('nav-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      if (body.classList.contains('nav-open')) closeNav();
      else openNav();
    });
  }

  if (backdrop) backdrop.addEventListener('click', closeNav);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  var desktopQuery = window.matchMedia('(min-width: 901px)');
  var handleDesktop = function (e) { if (e.matches) closeNav(); };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', handleDesktop);
  else if (desktopQuery.addListener) desktopQuery.addListener(handleDesktop);
})();
