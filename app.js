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
    1: { name: 'Блок 1', hint: 'База и техника · RPE 7–8' },
    2: { name: 'Блок 2', hint: 'Объём · 4 подхода · RPE 8–9' },
    3: { name: 'Блок 3', hint: 'Сила · тяжёлый подход + бэкоффы' }
  };

  /* =========================================================
     Программа: месяцы, недели, дни
     ========================================================= */

  var monthPlan = [
    {
      num: 1,
      title: 'База',
      weeks: [1, 2, 3, 4],
      focus: 'Техника, режим и первые рабочие веса. Не гонитесь за цифрами: задача — поставить движение.',
      weight: '65 → 66,2 кг'
    },
    {
      num: 2,
      title: 'Объём',
      weeks: [5, 6, 7, 8],
      focus: 'Добавляем подходы в акцентах. Вес растёт медленно, техника остаётся чистой.',
      weight: '66,2 → 67,3 кг'
    },
    {
      num: 3,
      title: 'Разгрузка · старт блока 2',
      weeks: [9, 10, 11, 12, 13],
      focus: 'Девятая неделя — обязательная разгрузка. С неё начинается второй блок: больше объёма.',
      weight: '67,3 → 68,2 кг'
    },
    {
      num: 4,
      title: 'Интенсивность',
      weeks: [14, 15, 16, 17],
      focus: 'Рабочие веса ближе к верхней границе. RPE 8–9, но без потери техники.',
      weight: '68,2 → 69,1 кг'
    },
    {
      num: 5,
      title: 'Разгрузка · старт блока 3',
      weeks: [18, 19, 20, 21],
      focus: 'Восемнадцатая неделя — разгрузка. Дальше третий блок: сила и тяжёлые базовые.',
      weight: '69,1 → 70 кг'
    },
    {
      num: 6,
      title: 'Сила и мини-сушка',
      weeks: [22, 23, 24, 25, 26],
      focus: 'Силовые не сдаём, а с 23-й недели аккуратно убираем 100–150 ккал из углеводов.',
      weight: '70 → 69–71 кг'
    }
  ];

  var weekSchedule = [
    { day: 'Понедельник', kind: 'training', workout: 'A', title: 'Зал · Тренировка A', focus: 'Жим + ноги' },
    { day: 'Вторник', kind: 'rest', title: 'Отдых', focus: 'Ходьба 8–10 тыс. шагов, растяжка 10 минут' },
    { day: 'Среда', kind: 'training', workout: 'B', title: 'Зал · Тренировка B', focus: 'Тяга + задняя цепь' },
    { day: 'Четверг', kind: 'rest', title: 'Отдых', focus: 'Мобильность 10 минут, сон 8 часов' },
    { day: 'Пятница', kind: 'training', workout: 'C', title: 'Дом · Тренировка C', focus: 'Турник, пол, своё тело' },
    { day: 'Суббота', kind: 'rest', title: 'Отдых / LISS', focus: '25–30 минут ходьбы, если есть силы' },
    { day: 'Воскресенье', kind: 'rest', title: 'Полный отдых', focus: 'Еда по плану, подготовка к неделе' }
  ];

  var workoutInfo = {
    A: {
      place: 'Зал',
      name: 'Жим + ноги',
      duration: '60–75 минут',
      desc: 'Верх тела и квадрицепс: жимы, средние дельты, приседания. Спина работает статически, поэтому следите за нейтральным положением корпуса.'
    },
    B: {
      place: 'Зал',
      name: 'Тяга + задняя цепь',
      duration: '60–75 минут',
      desc: 'Широчайшие, задние дельты, бицепс бедра и бицепс руки. Тяните локтями, а не кистями, и не превращайте румынскую тягу в становую.'
    },
    C: {
      place: 'Дом',
      name: 'Турник, пол, своё тело',
      duration: '50–60 минут',
      desc: 'Домашняя тренировка без железа: турник, отжимания, болгарские сплиты и планка. Прогресс — через рычаг, паузы и медленный эксцентрик.'
    }
  };

  function totalWeeks() {
    var max = 0;
    (monthPlan || []).forEach(function (month) {
      (month.weeks || []).forEach(function (week) {
        if (week > max) max = week;
      });
    });
    return max || 26;
  }

  function weekBlock(week) {
    var total = totalWeeks();
    if (total === 26) {
      if (week <= 9) return 1;
      if (week <= 18) return 2;
      return 3;
    }
    var first = Math.ceil(total / 3);
    var second = Math.ceil((total * 2) / 3);
    if (week <= first) return 1;
    if (week <= second) return 2;
    return 3;
  }

  function weekIsDeload(week) {
    var total = totalWeeks();
    if (total === 26) return week === 9 || week === 18;
    return week > 0 && week % 9 === 0 && week < total;
  }

  function weekIsTest(week) {
    return week === totalWeeks();
  }

  function weekFocus(week) {
    if (weekIsDeload(week)) return 'Разгрузка: −40% объёма, RPE 6–7';
    if (weekIsTest(week)) return 'Контрольная: тест силы и замеры';
    var position = ((week - 1) % 4) + 1;
    if (position === 1) return 'Вводная: техника, RPE 7';
    if (position === 2) return 'Рабочая: +2,5 кг в базовых';
    if (position === 3) return 'Объёмная: +1 подход в акцентах';
    return 'Тяжёлая: верх диапазона повторений';
  }

  function monthForWeek(week) {
    for (var i = 0; i < monthPlan.length; i++) {
      if (monthPlan[i].weeks.indexOf(week) !== -1) return monthPlan[i];
    }
    return monthPlan[0] || { num: 1, title: '', weeks: [1], weeksNote: '' };
  }

  function pad2(value) {
    return ('0' + value).slice(-2);
  }

  function pluralWeeks(count) {
    var mod10 = count % 10;
    var mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return count + ' неделя';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return count + ' недели';
    return count + ' недель';
  }

  function weekTarget(week) {
    var total = totalWeeks();
    var cutFrom = total === 26 ? 23 : Math.max(2, Math.ceil(total * 0.8));
    var gainFrom = total === 26 ? 14 : Math.max(2, Math.ceil(total * 0.5));
    if (week >= cutFrom) return 'Мини-сушка: −0,3–0,4 кг за неделю. Силовые веса сохраняем, белок не снижаем.';
    if (week >= gainFrom) return 'Набор: +0,3–0,4 кг за неделю. Талия — не больше +1 см в месяц.';
    return 'Набор: +0,25–0,35 кг за неделю. Средний вес важнее одного утреннего замера.';
  }

  /* =========================================================
     Программы: базовая модель, питание и сон
     ========================================================= */

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function escHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  workouts = (function (raw) {
    var converted = {};
    Object.keys(raw).forEach(function (key) {
      converted[key] = raw[key].map(function (row) {
        var sets = Array.isArray(row[1]) ? row[1].slice(0, 3) : [row[1], row[1], row[1]];
        while (sets.length < 3) sets.push(sets[sets.length - 1] || '');
        return { name: row[0], sets: sets, rest: row[2], tip: row[3] || '' };
      });
    });
    return converted;
  })(workouts);

  weekSchedule = weekSchedule.map(function (day) {
    if (day.kind === 'training') {
      return {
        day: day.day,
        kind: day.kind,
        workout: day.workout,
        title: day.title,
        focus: day.focus,
        duration: day.workout === 'C' ? '55' : '70'
      };
    }
    return day;
  });

  var DEFAULT_PROGRAM_DATA = {
    training: {
      months: monthPlan,
      schedule: weekSchedule,
      workoutInfo: workoutInfo,
      workouts: workouts
    },
    nutrition: {
      lead: 'Набор без лишнего жира: белок 2,2–2,5 г/кг, жиры ~1 г/кг, остальное — углеводы. Вода 2–2,5 л в день.',
      phases: [
        { weeks: 'Недели 1–12', title: 'Набор', kcal: '2700–2800', meta: 'Б 180–190 · Ж 80 · У 300–330' },
        { weeks: 'Недели 13–22', title: 'Набор+', kcal: '2900–3000', meta: 'Б 180–190 · Ж 85 · У 350–380' },
        { weeks: 'Недели 23–26', title: 'Мини-сушка', kcal: '2350', meta: 'Б 185 · Ж 65 · У 250–260' }
      ],
      menuBadge: '≈ 2775 ккал',
      menuNote: 'Шесть приёмов пищи. Порции — ориентир, ±10% по калориям допустимо.',
      menu: [
        { meal: 'Завтрак', time: '7:30', composition: 'Овсянка 70 г + молоко 1,5% 200 мл + 2 яйца + банан', kcal: '615', protein: '30', fat: '19', carb: '81' },
        { meal: 'Перекус', time: '11:00', composition: 'Творог 5% 200 г + грецкие орехи 15 г + яблоко', kcal: '410', protein: '34', fat: '19', carb: '29' },
        { meal: 'Обед', time: '14:00', composition: 'Курица 180 г + рис 80 г (сухой) + овощи 200 г + оливковое масло 10 г', kcal: '720', protein: '51', fat: '18', carb: '70' },
        { meal: 'Перекус', time: '17:00', composition: 'Хлеб цельнозерновой 50 г + индейка 70 г + мёд 10 г', kcal: '230', protein: '16', fat: '4', carb: '30' },
        { meal: 'После тренировки', time: '19:30', composition: 'Протеин 30 г + банан', kcal: '205', protein: '25', fat: '2', carb: '24' },
        { meal: 'Ужин', time: '21:00', composition: 'Лосось 160 г + картофель 250 г + овощи + масло 5 г', kcal: '595', protein: '39', fat: '24', carb: '55' }
      ],
      menuTotal: { label: 'Итого', kcal: '≈ 2700–2800 ккал', total: '≈ 2775', protein: '195', fat: '86', carb: '289' },
      menuFoot: 'Если вес растёт быстрее 0,4 кг в неделю — уберите 100–150 ккал из углеводов.',
      swaps: [
        { key: 'Белок', text: 'Курица · индейка · рыба · креветки · тофу + яйца' },
        { key: 'Углеводы', text: 'Рис · гречка · макароны из твёрдых сортов · картофель' },
        { key: 'Молочка', text: 'Творог · греческий йогурт · протеин' },
        { key: 'Жиры', text: 'Орехи · авокадо · оливковое масло' }
      ],
      supplements: [
        ['Креатин моногидрат', '5 г', 'Ежедневно, время не важно', 'Сила и объём мышц'],
        ['Витамин D', '2000 МЕ', 'Утром с едой', 'Гормоны, иммунитет'],
        ['Омега-3', '1–2 г', 'С едой', 'Восстановление, суставы'],
        ['Кофеин', '100–200 мг', 'За 30–40 мин до тренировки', 'Работоспособность']
      ],
      supplementsNote: 'Всё остальное — еда. Протеин — удобство, а не необходимость.',
      dinnerNote: 'Оставляем гарнир (картофель 250 г или рис/гречка + овощи + 5 г масла ≈ 295 ккал) и меняем белковую часть.',
      dinner: [
        ['Куриная грудка', '200 г', '330', '46', '7', 'База; фольга или гриль'],
        ['Индейка (филе)', '200 г', '300', '44', '4', 'Добавить 10 г масла или авокадо'],
        ['Треска, судак, минтай', '300 г', '240', '54', '2', 'Тощий белок — обязательно +жир'],
        ['Скумбрия', '150 г', '370', '30', '26', 'Омега-3, 2–3 раза в неделю'],
        ['Креветки', '250 г', '250', '48', '3', '5 минут на сковороде'],
        ['Тунец консервированный', '2 банки, ~240 г', '280', '56', '6', 'Дешёвый вариант, добавить овощи'],
        ['Омлет: 4 яйца + творог 5%', '100 г творога', '400', '37', '25', '1–2 раза в неделю, не чаще'],
        ['Тофу + семечки', '250 г + 10 г', '380', '40', '26', 'Растительная альтернатива'],
        ['Свинина (карбонад)', '180 г', '290', '38', '14', 'Нежирная часть, без сала'],
        ['Творог 5% + орехи', '250 г + 20 г', '410', '42', '24', '«Ленивый» ужин, казеин на ночь']
      ],
      calloutTitle: 'Правило сушки.',
      calloutText: 'На сушке не убирайте силовые: вес в базовых упражнениях должен почти сохраниться. Уходят жир и вода, а не мышцы.'
    },
    sleep: {
      lead: 'Мышцы растут не в зале, а во сне. Восемь часов — не пожелание, а часть тренировочного плана.',
      cards: [
        { k: '01 · Длительность', title: '8 часов сна', text: '7,5–9 часов в постели. Ложитесь и вставайте в одно и то же время, включая выходные.' },
        { k: '02 · Режим', title: 'Подъём в 7:00', text: 'Отбой в 22:30–23:00. Стабильный график сильнее любых добавок для восстановления.' },
        { k: '03 · Свет', title: 'Тёмная комната', text: 'За час до сна — тёплый свет и без экранов. Телефон — вне спальни или в авиарежиме.' },
        { k: '04 · Кофеин', title: 'До 14:00', text: 'Кофеин живёт в организме 6–8 часов. После обеда — вода, чай без кофеина.' },
        { k: '05 · Еда', title: 'Ужин за 2–3 часа', text: 'Тяжёлая еда и алкоголь ухудшают глубокий сон. Алкоголь на программе — нет.' },
        { k: '06 · Температура', title: '18–20 °C', text: 'Прохладная, тихая и тёмная комната. Беруши и маска — рабочие инструменты, не слабость.' }
      ],
      rows: [
        ['8–9 часов', 'Работаем по плану, можно добавлять вес', 'Норма'],
        ['7–8 часов', 'План без изменений, следим за техникой', 'Достаточно'],
        ['6–7 часов', 'Убрать 1 подход в базовых, не идти на рекорд', 'Снижено'],
        ['Меньше 6 часов', 'Только лёгкая тренировка или перенос на следующий день', 'Плохое']
      ],
      calloutTitle: 'Правило восстановления.',
      calloutText: 'Если плохой сон повторяется 2–3 дня, приоритет — сон и углеводы, а не дополнительный объём. Одна пропущенная тренировка не сломает план, хронический недосып — сломает.'
    }
  };

  function applyTrainingData(training) {
    var source = training || {};
    var normalized = {
      months: deepClone(source.months || DEFAULT_PROGRAM_DATA.training.months),
      schedule: deepClone(source.schedule || DEFAULT_PROGRAM_DATA.training.schedule),
      workoutInfo: deepClone(source.workoutInfo || DEFAULT_PROGRAM_DATA.training.workoutInfo),
      workouts: deepClone(source.workouts || DEFAULT_PROGRAM_DATA.training.workouts)
    };
    monthPlan = normalized.months;
    weekSchedule = normalized.schedule;
    workoutInfo = normalized.workoutInfo;
    workouts = normalized.workouts;
  }

  function exerciseSetsFor(exercise, block) {
    if (!exercise) return '';
    if (Array.isArray(exercise.sets)) {
      var index = Math.max(0, Math.min(2, (block || 1) - 1));
      return exercise.sets[index] != null && exercise.sets[index] !== '' ? exercise.sets[index] : (exercise.sets[0] || '');
    }
    return String(exercise.sets || '');
  }

  function deloadSets(text) {
    return String(text).replace(/^(\d+)/, function (_, n) {
      return String(Math.max(1, Number(n) - 1));
    });
  }

  var programBridge = null;
  var program = document.getElementById('program');

  if (program) {
    var tabs = Array.prototype.slice.call(program.querySelectorAll('[data-program-tab]'));
    var panels = Array.prototype.slice.call(program.querySelectorAll('[data-program-panel]'));
    var monthsView = document.getElementById('trainMonths');
    var weeksView = document.getElementById('trainWeeks');
    var monthsGrid = document.getElementById('monthsGrid');
    var weeksGrid = document.getElementById('weeksGrid');
    var weeksBack = document.getElementById('weeksBack');
    var weeksEyebrow = document.getElementById('weeksEyebrow');
    var weeksTitle = document.getElementById('weeksTitle');
    var weeksLead = document.getElementById('weeksLead');
    var weeksNote = document.getElementById('weeksNote');

    var modal = document.getElementById('programModal');
    var modalDialog = modal ? modal.querySelector('.modal__dialog') : null;
    var modalBody = document.getElementById('modalBody');
    var modalKicker = document.getElementById('modalKicker');
    var modalTitle = document.getElementById('modalTitle');
    var modalBack = document.getElementById('modalBack');
    var modalClose = document.getElementById('modalClose');
    var modalBackdrop = modal ? modal.querySelector('[data-modal-close]') : null;

    var activeMonth = null;
    var activeWeek = null;
    var modalTrigger = null;
    var modalCloseTimer = null;
    var modalSwapTimer = null;
    var viewTimer = null;

    /* ---------- Вкладки ---------- */

    function activateTab(name, focus) {
      tabs.forEach(function (tab) {
        var active = tab.getAttribute('data-program-tab') === name;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.tabIndex = active ? 0 : -1;
        if (active && focus) tab.focus();
      });

      panels.forEach(function (panel) {
        var active = panel.getAttribute('data-program-panel') === name;
        if (active) {
          if (panel.hidden) {
            panel.hidden = false;
            panel.classList.remove('is-entering');
            void panel.offsetWidth;
            panel.classList.add('is-entering');
            window.setTimeout(function () { panel.classList.remove('is-entering'); }, 500);
          }
        } else {
          panel.hidden = true;
          panel.classList.remove('is-entering');
        }
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activateTab(tab.getAttribute('data-program-tab'), false);
      });
      tab.addEventListener('keydown', function (e) {
        var index = tabs.indexOf(tab);
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(index + 1) % tabs.length];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (!next) return;
        e.preventDefault();
        activateTab(next.getAttribute('data-program-tab'), true);
      });
    });

    /* ---------- Месяцы ---------- */

    function renderLegend() {
      var legend = document.getElementById('blockLegend');
      if (!legend) return;
      var weeks = [];
      (monthPlan || []).forEach(function (month) {
        (month.weeks || []).forEach(function (week) {
          if (weeks.indexOf(week) === -1) weeks.push(week);
        });
      });
      var hints = { 1: 'техника и база', 2: 'объём и интенсивность', 3: 'сила и мини-сушка' };
      var items = [];
      [1, 2, 3].forEach(function (block) {
        var list = weeks.filter(function (week) { return weekBlock(week) === block; });
        var significant = list.filter(function (week) { return !weekIsDeload(week); });
        if (significant.length) list = significant;
        if (!list.length) return;
        var min = Math.min.apply(null, list);
        var max = Math.max.apply(null, list);
        var range = min === max ? String(min) : min + '–' + max;
        items.push('<div class="block-legend__item"><span class="badge">Блок ' + block + '</span><p>Недели ' + escHtml(range) + ' · ' + hints[block] + '</p></div>');
      });
      legend.innerHTML = items.join('');
      legend.style.setProperty('--legend-cols', String(items.length || 1));
      legend.hidden = !items.length;
    }

    function renderMonths() {
      if (!monthsGrid) return;
      monthsGrid.innerHTML = (monthPlan || []).map(function (month) {
        var block = weekBlock(month.weeks[0]);
        var firstWeek = month.weeks[0];
        var lastWeek = month.weeks[month.weeks.length - 1];
        return '<button class="month-card" type="button" data-month="' + escHtml(month.num) + '">' +
          '<span class="month-card__num">' + pad2(month.num) + '</span>' +
          '<span class="month-card__title">' + escHtml(month.title) + '</span>' +
          '<span class="month-card__meta">' + pluralWeeks(month.weeks.length) + ' · ' + blockInfo[block].name + '</span>' +
          '<span class="month-card__foot">' +
            '<span class="month-card__weight">' + escHtml(month.weight) + '</span>' +
            '<span class="badge">' + escHtml(firstWeek) + '–' + escHtml(lastWeek) + '</span>' +
          '</span>' +
        '</button>';
      }).join('');
      renderLegend();
    }

    function renderWeeks(month) {
      if (!weeksGrid) return;
      var total = totalWeeks();
      weeksGrid.innerHTML = (month.weeks || []).map(function (week) {
        var deload = weekIsDeload(week);
        var test = weekIsTest(week);
        var flag = deload ? '<span class="week-card__flag week-card__flag--rest">Разгрузка</span>' :
          (test ? '<span class="week-card__flag">Тест</span>' : '');
        return '<button class="week-card" type="button" data-week="' + escHtml(week) + '">' +
          '<span class="week-card__label">' + blockInfo[weekBlock(week)].name + ' · Неделя ' + escHtml(week) + ' из ' + total + '</span>' +
          '<span class="week-card__num">' + pad2(week) + '</span>' +
          '<span class="week-card__meta">' + escHtml(weekFocus(week)) + '</span>' +
          flag +
        '</button>';
      }).join('');
    }

    function scrollProgramTop() {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      try {
        program.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      } catch (e) {
        program.scrollIntoView();
      }
    }

    function openMonth(num) {
      var month = null;
      monthPlan.forEach(function (item) { if (item.num === num) month = item; });
      if (!month || !monthsView || !weeksView) return;

      window.clearTimeout(viewTimer);
      activeMonth = month;
      renderWeeks(month);

      if (weeksEyebrow) weeksEyebrow.textContent = 'Месяц ' + month.num + ' · ' + blockInfo[weekBlock(month.weeks[0])].name;
      if (weeksTitle) weeksTitle.textContent = month.title;
      if (weeksLead) weeksLead.textContent = month.focus;
      if (weeksNote) {
        weeksNote.innerHTML = '<strong>Ориентир по весу.</strong> ' + escHtml(month.weight) + ' за месяц. ' +
          'Тренировки — 3 раза в неделю, остальное — восстановление и еда.';
      }

      monthsView.classList.add('is-leaving');
      viewTimer = window.setTimeout(function () {
        monthsView.hidden = true;
        monthsView.classList.remove('is-leaving');
        weeksView.hidden = false;
        weeksView.classList.remove('is-entering');
        void weeksView.offsetWidth;
        weeksView.classList.add('is-entering');
        window.setTimeout(function () { weeksView.classList.remove('is-entering'); }, 500);
        scrollProgramTop();
      }, 170);
    }

    function closeMonth() {
      if (!monthsView || !weeksView) return;
      window.clearTimeout(viewTimer);
      activeMonth = null;
      weeksView.classList.add('is-leaving');
      viewTimer = window.setTimeout(function () {
        weeksView.hidden = true;
        weeksView.classList.remove('is-leaving');
        monthsView.hidden = false;
        monthsView.classList.remove('is-entering');
        void monthsView.offsetWidth;
        monthsView.classList.add('is-entering');
        window.setTimeout(function () { monthsView.classList.remove('is-entering'); }, 500);
        scrollProgramTop();
      }, 170);
    }

    if (monthsGrid) {
      monthsGrid.addEventListener('click', function (e) {
        var card = e.target.closest ? e.target.closest('[data-month]') : null;
        if (card) openMonth(Number(card.getAttribute('data-month')));
      });
    }

    if (weeksGrid) {
      weeksGrid.addEventListener('click', function (e) {
        var card = e.target.closest ? e.target.closest('[data-week]') : null;
        if (card) openWeek(Number(card.getAttribute('data-week')), card);
      });
    }

    if (weeksBack) weeksBack.addEventListener('click', closeMonth);

    /* ---------- Модальное окно ---------- */

    function setModalHead(kicker, title, showBack) {
      if (modalKicker) modalKicker.textContent = kicker;
      if (modalTitle) modalTitle.textContent = title;
      if (modalBack) modalBack.hidden = !showBack;
    }

    function swapModalBody(html) {
      if (!modalBody) return;
      window.clearTimeout(modalSwapTimer);
      modalBody.classList.add('is-swapping');
      modalSwapTimer = window.setTimeout(function () {
        modalBody.innerHTML = html;
        modalBody.classList.remove('is-swapping');
      }, 130);
    }

    function lockPage(lock) {
      if (!lock) {
        document.body.classList.remove('modal-open');
        ['main', '.topbar', '.sidebar', '.progress'].forEach(function (selector) {
          var el = document.querySelector(selector);
          if (el) el.removeAttribute('inert');
        });
        return;
      }
      document.body.classList.add('modal-open');
      [document.querySelector('main'), document.querySelector('.topbar'), document.querySelector('.sidebar'), document.querySelector('.progress')].forEach(function (el) {
        if (el) el.setAttribute('inert', '');
      });
    }

    function focusModalTitle(delay) {
      if (!modalTitle) return;
      window.setTimeout(function () {
        if (!modal || !modal.classList.contains('is-open')) return;
        modalTitle.setAttribute('tabindex', '-1');
        try { modalTitle.focus({ preventScroll: true }); }
        catch (e) { modalTitle.focus(); }
      }, delay || 0);
    }

    function openModalShell(trigger) {
      if (!modal) return;
      window.clearTimeout(modalCloseTimer);
      modalTrigger = trigger || null;
      modal.hidden = false;
      lockPage(true);
      window.requestAnimationFrame(function () {
        modal.classList.add('is-open');
      });
      focusModalTitle(110);
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      window.clearTimeout(modalSwapTimer);
      modal.classList.remove('is-open');
      modalBody.classList.remove('is-swapping');
      lockPage(false);
      modalCloseTimer = window.setTimeout(function () {
        modal.hidden = true;
        if (modalBody) modalBody.innerHTML = '';
        activeWeek = null;
        if (modalTrigger && document.contains(modalTrigger)) {
          try { modalTrigger.focus({ preventScroll: true }); }
          catch (e) { modalTrigger.focus(); }
        }
      }, 280);
    }

    function renderWeekTable() {
      var rows = weekSchedule.map(function (day, index) {
        if (day.kind === 'training') {
          var info = workoutInfo[day.workout] || {};
          var minutes = day.duration ? day.duration : (day.workout === 'C' ? '55' : '70');
          var placeLabel = day.workout === 'C' ? 'без железа' : String(info.place || 'зал').toLowerCase();
          return '<tr class="is-training" data-day="' + index + '">' +
            '<td class="day-name">' + escHtml(day.day) + '</td>' +
            '<td>' +
              '<button class="day-open" type="button" data-day="' + index + '" aria-label="Открыть тренировку: ' + escHtml(day.day + ', ' + day.title) + '">' +
                '<strong>' + escHtml(day.title) + '</strong>' +
                '<span>' + escHtml(day.focus) + '</span>' +
              '</button>' +
            '</td>' +
            '<td>~' + escHtml(minutes) + ' минут · ' + escHtml(placeLabel) + '</td>' +
            '<td class="week-arrow" aria-hidden="true">→</td>' +
          '</tr>';
        }
        return '<tr class="is-rest">' +
          '<td class="day-name">' + escHtml(day.day) + '</td>' +
          '<td class="rest-label">' + escHtml(day.title) + '</td>' +
          '<td>' + escHtml(day.focus) + '</td>' +
          '<td></td>' +
        '</tr>';
      }).join('');

      return '<div class="table-wrap"><table class="week-table">' +
        '<thead><tr><th scope="col">День</th><th scope="col">Формат</th><th scope="col">Что делаем</th><th scope="col"><span class="visually-hidden">Открыть</span></th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table></div>';
    }

    function renderWeekBody(week) {
      var deload = weekIsDeload(week);
      var test = weekIsTest(week);
      var block = weekBlock(week);
      var month = monthForWeek(week);
      var chips = '<div class="modal__chips">' +
        '<span class="chip">Месяц ' + month.num + '</span>' +
        '<span class="chip">' + blockInfo[block].name + '</span>' +
        '<span class="chip chip--accent">Неделя ' + week + ' из ' + totalWeeks() + '</span>' +
        (deload ? '<span class="chip chip--rest">Разгрузка</span>' : '') +
        (test ? '<span class="chip chip--rest">Контрольная</span>' : '') +
      '</div>';

      var lead = deload
        ? 'Объём −40%, вес не увеличиваем. Разгрузка нужна, чтобы связки и нервная система догнали нагрузку.'
        : (test
          ? 'Последняя неделя протокола: в базовых упражнениях один тяжёлый подход на 3–5 повторений, затем замеры и фото.'
          : weekFocus(week) + '. Три тренировки, четыре дня восстановления — этого достаточно.');

      var callout = deload
        ? '<div class="callout"><strong>Разгрузка — часть плана.</strong> Уберите по одному подходу в каждом упражнении и не работайте до отказа. Сон 8–9 часов, еда по норме.</div>'
        : '<div class="callout"><strong>Цель недели.</strong> ' + weekTarget(week) + '</div>';

      return chips +
        '<p class="section-lead">' + lead + '</p>' +
        renderWeekTable() +
        '<div class="modal__legend">' +
          '<span><i></i>Тренировка — нажмите на день</span>' +
          '<span><i class="rest-dot"></i>Отдых и восстановление</span>' +
        '</div>' +
        callout;
    }

    function openWeek(week, trigger) {
      activeWeek = week;
      var month = monthForWeek(week);
      setModalHead('Месяц ' + month.num + ' · ' + blockInfo[weekBlock(week)].name, 'Неделя ' + week, false);
      if (modalBody) modalBody.innerHTML = renderWeekBody(week);
      openModalShell(trigger || null);
    }

    function renderExerciseTable(workoutKey, block, deload) {
      var isHome = workoutKey === 'C';
      var head = '<thead><tr>' +
        '<th scope="col">№</th>' +
        '<th scope="col">Упражнение</th>' +
        '<th scope="col">Подходы × повторы</th>' +
        '<th scope="col">Отдых</th>' +
        (isHome ? '<th scope="col">Как усложнять</th>' : '') +
      '</tr></thead>';

      var list = workouts[workoutKey] || [];
      var body = list.map(function (ex, index) {
        var prescription = exerciseSetsFor(ex, block);
        if (deload) prescription = deloadSets(prescription);

        var tip = ex.tip || '';
        var rest = ex.rest || '60 с';
        var cells = '<td class="num">' + pad2(index + 1) + '</td>' +
          '<td class="exercise">' + escHtml(ex.name) + '<span class="note' + (isHome ? ' note--home' : '') + '">' + escHtml(tip) + '</span></td>' +
          '<td class="sets">' + escHtml(prescription) + '</td>' +
          '<td class="rest"><button type="button" class="rest-btn" data-rest="' + escHtml(rest) + '" aria-label="Таймер отдыха: ' + escHtml(rest) + '">' + escHtml(rest) + '</button></td>';

        if (isHome) cells += '<td class="note-cell">' + escHtml(tip) + '</td>';
        return '<tr>' + cells + '</tr>';
      }).join('');

      if (!list.length) {
        body = '<tr><td colspan="' + (isHome ? 5 : 4) + '" class="muted">В этой тренировке пока нет упражнений.</td></tr>';
      }

      return '<div class="table-wrap"><table class="exercise-table">' + head + '<tbody>' + body + '</tbody></table></div>';
    }

    function renderDayBody(day, week) {
      var info = workoutInfo[day.workout] || {};
      var block = weekBlock(week);
      var deload = weekIsDeload(week);
      var chips = '<div class="modal__chips">' +
        '<span class="chip">' + escHtml(info.place || 'Тренировка') + '</span>' +
        '<span class="chip">' + blockInfo[block].name + '</span>' +
        '<span class="chip chip--accent">Неделя ' + week + '</span>' +
        (deload ? '<span class="chip chip--rest">Разгрузка</span>' : '') +
      '</div>';

      var callout = deload
        ? '<div class="callout"><strong>Разгрузочный день.</strong> Работаем с −40% объёма: на один подход меньше в каждом упражнении, RPE 6–7. Никаких рекордов.</div>'
        : (day.workout === 'C'
          ? '<div class="callout"><strong>Как прогрессировать.</strong> Сначала добавляйте повторения и паузы, затем усложняйте рычаг. Если сомневаетесь — сделайте медленнее, а не больше.</div>'
          : '<div class="callout"><strong>Разминка.</strong> 8–10 минут велотренажёра или дорожки + суставная гимнастика. Первый подход каждого упражнения — с 50% рабочего веса.</div>');

      return chips +
        '<p class="section-lead">' + escHtml(info.desc || '') + '</p>' +
        renderExerciseTable(day.workout, block, deload) +
        callout +
        '<p class="modal__day-note">Отдых между подходами можно запустить кнопкой в таблице. Данные упражнения берутся из активной программы.</p>';
    }

    function openDay(dayIndex) {
      if (activeWeek === null) return;
      var day = weekSchedule[dayIndex];
      if (!day || day.kind !== 'training') return;
      var info = workoutInfo[day.workout] || {};

      setModalHead((info.place || 'Тренировка') + ' · Тренировка ' + day.workout + ' · Неделя ' + activeWeek, info.name || day.title || 'Тренировка', true);
      swapModalBody(renderDayBody(day, activeWeek));
      focusModalTitle(210);
    }

    function backToWeek() {
      if (activeWeek === null) return;
      var month = monthForWeek(activeWeek);
      setModalHead('Месяц ' + month.num + ' · ' + blockInfo[weekBlock(activeWeek)].name, 'Неделя ' + activeWeek, false);
      swapModalBody(renderWeekBody(activeWeek));
      focusModalTitle(210);
    }

    if (modalBack) modalBack.addEventListener('click', backToWeek);
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    if (modalBody) {
      modalBody.addEventListener('click', function (e) {
        var dayButton = e.target.closest ? e.target.closest('[data-day]') : null;
        if (dayButton && modal.classList.contains('is-open')) {
          openDay(Number(dayButton.getAttribute('data-day')));
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!modal || modal.hidden || !modal.classList.contains('is-open')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (activeWeek !== null && modalBack && !modalBack.hidden) backToWeek();
        else closeModal();
        return;
      }

      if (e.key === 'Tab' && modalDialog) {
        var focusable = modalDialog.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])');
        var list = Array.prototype.filter.call(focusable, function (el) {
          return el.offsetParent !== null && !el.disabled;
        });
        if (!list.length) return;
        var first = list[0];
        var last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    renderMonths();

    programBridge = {
      render: function () {
        window.clearTimeout(viewTimer);
        activeMonth = null;
        activeWeek = null;
        if (monthsView) {
          monthsView.hidden = false;
          monthsView.classList.remove('is-leaving', 'is-entering');
        }
        if (weeksView) {
          weeksView.hidden = true;
          weeksView.classList.remove('is-leaving', 'is-entering');
        }
        renderMonths();
      },
      activateTab: activateTab,
      closeModal: closeModal
    };
  }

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

  /* =========================================================
     Интро-заставка
     ========================================================= */

  var intro = document.getElementById('intro');

  if (intro) {
    var introActions = intro.querySelector('.intro__actions');
    var introFirstLink = introActions ? introActions.querySelector('a') : null;
    var introProgram = intro.querySelector('[data-intro-program]');
    var introBack = intro.querySelector('[data-intro-back]');
    var introSections = intro.querySelector('.intro__section-actions');
    var introSectionFirst = introSections ? introSections.querySelector('a') : null;
    var introHint = document.getElementById('introHint');
    var introLeaving = false;
    var introReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var introCloseDelay = introReduce ? 60 : 850;
    var pageRegions = [
      document.querySelector('.progress'),
      document.querySelector('.topbar'),
      document.getElementById('sidebar'),
      document.getElementById('backdrop'),
      document.querySelector('main'),
      document.getElementById('timer')
    ];

    function setPageInert(state) {
      pageRegions.forEach(function (el) {
        if (!el) return;
        if (state) el.setAttribute('inert', '');
        else el.removeAttribute('inert');
      });
    }

    setPageInert(true);

    function focusElement(el) {
      if (!el) return;
      try { el.focus({ preventScroll: true }); }
      catch (e) { el.focus(); }
    }

    function focusIntroFirstLink() {
      if (!introFirstLink || introLeaving || !intro.classList.contains('is-open')) return;
      if (intro.classList.contains('is-program')) return;
      var active = document.activeElement;
      var waiting = !active || active === document.body || active === intro || active === introHint;
      if (!waiting) return;
      focusElement(introFirstLink);
    }

    function showIntroSections() {
      intro.classList.add('is-program');
      if (introBack) introBack.hidden = false;
      window.setTimeout(function () {
        if (intro.classList.contains('is-open') && intro.classList.contains('is-program')) {
          focusElement(introSectionFirst);
        }
      }, 120);
    }

    function hideIntroSections() {
      intro.classList.remove('is-program');
      if (introBack) introBack.hidden = true;
      focusElement(introProgram);
    }

    function openIntro() {
      if (introLeaving || intro.classList.contains('is-open')) return;
      intro.classList.add('is-open');
      window.requestAnimationFrame(focusIntroFirstLink);
      window.setTimeout(focusIntroFirstLink, 400);
    }

    function closeIntro(link) {
      if (introLeaving) return;
      introLeaving = true;
      var href = link ? link.getAttribute('href') : '';
      var target = href ? document.querySelector(href) : null;

      intro.classList.add('is-leaving');
      document.body.classList.remove('intro-open');

      if (href && window.history && history.replaceState) {
        try { history.replaceState(null, '', href); } catch (e) {}
      }

      window.requestAnimationFrame(function () {
        if (!target || !target.scrollIntoView) return;
        var root = document.documentElement;
        var previousBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        target.scrollIntoView({ block: 'start' });
        root.style.scrollBehavior = previousBehavior;
      });

      window.setTimeout(function () {
        intro.hidden = true;
        intro.classList.remove('is-leaving');
        intro.classList.remove('is-open');
        intro.classList.remove('is-program');
        if (introBack) introBack.hidden = true;
        setPageInert(false);

        if (target) {
          var focusTarget = null;
          if (program && target.id === 'program') {
            var activeProgramTab = program.querySelector('[data-program-tab].is-active');
            if (activeProgramTab && activeProgramTab.offsetParent !== null) {
              focusTarget = activeProgramTab;
            } else if (program.classList.contains('program--pdf')) {
              focusTarget = document.getElementById('pdfProgramName');
            }
          }
          focusTarget = focusTarget || target.querySelector('h1, h2') || target;
          if (!/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(focusTarget.tagName)) {
            focusTarget.setAttribute('tabindex', '-1');
          }
          try { focusTarget.focus({ preventScroll: true }); }
          catch (e) { focusTarget.focus(); }
        }
      }, introCloseDelay);
    }

    intro.addEventListener('click', function (e) {
      if (!intro.classList.contains('is-open') && !introLeaving) {
        openIntro();
        return;
      }

      var closest = e.target.closest ? e.target.closest.bind(e.target) : null;
      if (!closest) return;

      var back = closest('[data-intro-back]');
      if (back) {
        e.preventDefault();
        hideIntroSections();
        return;
      }

      var section = closest('[data-program-open]');
      if (section) {
        e.preventDefault();
        var sectionName = section.getAttribute('data-program-open');
        if (program) {
          var targetTab = program.querySelector('[data-program-tab="' + sectionName + '"]');
          if (targetTab) targetTab.click();
        }
        closeIntro(section);
        return;
      }

      var programBtn = closest('[data-intro-program]');
      if (programBtn) {
        e.preventDefault();
        showIntroSections();
        return;
      }

      var link = closest('a[href^="#"]');
      if (link) {
        e.preventDefault();
        closeIntro(link);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !intro.hidden && !intro.classList.contains('is-open')) {
        openIntro();
      }
    });
  } else {
    document.body.classList.remove('intro-open');
  }

  /* =========================================================
     Программы: шаблоны питания и сна
     ========================================================= */

  function renderNutritionHtml(n) {
    n = n || {};
    var phases = Array.isArray(n.phases) ? n.phases : [];
    var menu = Array.isArray(n.menu) ? n.menu : [];
    var swaps = Array.isArray(n.swaps) ? n.swaps : [];
    var supplements = Array.isArray(n.supplements) ? n.supplements : [];
    var dinner = Array.isArray(n.dinner) ? n.dinner : [];
    var total = n.menuTotal || {};

    var phasesHtml = phases.map(function (phase) {
      return '<article class="phase-card">' +
        '<span class="phase-card__k">' + escHtml(phase.weeks) + '</span>' +
        '<h3>' + escHtml(phase.title) + '</h3>' +
        '<span class="phase-card__v">' + escHtml(phase.kcal) + ' <small>ккал</small></span>' +
        '<span class="phase-card__meta">' + escHtml(phase.meta) + '</span>' +
      '</article>';
    }).join('');

    var menuRows = menu.map(function (row) {
      return '<tr>' +
        '<td>' + escHtml(row.meal) + '</td>' +
        '<td>' + escHtml(row.time) + '</td>' +
        '<td>' + escHtml(row.composition) + '</td>' +
        '<td>' + escHtml(row.kcal) + '</td>' +
        '<td>' + escHtml(row.protein) + '</td>' +
        '<td>' + escHtml(row.fat) + '</td>' +
        '<td>' + escHtml(row.carb) + '</td>' +
      '</tr>';
    }).join('');

    var swapsHtml = swaps.map(function (item) {
      return '<div class="swap"><span class="swap__k">' + escHtml(item.key) + '</span><p>' + escHtml(item.text) + '</p></div>';
    }).join('');

    var supplementsHtml = supplements.map(function (row) {
      return '<tr>' +
        '<td>' + escHtml(row[0]) + '</td>' +
        '<td>' + escHtml(row[1]) + '</td>' +
        '<td>' + escHtml(row[2]) + '</td>' +
        '<td>' + escHtml(row[3]) + '</td>' +
      '</tr>';
    }).join('');

    var dinnerHtml = dinner.map(function (row) {
      return '<tr>' +
        '<td>' + escHtml(row[0]) + '</td>' +
        '<td>' + escHtml(row[1]) + '</td>' +
        '<td>' + escHtml(row[2]) + '</td>' +
        '<td>' + escHtml(row[3]) + '</td>' +
        '<td>' + escHtml(row[4]) + '</td>' +
        '<td>' + escHtml(row[5]) + '</td>' +
      '</tr>';
    }).join('');

    return '<div class="program__intro">' +
        '<div class="program__intro-head">' +
          '<div>' +
            '<p class="eyebrow">Вкладка 02</p>' +
            '<h2>Питание</h2>' +
          '</div>' +
          '<button class="edit-btn" type="button" data-edit-program="nutrition"><span aria-hidden="true">✎</span> Редактировать</button>' +
        '</div>' +
        '<p class="section-lead">' + escHtml(n.lead) + '</p>' +
      '</div>' +

      '<div class="phase-grid">' + phasesHtml + '</div>' +

      '<div class="panel-block">' +
        '<div class="panel-block__head">' +
          '<h3>Меню на день</h3>' +
          '<span class="badge">' + escHtml(n.menuBadge) + '</span>' +
        '</div>' +
        '<p class="muted">' + escHtml(n.menuNote) + '</p>' +
        '<div class="table-wrap">' +
          '<table>' +
            '<thead><tr><th>Приём</th><th>Время</th><th>Состав</th><th>Ккал</th><th>Б</th><th>Ж</th><th>У</th></tr></thead>' +
            '<tbody>' + menuRows +
              '<tr class="row-total"><td colspan="2">' + escHtml(total.label) + '</td><td>' + escHtml(total.kcal) + '</td><td>' + escHtml(total.total) + '</td><td>' + escHtml(total.protein) + '</td><td>' + escHtml(total.fat) + '</td><td>' + escHtml(total.carb) + '</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
        '<p class="muted">' + escHtml(n.menuFoot) + '</p>' +
      '</div>' +

      '<div class="panel-block">' +
        '<h3>Замены продуктов</h3>' +
        '<div class="swaps">' + swapsHtml + '</div>' +
      '</div>' +

      '<details class="fold" open>' +
        '<summary>Добавки</summary>' +
        '<div class="table-wrap">' +
          '<table>' +
            '<thead><tr><th>Добавка</th><th>Доза</th><th>Когда</th><th>Зачем</th></tr></thead>' +
            '<tbody>' + supplementsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
        '<p class="muted">' + escHtml(n.supplementsNote) + '</p>' +
      '</details>' +

      '<details class="fold">' +
        '<summary>Альтернативы ужину</summary>' +
        '<p class="muted">' + escHtml(n.dinnerNote) + '</p>' +
        '<div class="table-wrap">' +
          '<table>' +
            '<thead><tr><th>Вариант</th><th>Порция</th><th>Ккал</th><th>Белок</th><th>Жиры</th><th>Комментарий</th></tr></thead>' +
            '<tbody>' + dinnerHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</details>' +

      '<div class="callout"><strong>' + escHtml(n.calloutTitle) + '</strong> ' + escHtml(n.calloutText) + '</div>';
  }

  function renderSleepHtml(s) {
    s = s || {};
    var cards = Array.isArray(s.cards) ? s.cards : [];
    var rows = Array.isArray(s.rows) ? s.rows : [];

    var cardsHtml = cards.map(function (card) {
      return '<article class="sleep-card">' +
        '<span class="sleep-card__k">' + escHtml(card.k) + '</span>' +
        '<h3>' + escHtml(card.title) + '</h3>' +
        '<p>' + escHtml(card.text) + '</p>' +
      '</article>';
    }).join('');

    var rowsHtml = rows.map(function (row) {
      return '<tr>' +
        '<td>' + escHtml(row[0]) + '</td>' +
        '<td>' + escHtml(row[1]) + '</td>' +
        '<td>' + escHtml(row[2]) + '</td>' +
      '</tr>';
    }).join('');

    return '<div class="program__intro">' +
        '<div class="program__intro-head">' +
          '<div>' +
            '<p class="eyebrow">Вкладка 03</p>' +
            '<h2>Сон и восстановление</h2>' +
          '</div>' +
          '<button class="edit-btn" type="button" data-edit-program="sleep"><span aria-hidden="true">✎</span> Редактировать</button>' +
        '</div>' +
        '<p class="section-lead">' + escHtml(s.lead) + '</p>' +
      '</div>' +

      '<div class="sleep-grid">' + cardsHtml + '</div>' +

      '<div class="panel-block">' +
        '<h3>Сон и тренировки</h3>' +
        '<div class="table-wrap">' +
          '<table>' +
            '<thead><tr><th>Сон</th><th>Что делать с тренировкой</th><th>Восстановление</th></tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>' +

      '<div class="callout"><strong>' + escHtml(s.calloutTitle) + '</strong> ' + escHtml(s.calloutText) + '</div>';
  }

  /* =========================================================
     Программы: хранилище, PDF, переключение
     ========================================================= */

  var PROGRAMS_KEY = 'bp.programs.v1';
  var PDF_DB_NAME = 'bateman-protocol-programs';
  var PDF_STORE_NAME = 'pdfs';
  var MAX_PDF_SIZE = 40 * 1024 * 1024;
  var DEFAULT_PROGRAM_ID = 'bateman-default';

  function makeDefaultProgram() {
    var now = Date.now();
    return {
      id: DEFAULT_PROGRAM_ID,
      name: 'Bateman Protocol · 6 месяцев',
      kind: 'builtin',
      createdAt: now,
      updatedAt: now,
      data: deepClone(DEFAULT_PROGRAM_DATA)
    };
  }

  function normalizeLoadedProgram(p) {
    if (!p || typeof p !== 'object' || !p.id) return null;
    var now = Date.now();
    if (p.kind === 'pdf') {
      var pdf = p.pdf && typeof p.pdf === 'object' ? p.pdf : {};
      return {
        id: String(p.id),
        name: String(p.name || 'PDF-программа'),
        kind: 'pdf',
        createdAt: Number(p.createdAt) || now,
        updatedAt: Number(p.updatedAt) || now,
        pdf: {
          fileName: String(pdf.fileName || 'program.pdf'),
          size: Number(pdf.size) || 0,
          mime: 'application/pdf'
        }
      };
    }
    var defaults = deepClone(DEFAULT_PROGRAM_DATA);
    var incoming = p.data && typeof p.data === 'object' ? p.data : {};
    return {
      id: String(p.id),
      name: String(p.name || 'Без названия'),
      kind: p.kind === 'builtin' || p.id === DEFAULT_PROGRAM_ID ? 'builtin' : 'custom',
      createdAt: Number(p.createdAt) || now,
      updatedAt: Number(p.updatedAt) || now,
      data: {
        training: Object.assign({}, defaults.training, incoming.training || {}),
        nutrition: Object.assign({}, defaults.nutrition, incoming.nutrition || {}),
        sleep: Object.assign({}, defaults.sleep, incoming.sleep || {})
      }
    };
  }

  function readProgramStore() {
    try {
      var raw = localStorage.getItem(PROGRAMS_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.programs) || !parsed.programs.length) return null;
      var programs = parsed.programs.map(normalizeLoadedProgram).filter(Boolean);
      if (!programs.length) return null;
      var activeId = programs.some(function (p) { return p.id === parsed.activeId; }) ? parsed.activeId : programs[0].id;
      return { version: 1, activeId: activeId, programs: programs };
    } catch (e) {
      return null;
    }
  }

  var programStore = null;

  function persistPrograms() {
    try {
      localStorage.setItem(PROGRAMS_KEY, JSON.stringify(programStore));
      return true;
    } catch (e) {
      return false;
    }
  }

  function findProgram(id) {
    if (!programStore) return null;
    for (var i = 0; i < programStore.programs.length; i++) {
      if (programStore.programs[i].id === id) return programStore.programs[i];
    }
    return null;
  }

  function getActiveProgram() {
    if (!programStore || !programStore.programs.length) return null;
    var active = findProgram(programStore.activeId);
    if (!active) {
      active = programStore.programs[0];
      programStore.activeId = active.id;
    }
    return active;
  }

  function initProgramStore() {
    var loaded = readProgramStore();
    if (loaded) {
      programStore = loaded;
      return;
    }
    var def = makeDefaultProgram();
    programStore = { version: 1, activeId: def.id, programs: [def] };
    persistPrograms();
  }

  /* ---------- IndexedDB для PDF ---------- */

  var memoryPdfBlobs = Object.create(null);

  function openPdfDb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB недоступен'));
        return;
      }
      var request;
      try {
        request = window.indexedDB.open(PDF_DB_NAME, 1);
      } catch (e) {
        reject(e);
        return;
      }
      request.onupgradeneeded = function () {
        var db = request.result;
        if (!db.objectStoreNames.contains(PDF_STORE_NAME)) db.createObjectStore(PDF_STORE_NAME);
      };
      request.onsuccess = function () { resolve(request.result); };
      request.onerror = function () { reject(request.error || new Error('Ошибка открытия базы')); };
      request.onblocked = function () { reject(new Error('База заблокирована')); };
    });
  }

  function idbPutPdf(id, blob) {
    return openPdfDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(PDF_STORE_NAME, 'readwrite');
        tx.objectStore(PDF_STORE_NAME).put(blob, id);
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); reject(tx.error || new Error('Ошибка сохранения PDF')); };
        tx.onabort = function () { db.close(); reject(tx.error || new Error('Сохранение PDF отменено')); };
      });
    });
  }

  function idbGetPdf(id) {
    return openPdfDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(PDF_STORE_NAME, 'readonly');
        var request = tx.objectStore(PDF_STORE_NAME).get(id);
        var result = null;
        request.onsuccess = function () { result = request.result || null; };
        request.onerror = function () { reject(request.error || new Error('Ошибка чтения PDF')); };
        tx.oncomplete = function () { db.close(); resolve(result); };
        tx.onerror = function () { db.close(); reject(tx.error || new Error('Ошибка чтения PDF')); };
        tx.onabort = function () { db.close(); reject(tx.error || new Error('Чтение PDF отменено')); };
      });
    });
  }

  function idbDeletePdf(id) {
    return openPdfDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(PDF_STORE_NAME, 'readwrite');
        tx.objectStore(PDF_STORE_NAME).delete(id);
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); reject(tx.error || new Error('Ошибка удаления PDF')); };
        tx.onabort = function () { db.close(); reject(tx.error || new Error('Удаление PDF отменено')); };
      });
    });
  }

  function storePdfBlob(id, blob) {
    memoryPdfBlobs[id] = blob;
    return idbPutPdf(id, blob).then(function () { return true; }).catch(function () { return false; });
  }

  function loadPdfBlob(id) {
    return idbGetPdf(id).then(function (blob) {
      return blob || memoryPdfBlobs[id] || null;
    }).catch(function () {
      return memoryPdfBlobs[id] || null;
    });
  }

  function removePdfBlob(id) {
    delete memoryPdfBlobs[id];
    idbDeletePdf(id).catch(function () {});
  }

  /* ---------- Вспомогательные функции интерфейса ---------- */

  function formatFileSize(bytes) {
    var value = Number(bytes) || 0;
    if (value < 1024) return value + ' Б';
    if (value < 1024 * 1024) return Math.round(value / 1024) + ' КБ';
    var mb = value / (1024 * 1024);
    return (mb < 10 ? mb.toFixed(1).replace('.', ',') : String(Math.round(mb))) + ' МБ';
  }

  function formatProgramDate(ts) {
    var date = new Date(Number(ts) || Date.now());
    var months = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
    return date.getDate() + ' ' + months[date.getMonth()] + ' ' + date.getFullYear();
  }

  function programKindLabel(program) {
    if (!program) return 'Программа';
    if (program.kind === 'pdf') return 'PDF-программа';
    if (program.kind === 'builtin') return 'Базовый план';
    return 'Своя программа';
  }

  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  var toastHideTimer = null;

  function showToast(message, warn) {
    if (!toastEl) return;
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastHideTimer);
    toastEl.textContent = message;
    toastEl.classList.toggle('toast--warn', !!warn);
    toastEl.hidden = false;
    window.requestAnimationFrame(function () { toastEl.classList.add('is-visible'); });
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
      toastHideTimer = window.setTimeout(function () { toastEl.hidden = true; }, 240);
    }, 3600);
  }

  /* ---------- Отрисовка активной программы ---------- */

  var programEl = document.getElementById('program');
  var programTabsEl = programEl ? programEl.querySelector('.program__tabs') : null;
  var programPanelsEl = programEl ? programEl.querySelector('.program__panels') : null;
  var panelNutritionEl = document.getElementById('panel-nutrition');
  var panelSleepEl = document.getElementById('panel-sleep');
  var programSelectEl = document.getElementById('programSelect');
  var programModeEl = document.getElementById('programMode');
  var programPdfEl = document.getElementById('programPdf');
  var pdfFrameWrapEl = document.getElementById('pdfFrameWrap');
  var pdfNameEl = document.getElementById('pdfProgramName');
  var pdfMetaEl = document.getElementById('pdfProgramMeta');
  var pdfOpenLinkEl = document.getElementById('pdfOpenLink');
  var pdfDownloadLinkEl = document.getElementById('pdfDownloadLink');

  var pdfObjectUrl = null;
  var pdfRenderToken = 0;

  function syncProgramBar() {
    if (!programStore) return;
    var active = getActiveProgram();
    if (programSelectEl) {
      programSelectEl.innerHTML = programStore.programs.map(function (p) {
        return '<option value="' + escHtml(p.id) + '"' + (active && p.id === active.id ? ' selected' : '') + '>' + escHtml(p.name) + '</option>';
      }).join('');
      if (active) programSelectEl.value = active.id;
    }
    if (programModeEl && active) {
      programModeEl.textContent = programKindLabel(active);
      programModeEl.classList.toggle('program__mode--pdf', active.kind === 'pdf');
    }
  }

  function teardownPdfViewer() {
    pdfRenderToken++;
    if (pdfObjectUrl) {
      try { URL.revokeObjectURL(pdfObjectUrl); } catch (e) {}
      pdfObjectUrl = null;
    }
    if (pdfOpenLinkEl) {
      pdfOpenLinkEl.hidden = true;
      pdfOpenLinkEl.removeAttribute('href');
    }
    if (pdfDownloadLinkEl) {
      pdfDownloadLinkEl.hidden = true;
      pdfDownloadLinkEl.removeAttribute('href');
      pdfDownloadLinkEl.removeAttribute('download');
    }
    if (pdfFrameWrapEl) pdfFrameWrapEl.innerHTML = '<div class="pdf-loading">Загружаем PDF…</div>';
  }

  function showPdfMissingState() {
    if (pdfOpenLinkEl) pdfOpenLinkEl.hidden = true;
    if (pdfDownloadLinkEl) pdfDownloadLinkEl.hidden = true;
    if (!pdfFrameWrapEl) return;
    pdfFrameWrapEl.innerHTML = '<div class="pdf-empty"><strong>PDF-файл не найден в хранилище браузера</strong><p>Возможно, данные браузера были очищены. Создайте программу заново и загрузите PDF ещё раз — остальные программы останутся на месте.</p><button class="btn btn--small" type="button" data-pdf-recreate>Создать программу с нуля</button></div>';
  }

  function renderPdfPanel(program) {
    teardownPdfViewer();
    var token = pdfRenderToken;
    if (pdfNameEl) pdfNameEl.textContent = program.name;
    if (pdfMetaEl) {
      var meta = '';
      if (program.pdf) {
        meta = program.pdf.fileName + (program.pdf.size ? ' · ' + formatFileSize(program.pdf.size) : '');
      }
      pdfMetaEl.textContent = meta ? meta + ' · PDF-программа' : 'PDF-программа';
    }

    loadPdfBlob(program.id).then(function (blob) {
      if (token !== pdfRenderToken) return;
      var current = getActiveProgram();
      if (!current || current.id !== program.id) return;
      if (!blob) {
        showPdfMissingState();
        return;
      }
      if (blob.type !== 'application/pdf') blob = new Blob([blob], { type: 'application/pdf' });
      var url = URL.createObjectURL(blob);
      pdfObjectUrl = url;
      if (pdfFrameWrapEl) {
        pdfFrameWrapEl.innerHTML = '';
        var frame = document.createElement('iframe');
        frame.className = 'pdf-frame';
        frame.title = 'PDF-программа «' + program.name + '»';
        frame.src = url + '#view=FitH';
        pdfFrameWrapEl.appendChild(frame);
      }
      var fileName = program.pdf && program.pdf.fileName ? program.pdf.fileName : 'program.pdf';
      if (pdfOpenLinkEl) {
        pdfOpenLinkEl.href = url;
        pdfOpenLinkEl.hidden = false;
      }
      if (pdfDownloadLinkEl) {
        pdfDownloadLinkEl.href = url;
        pdfDownloadLinkEl.setAttribute('download', fileName);
        pdfDownloadLinkEl.hidden = false;
      }
    }).catch(function () {
      if (token === pdfRenderToken) showPdfMissingState();
    });
  }

  function renderActiveProgram() {
    if (!programEl || !programStore) return;
    var active = getActiveProgram();
    if (!active) return;
    syncProgramBar();

    if (active.kind === 'pdf') {
      programEl.classList.add('program--pdf');
      if (programTabsEl) programTabsEl.hidden = true;
      if (programPanelsEl) programPanelsEl.hidden = true;
      if (programPdfEl) programPdfEl.hidden = false;
      renderPdfPanel(active);
      return;
    }

    programEl.classList.remove('program--pdf');
    if (programTabsEl) programTabsEl.hidden = false;
    if (programPanelsEl) programPanelsEl.hidden = false;
    if (programPdfEl) programPdfEl.hidden = true;
    teardownPdfViewer();
    applyTrainingData(active.data.training);
    if (programBridge) programBridge.render();
    if (panelNutritionEl) panelNutritionEl.innerHTML = renderNutritionHtml(active.data.nutrition);
    if (panelSleepEl) panelSleepEl.innerHTML = renderSleepHtml(active.data.sleep);
  }

  function switchProgram(id, options) {
    var target = findProgram(id);
    if (!target || !programStore) return;
    var changed = programStore.activeId !== id;
    programStore.activeId = id;
    var saved = persistPrograms();
    renderActiveProgram();
    if (options && options.silent) return;
    if (!saved) showToast('Программа открыта, но выбор не удалось сохранить в браузере', true);
    else if (changed) showToast('Активна программа «' + target.name + '»');
  }

  if (programSelectEl) {
    programSelectEl.addEventListener('change', function () {
      switchProgram(programSelectEl.value);
    });
  }

  /* =========================================================
     Редактор программ и загрузка PDF
     ========================================================= */

  var editModalEl = document.getElementById('editModal');
  var editDialogEl = editModalEl ? editModalEl.querySelector('.modal__dialog') : null;
  var editBodyEl = document.getElementById('editModalBody');
  var editTitleEl = document.getElementById('editModalTitle');
  var editKickerEl = document.getElementById('editModalKicker');
  var editBackBtnEl = document.getElementById('editModalBack');
  var editCloseBtnEl = document.getElementById('editModalClose');
  var editBackdropEl = editModalEl ? editModalEl.querySelector('[data-edit-close]') : null;

  var editView = null;
  var pendingEditTab = 'training';
  var editorDraft = null;
  var editorTab = 'training';
  var editorWorkout = 'A';
  var editorDirty = false;
  var editorError = '';
  var createState = { name: '', file: null, error: '' };
  var confirmState = null;
  var pendingDeleteId = null;
  var editTriggerEl = null;
  var editCloseTimerId = null;
  var creationBusy = false;

  var EDIT_TABLES = {
    menu: {
      base: 'data.nutrition.menu',
      addLabel: 'Добавить приём пищи',
      cols: [
        { key: 'meal', label: 'Приём' },
        { key: 'time', label: 'Время' },
        { key: 'composition', label: 'Состав', area: true, wide: true },
        { key: 'kcal', label: 'Ккал' },
        { key: 'protein', label: 'Б' },
        { key: 'fat', label: 'Ж' },
        { key: 'carb', label: 'У' }
      ]
    },
    supplements: {
      base: 'data.nutrition.supplements',
      addLabel: 'Добавить добавку',
      cols: [
        { key: 0, label: 'Добавка' },
        { key: 1, label: 'Доза' },
        { key: 2, label: 'Когда' },
        { key: 3, label: 'Зачем' }
      ]
    },
    dinner: {
      base: 'data.nutrition.dinner',
      addLabel: 'Добавить вариант',
      cols: [
        { key: 0, label: 'Вариант' },
        { key: 1, label: 'Порция' },
        { key: 2, label: 'Ккал' },
        { key: 3, label: 'Белок' },
        { key: 4, label: 'Жиры' },
        { key: 5, label: 'Комментарий', area: true, wide: true }
      ]
    },
    sleepRows: {
      base: 'data.sleep.rows',
      addLabel: 'Добавить строку',
      cols: [
        { key: 0, label: 'Сон' },
        { key: 1, label: 'Что делать с тренировкой' },
        { key: 2, label: 'Восстановление' }
      ]
    }
  };

  function lockEditPage(lock) {
    if (!lock) {
      document.body.classList.remove('modal-open');
      ['main', '.topbar', '.sidebar', '.progress'].forEach(function (selector) {
        var el = document.querySelector(selector);
        if (el) el.removeAttribute('inert');
      });
      return;
    }
    document.body.classList.add('modal-open');
    [document.querySelector('main'), document.querySelector('.topbar'), document.querySelector('.sidebar'), document.querySelector('.progress')].forEach(function (el) {
      if (el) el.setAttribute('inert', '');
    });
  }

  function setEditHead(kicker, title, showBack) {
    if (editKickerEl) editKickerEl.textContent = kicker;
    if (editTitleEl) editTitleEl.textContent = title;
    if (editBackBtnEl) editBackBtnEl.hidden = !showBack;
  }

  function focusEditTitle(delay) {
    if (!editTitleEl) return;
    window.setTimeout(function () {
      if (!editModalEl || !editModalEl.classList.contains('is-open')) return;
      editTitleEl.setAttribute('tabindex', '-1');
      try { editTitleEl.focus({ preventScroll: true }); }
      catch (e) { editTitleEl.focus(); }
    }, delay || 0);
  }

  function formatWeeksText(weeks) {
    var nums = (Array.isArray(weeks) ? weeks : []).slice().sort(function (a, b) { return a - b; });
    if (!nums.length) return '';
    var parts = [];
    var start = nums[0];
    var prev = nums[0];
    for (var i = 1; i < nums.length; i++) {
      if (nums[i] === prev + 1) {
        prev = nums[i];
      } else {
        parts.push(start === prev ? String(start) : start + '–' + prev);
        start = prev = nums[i];
      }
    }
    parts.push(start === prev ? String(start) : start + '–' + prev);
    return parts.join(', ');
  }

  function fieldHtml(label, bind, value, options) {
    options = options || {};
    var hint = options.hint ? '<span class="field__hint">' + escHtml(options.hint) + '</span>' : '';
    var placeholder = options.placeholder ? ' placeholder="' + escHtml(options.placeholder) + '"' : '';
    var wrapClass = 'field' + (options.wide ? ' field--wide' : '');
    if (options.textarea) {
      return '<label class="' + wrapClass + '"><span class="field__label">' + escHtml(label) + '</span>' +
        '<textarea class="field__input field__textarea" data-bind="' + escHtml(bind) + '" rows="' + (options.rows || 2) + '"' + placeholder + '>' + escHtml(value) + '</textarea>' + hint + '</label>';
    }
    return '<label class="' + wrapClass + '"><span class="field__label">' + escHtml(label) + '</span>' +
      '<input class="field__input" type="text" data-bind="' + escHtml(bind) + '" value="' + escHtml(value) + '"' + placeholder + ' autocomplete="off">' + hint + '</label>';
  }

  function selectFieldHtml(label, bind, value, options, rerender) {
    var opts = (options || []).map(function (opt) {
      var selected = String(opt.value) === String(value) ? ' selected' : '';
      return '<option value="' + escHtml(opt.value) + '"' + selected + '>' + escHtml(opt.label) + '</option>';
    }).join('');
    return '<label class="field"><span class="field__label">' + escHtml(label) + '</span>' +
      '<select class="field__input" data-bind="' + escHtml(bind) + '"' + (rerender ? ' data-rerender="true"' : '') + '>' + opts + '</select></label>';
  }

  function rowRemoveBtn(kind, index, label) {
    return '<button class="icon-x icon-x--small" type="button" data-remove-row="' + kind + '|' + index + '" aria-label="' + escHtml(label || 'Удалить строку') + '">✕</button>';
  }

  function getEditTableArray(kind) {
    if (!editorDraft || !editorDraft.data) return [];
    if (kind === 'sleepRows') {
      if (!editorDraft.data.sleep) editorDraft.data.sleep = {};
      if (!Array.isArray(editorDraft.data.sleep.rows)) editorDraft.data.sleep.rows = [];
      return editorDraft.data.sleep.rows;
    }
    if (!editorDraft.data.nutrition) editorDraft.data.nutrition = {};
    if (!Array.isArray(editorDraft.data.nutrition[kind])) editorDraft.data.nutrition[kind] = [];
    return editorDraft.data.nutrition[kind];
  }

  function buildEditTable(kind) {
    var cfg = EDIT_TABLES[kind];
    if (!cfg) return '';
    var rows = getEditTableArray(kind);
    var head = cfg.cols.map(function (col) {
      return '<th scope="col">' + escHtml(col.label) + '</th>';
    }).join('') + '<th scope="col"><span class="visually-hidden">Удалить</span></th>';
    var body = rows.map(function (row, rowIndex) {
      var cells = cfg.cols.map(function (col) {
        var value = row != null ? row[col.key] : '';
        var bind = cfg.base + '.' + rowIndex + '.' + col.key;
        var cls = 'edit-cell' + (col.area ? ' edit-cell--area' : '') + (col.wide ? ' edit-cell--wide' : '');
        if (col.area) {
          return '<td><textarea class="' + cls + '" data-bind="' + escHtml(bind) + '" rows="2">' + escHtml(value) + '</textarea></td>';
        }
        return '<td><input class="' + cls + '" type="text" data-bind="' + escHtml(bind) + '" value="' + escHtml(value) + '" autocomplete="off"></td>';
      }).join('');
      return '<tr>' + cells + '<td>' + rowRemoveBtn(kind, rowIndex, 'Удалить строку ' + (rowIndex + 1)) + '</td></tr>';
    }).join('');
    if (!rows.length) {
      body = '<tr><td colspan="' + (cfg.cols.length + 1) + '" class="edit-table__empty">Строк пока нет — добавьте первую.</td></tr>';
    }
    return '<div class="edit-table-wrap"><table class="edit-table"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table></div>' +
      '<button class="btn btn--ghost btn--small" type="button" data-add-row="' + kind + '">＋ ' + escHtml(cfg.addLabel) + '</button>';
  }

  function buildStartHtml() {
    var active = getActiveProgram();
    var actionDescEdit = active.kind === 'pdf'
      ? 'Изменить название PDF-программы или загрузить другой PDF вместо неё'
      : 'Вручную изменить месяцы, дни тренировок, упражнения, подходы и повторы, отдых, питание и сон';

    var items = programStore.programs.map(function (p) {
      var isActive = p.id === active.id;
      var isConfirm = pendingDeleteId === p.id;
      var meta = '<span class="badge' + (p.kind === 'pdf' ? ' badge--accent' : '') + '">' + escHtml(programKindLabel(p)) + '</span>' +
        '<span>обновлена ' + escHtml(formatProgramDate(p.updatedAt)) + '</span>' +
        (p.kind === 'pdf' && p.pdf ? '<span>· ' + escHtml(p.pdf.fileName) + '</span>' : '');
      var actions = '';
      if (isActive) actions += '<span class="saved-program__active">Активна</span>';
      else actions += '<button class="btn btn--ghost btn--small" type="button" data-program-switch="' + escHtml(p.id) + '">Выбрать</button>';
      if (programStore.programs.length > 1) {
        actions += '<button class="icon-x" type="button" data-program-delete="' + escHtml(p.id) + '" aria-label="Удалить программу ' + escHtml(p.name) + '">✕</button>';
      }
      var confirm = isConfirm
        ? '<div class="saved-program__confirm"><span>Удалить программу «' + escHtml(p.name) + '»?</span>' +
          '<button class="btn btn--small btn--danger" type="button" data-program-delete-confirm="' + escHtml(p.id) + '">Удалить</button>' +
          '<button class="btn btn--ghost btn--small" type="button" data-program-delete-cancel>Отмена</button></div>'
        : '';
      return '<li class="saved-program' + (isActive ? ' is-active' : '') + '">' +
        '<div class="saved-program__main"><span class="saved-program__name">' + escHtml(p.name) + '</span><span class="saved-program__meta">' + meta + '</span></div>' +
        '<div class="saved-program__actions">' + actions + '</div>' + confirm + '</li>';
    }).join('');

    var restore = programStore.programs.some(function (p) { return p.id === DEFAULT_PROGRAM_ID; }) ? '' :
      '<div class="program-restore"><button class="btn btn--ghost btn--small" type="button" data-program-restore-default>Вернуть стандартный план</button><span class="muted">Добавит исходную 6-месячную программу в список.</span></div>';

    return '<p class="section-lead edit-start__lead">Текущая программа: <strong>' + escHtml(active.name) + '</strong>. Выберите действие или переключитесь на другую сохранённую программу.</p>' +
      '<div class="edit-actions">' +
        '<button class="edit-action" type="button" data-edit-action="edit"><span class="edit-action__k">01</span><span class="edit-action__t">Редактировать программу</span><span class="edit-action__d">' + escHtml(actionDescEdit) + '</span></button>' +
        '<button class="edit-action edit-action--accent" type="button" data-edit-action="create"><span class="edit-action__k">02</span><span class="edit-action__t">Создать программу с нуля</span><span class="edit-action__d">Загрузить готовую программу в PDF и сохранить её в браузере</span></button>' +
      '</div>' +
      '<div class="saved-programs"><div class="saved-programs__head"><h3>Сохранённые программы</h3><span class="badge">' + programStore.programs.length + '</span></div>' +
        '<ul class="saved-programs__list">' + items + '</ul>' + restore +
      '</div>';
  }

  function buildEditorMetaHtml() {
    return '<div class="editor-meta">' +
      fieldHtml('Название программы', 'name', editorDraft.name, { placeholder: 'Например, Моя программа' }) +
      '<button class="btn btn--small" type="button" data-editor-save>Сохранить</button>' +
    '</div>';
  }

  function buildPdfEditorHtml() {
    var active = getActiveProgram();
    var p = active && active.pdf ? active.pdf : {};
    return buildEditorMetaHtml() +
      '<div class="pdf-info">' +
        '<div class="pdf-info__file"><span class="pdf-info__icon">PDF</span><div>' +
          '<div class="pdf-info__name">' + escHtml(p.fileName || 'PDF-файл') + '</div>' +
          '<div class="pdf-info__meta">' + escHtml(formatFileSize(p.size)) + (active && active.updatedAt ? ' · обновлена ' + escHtml(formatProgramDate(active.updatedAt)) : '') + '</div>' +
        '</div></div>' +
        '<p>Содержимое PDF-файла не редактируется на сайте. Здесь можно изменить название программы или загрузить другой PDF — при загрузке сайт спросит, удалять ли старую программу.</p>' +
        '<div><button class="btn btn--ghost btn--small" type="button" data-pdf-replace>Загрузить другой PDF…</button></div>' +
      '</div>' +
      '<div class="editor-footer"><button class="btn btn--ghost" type="button" data-editor-cancel>Отмена</button><button class="btn" type="button" data-editor-save>Сохранить изменения</button></div>';
  }

  function buildTrainingPane() {
    var training = editorDraft.data.training || (editorDraft.data.training = {});
    if (!Array.isArray(training.months)) training.months = [];
    if (!Array.isArray(training.schedule)) training.schedule = [];
    if (!training.workoutInfo) training.workoutInfo = {};
    if (!training.workouts) training.workouts = {};

    var monthsHtml = training.months.map(function (month, index) {
      var weeksText = month._weeksText != null ? month._weeksText : formatWeeksText(month.weeks);
      return '<div class="edit-item">' +
        '<div class="edit-item__head"><span class="edit-item__num">Месяц ' + (index + 1) + '</span>' +
          '<button class="icon-x icon-x--small" type="button" data-remove-month="' + index + '" aria-label="Удалить месяц ' + (index + 1) + '"' + (training.months.length <= 1 ? ' disabled' : '') + '>✕</button></div>' +
        '<div class="edit-grid edit-grid--3">' +
          fieldHtml('Название месяца', 'data.training.months.' + index + '.title', month.title) +
          '<label class="field"><span class="field__label">Недели месяца</span><input class="field__input" type="text" data-month-weeks="' + index + '" value="' + escHtml(weeksText) + '" placeholder="1–4 или 1, 2, 3, 4" autocomplete="off"><span class="field__hint">Через запятую или диапазон: 1–4</span></label>' +
          fieldHtml('Ориентир по весу', 'data.training.months.' + index + '.weight', month.weight) +
        '</div>' +
        '<div class="edit-grid edit-grid--push">' +
          fieldHtml('Фокус месяца', 'data.training.months.' + index + '.focus', month.focus, { textarea: true, rows: 2 }) +
        '</div>' +
      '</div>';
    }).join('');

    var daysHtml = training.schedule.map(function (day, index) {
      var isTraining = day.kind === 'training';
      var fields = fieldHtml('День недели', 'data.training.schedule.' + index + '.day', day.day) +
        selectFieldHtml('Тип дня', 'data.training.schedule.' + index + '.kind', day.kind || 'rest', [
          { value: 'training', label: 'Тренировка' },
          { value: 'rest', label: 'Отдых' }
        ], true);
      if (isTraining) {
        var workoutOptions = ['A', 'B', 'C'].map(function (key) {
          var wi = training.workoutInfo[key] || {};
          return { value: key, label: 'Тренировка ' + key + (wi.name ? ' · ' + wi.name : '') };
        });
        fields += selectFieldHtml('Тренировка', 'data.training.schedule.' + index + '.workout', day.workout || 'A', workoutOptions, false);
        fields += fieldHtml('Минут', 'data.training.schedule.' + index + '.duration', day.duration != null ? day.duration : '', { placeholder: '60' });
      }
      return '<div class="edit-item">' +
        '<div class="edit-item__head"><span class="edit-item__num">День ' + (index + 1) + (isTraining ? ' · тренировка' : ' · отдых') + '</span>' +
          '<button class="icon-x icon-x--small" type="button" data-remove-day="' + index + '" aria-label="Удалить день ' + (index + 1) + '"' + (training.schedule.length <= 1 ? ' disabled' : '') + '>✕</button></div>' +
        '<div class="edit-grid">' + fields + '</div>' +
        '<div class="edit-grid edit-grid--2 edit-grid--push">' +
          fieldHtml('Заголовок дня', 'data.training.schedule.' + index + '.title', day.title) +
          fieldHtml('Фокус / что делаем', 'data.training.schedule.' + index + '.focus', day.focus) +
        '</div>' +
      '</div>';
    }).join('');

    var workoutKey = ['A', 'B', 'C'].indexOf(editorWorkout) !== -1 ? editorWorkout : 'A';
    var wInfo = training.workoutInfo[workoutKey] || (training.workoutInfo[workoutKey] = { place: '', name: '', duration: '', desc: '' });
    var exercises = training.workouts[workoutKey] || (training.workouts[workoutKey] = []);

    var pillsHtml = ['A', 'B', 'C'].map(function (key) {
      var wi = training.workoutInfo[key] || {};
      return '<button class="editor-pill' + (key === workoutKey ? ' is-active' : '') + '" type="button" data-workout-select="' + key + '" aria-pressed="' + (key === workoutKey ? 'true' : 'false') + '"><strong>' + key + '</strong> · ' + escHtml(wi.name || 'Тренировка') + '</button>';
    }).join('');

    var exercisesHtml = exercises.map(function (exercise, index) {
      var sets = Array.isArray(exercise.sets) ? exercise.sets : [exercise.sets || '', exercise.sets || '', exercise.sets || ''];
      var base = 'data.training.workouts.' + workoutKey + '.' + index;
      return '<div class="edit-exercise">' +
        '<div class="edit-exercise__head"><span class="edit-exercise__title">Упражнение ' + (index + 1) + '</span><span class="edit-item__tools">' +
          '<button class="icon-x icon-x--small" type="button" data-move-exercise="' + index + '" data-dir="-1" aria-label="Переместить упражнение выше"' + (index === 0 ? ' disabled' : '') + '>↑</button>' +
          '<button class="icon-x icon-x--small" type="button" data-move-exercise="' + index + '" data-dir="1" aria-label="Переместить упражнение ниже"' + (index === exercises.length - 1 ? ' disabled' : '') + '>↓</button>' +
          '<button class="icon-x icon-x--small" type="button" data-remove-exercise="' + index + '" aria-label="Удалить упражнение ' + (index + 1) + '"' + (exercises.length <= 1 ? ' disabled' : '') + '>✕</button>' +
        '</span></div>' +
        fieldHtml('Упражнение', base + '.name', exercise.name || '') +
        '<div class="edit-grid edit-grid--4 edit-grid--push">' +
          fieldHtml('Блок 1 · подходы', base + '.sets.0', sets[0] || '', { placeholder: '3×8–12' }) +
          fieldHtml('Блок 2 · подходы', base + '.sets.1', sets[1] || '', { placeholder: '4×8–12' }) +
          fieldHtml('Блок 3 · подходы', base + '.sets.2', sets[2] || '', { placeholder: '4×6–10' }) +
          fieldHtml('Отдых', base + '.rest', exercise.rest || '', { placeholder: '60 с или 2 мин' }) +
        '</div>' +
        '<div class="edit-grid edit-grid--push">' +
          fieldHtml(workoutKey === 'C' ? 'Как усложнять' : 'Техника', base + '.tip', exercise.tip || '', { textarea: true, rows: 2 }) +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="editor-pane">' +
      '<section class="editor-section">' +
        '<div class="editor-section__head"><div><h3>Месяцы</h3><p>Названия, ориентир по весу, фокус и недели, которые входят в месяц.</p></div><button class="btn btn--ghost btn--small" type="button" data-add-month>＋ Добавить месяц</button></div>' +
        '<div class="edit-list">' + monthsHtml + '</div>' +
      '</section>' +
      '<section class="editor-section">' +
        '<div class="editor-section__head"><div><h3>Дни недели</h3><p>Меняйте дни тренировок и отдыха, привязку к тренировке A/B/C, длительность и описание дня.</p></div><button class="btn btn--ghost btn--small" type="button" data-add-day>＋ Добавить день</button></div>' +
        '<div class="edit-list">' + daysHtml + '</div>' +
      '</section>' +
      '<section class="editor-section">' +
        '<div class="editor-section__head"><div><h3>Упражнения и тренировки</h3><p>Выберите тренировку, затем меняйте упражнения, подходы и повторы для каждого блока, отдых и технику.</p></div></div>' +
        '<div class="editor-pills">' + pillsHtml + '</div>' +
        '<div class="edit-item edit-item--workout">' +
          '<div class="edit-item__head"><span class="edit-item__num">Тренировка ' + workoutKey + '</span></div>' +
          '<div class="edit-grid edit-grid--3">' +
            fieldHtml('Место', 'data.training.workoutInfo.' + workoutKey + '.place', wInfo.place, { placeholder: 'Зал или дом' }) +
            fieldHtml('Название тренировки', 'data.training.workoutInfo.' + workoutKey + '.name', wInfo.name) +
            fieldHtml('Длительность', 'data.training.workoutInfo.' + workoutKey + '.duration', wInfo.duration, { placeholder: '60–75 минут' }) +
          '</div>' +
          '<div class="edit-grid edit-grid--push">' +
            fieldHtml('Описание тренировки', 'data.training.workoutInfo.' + workoutKey + '.desc', wInfo.desc, { textarea: true, rows: 2 }) +
          '</div>' +
        '</div>' +
        '<div class="edit-list edit-list--exercises">' + exercisesHtml + '</div>' +
        '<button class="btn btn--ghost btn--small" type="button" data-add-exercise>＋ Добавить упражнение</button>' +
      '</section>' +
    '</div>';
  }

  function buildNutritionPane() {
    var n = editorDraft.data.nutrition || (editorDraft.data.nutrition = {});
    if (!Array.isArray(n.phases)) n.phases = [];
    if (!Array.isArray(n.swaps)) n.swaps = [];
    if (!n.menuTotal) n.menuTotal = {};

    var phasesHtml = n.phases.map(function (phase, index) {
      var base = 'data.nutrition.phases.' + index;
      return '<div class="edit-item">' +
        '<div class="edit-item__head"><span class="edit-item__num">Фаза ' + (index + 1) + '</span>' + rowRemoveBtn('phases', index, 'Удалить фазу ' + (index + 1)) + '</div>' +
        '<div class="edit-grid edit-grid--2">' +
          fieldHtml('Недели', base + '.weeks', phase.weeks) +
          fieldHtml('Название фазы', base + '.title', phase.title) +
          fieldHtml('Калории', base + '.kcal', phase.kcal, { placeholder: '2700–2800' }) +
          fieldHtml('Белки · жиры · углеводы', base + '.meta', phase.meta) +
        '</div>' +
      '</div>';
    }).join('');

    var swapsHtml = n.swaps.map(function (swap, index) {
      var base = 'data.nutrition.swaps.' + index;
      return '<div class="edit-item">' +
        '<div class="edit-item__head"><span class="edit-item__num">Замена ' + (index + 1) + '</span>' + rowRemoveBtn('swaps', index, 'Удалить замену ' + (index + 1)) + '</div>' +
        '<div class="edit-grid edit-grid--2">' +
          fieldHtml('Категория', base + '.key', swap.key) +
          fieldHtml('Продукты', base + '.text', swap.text) +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="editor-pane">' +
      '<section class="editor-section">' +
        '<h3>Вступление</h3>' +
        '<div class="edit-grid edit-grid--push">' +
          fieldHtml('Описание раздела «Питание»', 'data.nutrition.lead', n.lead, { textarea: true, rows: 2 }) +
        '</div>' +
      '</section>' +
      '<section class="editor-section">' +
        '<h3>Фазы калорийности</h3>' +
        '<div class="edit-list">' + phasesHtml + '</div>' +
        '<button class="btn btn--ghost btn--small" type="button" data-add-row="phases">＋ Добавить фазу</button>' +
      '</section>' +
      '<section class="editor-section">' +
        '<h3>Меню на день</h3>' +
        '<div class="edit-grid edit-grid--2">' +
          fieldHtml('Подпись к калорийности (бейдж)', 'data.nutrition.menuBadge', n.menuBadge) +
          fieldHtml('Вводная строка', 'data.nutrition.menuNote', n.menuNote) +
        '</div>' +
        '<div class="edit-table-block">' + buildEditTable('menu') + '</div>' +
        '<div class="edit-subhead">Итоговая строка</div>' +
        '<div class="edit-grid edit-grid--3">' +
          fieldHtml('Подпись', 'data.nutrition.menuTotal.label', n.menuTotal.label) +
          fieldHtml('Калории за день', 'data.nutrition.menuTotal.kcal', n.menuTotal.kcal) +
          fieldHtml('Итоговые калории', 'data.nutrition.menuTotal.total', n.menuTotal.total) +
          fieldHtml('Белки, г', 'data.nutrition.menuTotal.protein', n.menuTotal.protein) +
          fieldHtml('Жиры, г', 'data.nutrition.menuTotal.fat', n.menuTotal.fat) +
          fieldHtml('Углеводы, г', 'data.nutrition.menuTotal.carb', n.menuTotal.carb) +
        '</div>' +
        '<div class="edit-grid edit-grid--push">' +
          fieldHtml('Примечание под таблицей', 'data.nutrition.menuFoot', n.menuFoot, { textarea: true, rows: 2 }) +
        '</div>' +
      '</section>' +
      '<section class="editor-section">' +
        '<h3>Замены продуктов</h3>' +
        '<div class="edit-list">' + swapsHtml + '</div>' +
        '<button class="btn btn--ghost btn--small" type="button" data-add-row="swaps">＋ Добавить категорию замен</button>' +
      '</section>' +
      '<section class="editor-section">' +
        '<h3>Добавки</h3>' +
        '<div class="edit-table-block">' + buildEditTable('supplements') + '</div>' +
        '<div class="edit-grid edit-grid--push">' +
          fieldHtml('Примечание к добавкам', 'data.nutrition.supplementsNote', n.supplementsNote, { textarea: true, rows: 2 }) +
        '</div>' +
      '</section>' +
      '<section class="editor-section">' +
        '<h3>Альтернативы ужину</h3>' +
        '<div class="edit-grid">' +
          fieldHtml('Пояснение', 'data.nutrition.dinnerNote', n.dinnerNote, { textarea: true, rows: 2 }) +
        '</div>' +
        '<div class="edit-table-block">' + buildEditTable('dinner') + '</div>' +
      '</section>' +
      '<section class="editor-section">' +
        '<h3>Важный вывод</h3>' +
        '<div class="edit-grid edit-grid--2">' +
          fieldHtml('Заголовок', 'data.nutrition.calloutTitle', n.calloutTitle) +
          fieldHtml('Текст', 'data.nutrition.calloutText', n.calloutText, { textarea: true, rows: 2 }) +
        '</div>' +
      '</section>' +
    '</div>';
  }

  function buildSleepPane() {
    var s = editorDraft.data.sleep || (editorDraft.data.sleep = {});
    if (!Array.isArray(s.cards)) s.cards = [];

    var cardsHtml = s.cards.map(function (card, index) {
      var base = 'data.sleep.cards.' + index;
      return '<div class="edit-item">' +
        '<div class="edit-item__head"><span class="edit-item__num">Пункт ' + (index + 1) + '</span>' + rowRemoveBtn('sleepCards', index, 'Удалить пункт ' + (index + 1)) + '</div>' +
        '<div class="edit-grid edit-grid--2">' +
          fieldHtml('Номер и тема', base + '.k', card.k) +
          fieldHtml('Заголовок', base + '.title', card.title) +
        '</div>' +
        '<div class="edit-grid edit-grid--push">' +
          fieldHtml('Текст', base + '.text', card.text, { textarea: true, rows: 2 }) +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="editor-pane">' +
      '<section class="editor-section">' +
        '<h3>Вступление</h3>' +
        '<div class="edit-grid">' +
          fieldHtml('Описание раздела «Сон и восстановление»', 'data.sleep.lead', s.lead, { textarea: true, rows: 2 }) +
        '</div>' +
      '</section>' +
      '<section class="editor-section">' +
        '<h3>Правила сна</h3>' +
        '<div class="edit-list">' + cardsHtml + '</div>' +
        '<button class="btn btn--ghost btn--small" type="button" data-add-row="sleepCards">＋ Добавить пункт</button>' +
      '</section>' +
      '<section class="editor-section">' +
        '<h3>Сон и тренировки</h3>' +
        '<div class="edit-table-block">' + buildEditTable('sleepRows') + '</div>' +
      '</section>' +
      '<section class="editor-section">' +
        '<h3>Важный вывод</h3>' +
        '<div class="edit-grid edit-grid--2">' +
          fieldHtml('Заголовок', 'data.sleep.calloutTitle', s.calloutTitle) +
          fieldHtml('Текст', 'data.sleep.calloutText', s.calloutText, { textarea: true, rows: 2 }) +
        '</div>' +
      '</section>' +
    '</div>';
  }

  function buildStandardEditorHtml() {
    var active = getActiveProgram();
    var tabsHtml = [
      { id: 'training', label: 'Тренировки' },
      { id: 'nutrition', label: 'Питание' },
      { id: 'sleep', label: 'Сон' }
    ].map(function (tab) {
      var isActive = editorTab === tab.id;
      return '<button class="editor-tab' + (isActive ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + (isActive ? 'true' : 'false') + '" data-editor-tab="' + tab.id + '">' + tab.label + '</button>';
    }).join('');
    var paneHtml = editorTab === 'nutrition' ? buildNutritionPane() : (editorTab === 'sleep' ? buildSleepPane() : buildTrainingPane());
    var resetRow = editorDraft.kind === 'builtin'
      ? '<div class="editor-reset-row"><p>Это стандартный план. Если изменения нужно отменить, верните исходные значения.</p><button class="btn btn--ghost btn--small" type="button" data-reset-default>Сбросить к стандартному плану</button></div>'
      : '';

    return buildEditorMetaHtml() +
      (editorError ? '<div class="editor-error" role="alert">' + escHtml(editorError) + '</div>' : '') +
      '<div class="editor-tabs" role="tablist" aria-label="Разделы редактора">' + tabsHtml + '</div>' +
      resetRow +
      paneHtml +
      '<div class="editor-footer"><span class="editor-footer__note">Изменения применятся после нажатия «Сохранить изменения».</span>' +
        '<button class="btn btn--ghost" type="button" data-editor-cancel>Отмена</button>' +
        '<button class="btn" type="button" data-editor-save>Сохранить изменения</button></div>';
  }

  function paintEditor(keepScroll) {
    if (!editorDraft || !editBodyEl) return;
    var top = keepScroll && editDialogEl ? editDialogEl.scrollTop : 0;
    editBodyEl.innerHTML = editorDraft.kind === 'pdf' ? buildPdfEditorHtml() : buildStandardEditorHtml();
    if (editDialogEl) editDialogEl.scrollTop = keepScroll ? top : 0;
  }

  function buildCreateHtml() {
    var file = createState.file;
    var uploadClass = 'upload-zone' + (file ? ' has-file' : '');
    var uploadInner = file
      ? '<span class="upload-zone__icon">PDF</span><span class="upload-zone__title">' + escHtml(file.name) + '</span><span class="upload-zone__meta">' + escHtml(formatFileSize(file.size)) + ' · нажмите, чтобы выбрать другой файл</span>'
      : '<span class="upload-zone__icon">＋</span><span class="upload-zone__title">Перетащите PDF сюда или нажмите, чтобы выбрать</span><span class="upload-zone__meta">Готовая программа тренировок, питания или сна в одном PDF-файле</span>';

    return '<p class="section-lead">Укажите название и загрузите готовую программу в PDF. Файл сохранится в этом браузере, а программа появится в списке для переключения.</p>' +
      '<div class="create-form">' +
        '<label class="field"><span class="field__label">Название программы</span>' +
          '<input class="field__input" type="text" data-create-name value="' + escHtml(createState.name) + '" placeholder="Например, Программа на 3 месяца" autocomplete="off">' +
          '<span class="field__hint">Если оставить пустым, возьмём название из имени файла.</span>' +
        '</label>' +
        '<input type="file" accept="application/pdf,.pdf" data-pdf-input hidden aria-label="Выбрать PDF-файл">' +
        '<button class="' + uploadClass + '" type="button" data-pdf-browse aria-label="Выбрать PDF-файл">' + uploadInner + '</button>' +
        '<p class="upload-note">Только PDF · до ' + escHtml(formatFileSize(MAX_PDF_SIZE)) + ' · содержимое файла не изменяется</p>' +
        (createState.error ? '<div class="editor-error" role="alert">' + escHtml(createState.error) + '</div>' : '') +
        '<div class="editor-footer editor-footer--spread">' +
          '<button class="btn btn--ghost" type="button" data-create-cancel>← Назад</button>' +
          '<button class="btn" type="button" data-pdf-submit' + (file ? '' : ' disabled') + '>Загрузить и продолжить →</button>' +
        '</div>' +
      '</div>';
  }

  function buildConfirmHtml() {
    if (!confirmState) return '';
    var file = confirmState.file;
    return '<div class="confirm-card">' +
      '<p class="section-lead">Сейчас активна программа <strong>«' + escHtml(confirmState.oldName) + '»</strong>. Что сделать с ней после загрузки PDF-файла <strong>«' + escHtml(file.name) + '»</strong>?</p>' +
      '<div class="confirm-options">' +
        '<button class="confirm-option confirm-option--danger" type="button" data-confirm-delete-old>' +
          '<span class="confirm-option__t">Удалить старую и создать новую</span>' +
          '<span class="confirm-option__d">Программа «' + escHtml(confirmState.oldName) + '» будет удалена из списка. Новую PDF-программу можно будет заменить или удалить позже.</span>' +
        '</button>' +
        '<button class="confirm-option confirm-option--primary" type="button" data-confirm-keep-old>' +
          '<span class="confirm-option__t">Создать новую без удаления предыдущей</span>' +
          '<span class="confirm-option__d">«' + escHtml(confirmState.oldName) + '» останется в списке. Переключаться между программами можно в любой момент.</span>' +
        '</button>' +
      '</div>' +
      '<div class="confirm-summary"><span class="badge badge--accent">PDF</span><strong>' + escHtml(confirmState.name) + '</strong><span>· ' + escHtml(file.name) + ' · ' + escHtml(formatFileSize(file.size)) + '</span></div>' +
      '<div class="editor-footer editor-footer--spread"><button class="btn btn--ghost" type="button" data-confirm-back>← Назад</button><span class="editor-footer__note">Файл ещё не загружен — выберите один из вариантов выше.</span></div>' +
    '</div>';
  }

  function paintCreateView(keepScroll) {
    if (!editBodyEl) return;
    var top = keepScroll && editDialogEl ? editDialogEl.scrollTop : 0;
    editBodyEl.innerHTML = buildCreateHtml();
    if (editDialogEl) editDialogEl.scrollTop = keepScroll ? top : 0;
  }

  function showStartView() {
    editView = 'start';
    pendingDeleteId = null;
    var active = getActiveProgram();
    setEditHead('Программа · ' + programKindLabel(active), 'Редактирование программы', false);
    if (editBodyEl) editBodyEl.innerHTML = buildStartHtml();
    if (editDialogEl) editDialogEl.scrollTop = 0;
    focusEditTitle(30);
  }

  function refreshStartBody(keepScroll) {
    if (!editBodyEl) return;
    var top = keepScroll && editDialogEl ? editDialogEl.scrollTop : 0;
    editBodyEl.innerHTML = buildStartHtml();
    if (editDialogEl) editDialogEl.scrollTop = keepScroll ? top : 0;
  }

  function showCreateView(resetState, prefillName) {
    editView = 'create';
    if (resetState) createState = { name: prefillName || '', file: null, error: '' };
    setEditHead('Новая программа · PDF', 'Создать программу с нуля', true);
    paintCreateView(false);
    focusEditTitle(30);
  }

  function setByPath(obj, path, value) {
    var parts = String(path).split('.');
    var current = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      if (current == null) return;
      var key = parts[i];
      if (current[key] == null || typeof current[key] !== 'object') {
        current[key] = /^\d+$/.test(parts[i + 1]) ? [] : {};
      }
      current = current[key];
    }
    if (current != null) current[parts[parts.length - 1]] = value;
  }

  function trimDeep(value) {
    if (typeof value === 'string') return value.trim();
    if (Array.isArray(value)) return value.map(trimDeep);
    if (value && typeof value === 'object') {
      var out = {};
      Object.keys(value).forEach(function (key) { out[key] = trimDeep(value[key]); });
      return out;
    }
    return value;
  }

  function getEditableArray(kind) {
    if (!editorDraft || !editorDraft.data) return [];
    if (kind === 'sleepCards' || kind === 'sleepRows') {
      if (!editorDraft.data.sleep) editorDraft.data.sleep = {};
      var sleepKey = kind === 'sleepCards' ? 'cards' : 'rows';
      if (!Array.isArray(editorDraft.data.sleep[sleepKey])) editorDraft.data.sleep[sleepKey] = [];
      return editorDraft.data.sleep[sleepKey];
    }
    if (!editorDraft.data.nutrition) editorDraft.data.nutrition = {};
    if (!Array.isArray(editorDraft.data.nutrition[kind])) editorDraft.data.nutrition[kind] = [];
    return editorDraft.data.nutrition[kind];
  }

  function addEditRow(kind) {
    var arr = getEditableArray(kind);
    if (kind === 'phases') arr.push({ weeks: 'Новые недели', title: 'Новая фаза', kcal: '2500', meta: 'Б 170 · Ж 75 · У 300' });
    else if (kind === 'swaps') arr.push({ key: 'Категория', text: 'Продукты' });
    else if (kind === 'sleepCards') arr.push({ k: pad2(arr.length + 1) + ' · Привычка', title: 'Новый пункт', text: '' });
    else if (kind === 'menu') arr.push({ meal: 'Приём пищи', time: '12:00', composition: '', kcal: '0', protein: '0', fat: '0', carb: '0' });
    else if (kind === 'supplements') arr.push(['Новая добавка', '', '', '']);
    else if (kind === 'dinner') arr.push(['Новый вариант', '100 г', '0', '0', '0', '']);
    else if (kind === 'sleepRows') arr.push(['8 часов', '', '']);
  }

  function parseWeeksInput(text) {
    var raw = String(text == null ? '' : text).trim();
    if (!raw) throw new Error('укажите недели месяца.');
    var tokens = raw.split(/[,;]+/).map(function (part) { return part.trim(); }).filter(Boolean);
    if (!tokens.length) throw new Error('укажите недели месяца.');
    var weeks = [];
    tokens.forEach(function (token) {
      var range = token.match(/^(\d+)\s*[–—-]\s*(\d+)$/);
      if (range) {
        var from = Number(range[1]);
        var to = Number(range[2]);
        if (from < 1 || to < from) throw new Error('диапазон недель должен быть от меньшего числа к большему.');
        if (to - from > 104) throw new Error('слишком большой диапазон недель.');
        for (var n = from; n <= to; n++) weeks.push(n);
      } else if (/^\d+$/.test(token)) {
        var value = Number(token);
        if (value < 1) throw new Error('номера недель должны быть положительными.');
        weeks.push(value);
      } else {
        throw new Error('не удалось разобрать «' + token + '». Пример: 1–4 или 1, 2, 3, 4.');
      }
    });
    weeks.sort(function (a, b) { return a - b; });
    var unique = [];
    weeks.forEach(function (w) { if (unique.indexOf(w) === -1) unique.push(w); });
    if (!unique.length) throw new Error('укажите хотя бы одну неделю.');
    return unique;
  }

  function validateAndNormalizeEditorData() {
    var t = editorDraft.data.training;
    if (!t || !Array.isArray(t.months) || !t.months.length) throw new Error('Добавьте хотя бы один месяц.');
    var seen = {};
    t.months.forEach(function (month, index) {
      var label = 'Месяц ' + (index + 1) + (month.title ? ' («' + month.title + '»)' : '');
      var rawText = month._weeksText != null ? month._weeksText : formatWeeksText(month.weeks);
      var weeks;
      try {
        weeks = parseWeeksInput(rawText);
      } catch (err) {
        throw new Error(label + ': ' + err.message);
      }
      weeks.forEach(function (week) {
        if (seen[week]) throw new Error('Неделя ' + week + ' повторяется в разных месяцах. Каждая неделя должна быть только в одном месяце.');
        seen[week] = true;
      });
      month.weeks = weeks;
      month.num = index + 1;
      delete month._weeksText;
      month.title = String(month.title || '').trim() || ('Месяц ' + (index + 1));
      month.focus = String(month.focus || '').trim();
      month.weight = String(month.weight || '').trim();
    });

    if (!Array.isArray(t.schedule) || !t.schedule.length) throw new Error('Добавьте хотя бы один день недели.');
    t.schedule.forEach(function (day, index) {
      day.day = String(day.day || '').trim() || ('День ' + (index + 1));
      day.kind = day.kind === 'training' ? 'training' : 'rest';
      day.title = String(day.title || '').trim() || (day.kind === 'training' ? 'Тренировка' : 'Отдых');
      day.focus = String(day.focus || '').trim();
      if (day.kind === 'training') {
        if (['A', 'B', 'C'].indexOf(day.workout) === -1) day.workout = 'A';
        day.duration = String(day.duration == null ? '' : day.duration).trim() || (day.workout === 'C' ? '55' : '70');
      } else {
        delete day.workout;
        delete day.duration;
      }
    });

    if (!t.workoutInfo) t.workoutInfo = {};
    if (!t.workouts) t.workouts = {};
    var defaults = DEFAULT_PROGRAM_DATA.training;
    ['A', 'B', 'C'].forEach(function (key) {
      var info = t.workoutInfo[key] || (t.workoutInfo[key] = {});
      var defaultInfo = defaults.workoutInfo[key] || {};
      info.place = String(info.place || '').trim() || defaultInfo.place || 'Зал';
      info.name = String(info.name || '').trim() || defaultInfo.name || ('Тренировка ' + key);
      info.duration = String(info.duration || '').trim() || defaultInfo.duration || '60 минут';
      info.desc = String(info.desc || '').trim();

      var list = Array.isArray(t.workouts[key]) ? t.workouts[key] : [];
      if (!list.length) throw new Error('В тренировке ' + key + ' должно быть хотя бы одно упражнение.');
      list.forEach(function (exercise, index) {
        exercise.name = String(exercise.name || '').trim();
        if (!exercise.name) throw new Error('Тренировка ' + key + ', упражнение ' + (index + 1) + ': укажите название.');
        var sets = Array.isArray(exercise.sets) ? exercise.sets : [exercise.sets || '', exercise.sets || '', exercise.sets || ''];
        sets = [0, 1, 2].map(function (i) { return String(sets[i] == null ? '' : sets[i]).trim(); });
        if (!sets[0]) throw new Error('Тренировка ' + key + ', упражнение «' + exercise.name + '»: укажите подходы и повторы.');
        if (!sets[1]) sets[1] = sets[0];
        if (!sets[2]) sets[2] = sets[1];
        exercise.sets = sets;
        exercise.rest = String(exercise.rest || '').trim() || '60 с';
        exercise.tip = String(exercise.tip || '').trim();
      });
      t.workouts[key] = list;
    });

    var n = editorDraft.data.nutrition || (editorDraft.data.nutrition = {});
    ['phases', 'menu', 'swaps', 'supplements', 'dinner'].forEach(function (key) {
      if (!Array.isArray(n[key])) n[key] = [];
    });
    if (!n.menuTotal || typeof n.menuTotal !== 'object') n.menuTotal = {};

    var s = editorDraft.data.sleep || (editorDraft.data.sleep = {});
    if (!Array.isArray(s.cards)) s.cards = [];
    if (!Array.isArray(s.rows)) s.rows = [];

    return {
      training: t,
      nutrition: trimDeep(n),
      sleep: trimDeep(s)
    };
  }

  function normalizeDraftScheduleDays() {
    if (!editorDraft || !editorDraft.data || !editorDraft.data.training) return;
    var schedule = editorDraft.data.training.schedule || [];
    schedule.forEach(function (day) {
      if (day.kind === 'training') {
        if (['A', 'B', 'C'].indexOf(day.workout) === -1) day.workout = 'A';
        if (day.duration == null || String(day.duration).trim() === '') day.duration = day.workout === 'C' ? '55' : '70';
      }
    });
  }

  function validatePdfFile(file) {
    if (!file) return 'Выберите PDF-файл программы.';
    if (!/\.pdf$/i.test(file.name || '') && file.type !== 'application/pdf') return 'Нужен файл в формате PDF.';
    if (!file.size) return 'Файл пустой — выберите другой PDF.';
    if (file.size > MAX_PDF_SIZE) return 'Файл больше ' + formatFileSize(MAX_PDF_SIZE) + '. Выберите PDF меньшего размера.';
    return '';
  }

  function handlePdfFilePicked(file) {
    if (!file) return;
    var error = validatePdfFile(file);
    if (error) {
      createState.file = null;
      createState.error = error;
    } else {
      createState.file = file;
      createState.error = '';
    }
    if (editView === 'create') paintCreateView(true);
  }

  function openConfirmView() {
    var error = validatePdfFile(createState.file);
    if (error) {
      createState.error = error;
      paintCreateView(true);
      return;
    }
    var active = getActiveProgram();
    if (!active) return;
    var fallbackName = String(createState.file.name || '').replace(/\.pdf$/i, '').trim() || 'Новая программа';
    var name = String(createState.name || '').trim() || fallbackName;
    createState.name = name;
    confirmState = { name: name, file: createState.file, oldId: active.id, oldName: active.name };
    editView = 'confirm';
    setEditHead('Новая программа · подтверждение', 'Удалить старую программу?', true);
    if (editBodyEl) editBodyEl.innerHTML = buildConfirmHtml();
    if (editDialogEl) editDialogEl.scrollTop = 0;
    focusEditTitle(30);
  }

  function finishCreation(deleteOld) {
    if (!confirmState || creationBusy) return;
    creationBusy = true;
    var state = confirmState;
    var now = Date.now();
    var id = 'pdf-' + now.toString(36) + '-' + Math.random().toString(36).slice(2, 7);
    var newProgram = {
      id: id,
      name: state.name,
      kind: 'pdf',
      createdAt: now,
      updatedAt: now,
      pdf: { fileName: state.file.name, size: state.file.size, mime: 'application/pdf' }
    };
    var blob;
    try {
      blob = new Blob([state.file], { type: 'application/pdf' });
    } catch (e) {
      creationBusy = false;
      showToast('Не удалось прочитать PDF-файл. Попробуйте выбрать его ещё раз.', true);
      return;
    }
    storePdfBlob(id, blob).then(function (blobSaved) {
      if (!programStore) {
        creationBusy = false;
        return;
      }
      if (deleteOld) {
        programStore.programs = programStore.programs.filter(function (p) { return p.id !== state.oldId; });
        removePdfBlob(state.oldId);
      }
      programStore.programs.push(newProgram);
      programStore.activeId = id;
      var saved = persistPrograms();
      creationBusy = false;
      confirmState = null;
      createState = { name: '', file: null, error: '' };
      closeEditModal(true);
      renderActiveProgram();
      if (!blobSaved) showToast('PDF создан, но браузер не смог сохранить файл постоянно — после перезагрузки он может пропасть', true);
      else if (!saved) showToast('PDF создан, но список программ не удалось сохранить в браузере', true);
      else showToast(deleteOld ? 'Старая программа удалена, новая PDF-программа создана' : 'PDF-программа создана и добавлена в список');
    });
  }

  function openEditor() {
    var active = getActiveProgram();
    if (!active) return;
    editorDraft = {
      id: active.id,
      kind: active.kind,
      name: active.name,
      data: active.kind === 'pdf' ? null : deepClone(active.data)
    };
    editorDirty = false;
    editorError = '';
    editorWorkout = 'A';
    if (active.kind === 'pdf') editorTab = 'general';
    else if (pendingEditTab === 'nutrition' || pendingEditTab === 'sleep') editorTab = pendingEditTab;
    else editorTab = 'training';
    editView = 'editor';
    setEditHead('Редактор · ' + programKindLabel(active), 'Редактирование программы', true);
    paintEditor(false);
    focusEditTitle(20);
  }

  function saveEditorChanges() {
    if (!editorDraft || !editModalEl) return;
    var active = getActiveProgram();
    if (!active) return;
    var newName = String(editorDraft.name || '').trim() || active.name || 'Без названия';

    if (editorDraft.kind === 'pdf') {
      active.name = newName;
      active.updatedAt = Date.now();
      editorDirty = false;
      var pdfNameSaved = persistPrograms();
      closeEditModal(true);
      renderActiveProgram();
      showToast(pdfNameSaved ? 'Название программы сохранено' : 'Название изменено, но браузер не смог сохранить его постоянно', !pdfNameSaved);
      return;
    }

    var normalized;
    try {
      normalized = validateAndNormalizeEditorData();
    } catch (err) {
      editorError = err.message || 'Проверьте заполнение полей.';
      editorTab = 'training';
      paintEditor(false);
      return;
    }

    editorError = '';
    active.name = newName;
    active.data = normalized;
    active.updatedAt = Date.now();
    editorDirty = false;
    var saved = persistPrograms();
    closeEditModal(true);
    renderActiveProgram();
    showToast(saved ? 'Изменения сохранены' : 'Изменения применены, но браузер не смог сохранить их постоянно', !saved);
  }

  function deleteProgramById(id) {
    if (!programStore || programStore.programs.length <= 1) {
      showToast('Нельзя удалить единственную программу', true);
      return;
    }
    var index = -1;
    programStore.programs.forEach(function (p, i) { if (p.id === id) index = i; });
    if (index === -1) return;
    var wasActive = programStore.activeId === id;
    programStore.programs.splice(index, 1);
    if (wasActive) {
      var next = programStore.programs[Math.min(index, programStore.programs.length - 1)];
      programStore.activeId = next.id;
    }
    removePdfBlob(id);
    var saved = persistPrograms();
    pendingDeleteId = null;
    if (wasActive) renderActiveProgram();
    else syncProgramBar();
    refreshStartBody(true);
    showToast(saved ? 'Программа удалена' : 'Программа удалена, но браузер не смог сохранить изменения', !saved);
  }

  function restoreDefaultProgram() {
    if (!programStore || findProgram(DEFAULT_PROGRAM_ID)) return;
    programStore.programs.push(makeDefaultProgram());
    var saved = persistPrograms();
    refreshStartBody(true);
    showToast(saved ? 'Стандартный план возвращён в список' : 'План добавлен, но браузер не смог сохранить изменения', !saved);
  }

  function openEditModal(startTab) {
    if (!editModalEl || !editBodyEl) return;
    window.clearTimeout(editCloseTimerId);
    pendingEditTab = (startTab === 'nutrition' || startTab === 'sleep' || startTab === 'pdf') ? startTab : 'training';
    editTriggerEl = document.activeElement && typeof document.activeElement.focus === 'function' ? document.activeElement : null;
    editModalEl.hidden = false;
    lockEditPage(true);
    window.requestAnimationFrame(function () {
      if (editModalEl) editModalEl.classList.add('is-open');
    });
    window.setTimeout(function () {
      if (editModalEl && !editModalEl.hidden) editModalEl.classList.add('is-open');
    }, 70);
    showStartView();
  }

  function closeEditModal(force) {
    if (!editModalEl || editModalEl.hidden) return;
    if (!force && editView === 'editor' && editorDirty) {
      if (!window.confirm('Закрыть редактор без сохранения изменений?')) return;
    }
    window.clearTimeout(editCloseTimerId);
    editModalEl.classList.remove('is-open');
    lockEditPage(false);
    editCloseTimerId = window.setTimeout(function () {
      editModalEl.hidden = true;
      if (editBodyEl) editBodyEl.innerHTML = '';
      editView = null;
      editorDraft = null;
      editorDirty = false;
      confirmState = null;
      pendingDeleteId = null;
      creationBusy = false;
      createState = { name: '', file: null, error: '' };
      var target = editTriggerEl && document.contains(editTriggerEl) && editTriggerEl.offsetParent !== null ? editTriggerEl : document.getElementById('programManage');
      if (target && typeof target.focus === 'function') {
        try { target.focus({ preventScroll: true }); }
        catch (e) { target.focus(); }
      }
      editTriggerEl = null;
    }, 280);
  }

  function goBackInEditModal() {
    if (editView === 'editor') {
      if (editorDirty && !window.confirm('Выйти из редактора без сохранения изменений?')) return;
      editorDirty = false;
      showStartView();
    } else if (editView === 'create') {
      showStartView();
    } else if (editView === 'confirm') {
      showCreateView(false);
    } else {
      closeEditModal(false);
    }
  }

  function handleEditorInput(e) {
    var target = e.target;
    if (!target || !target.hasAttribute) return;
    if (editView === 'editor' && editorDraft) {
      if (target.hasAttribute('data-bind')) {
        setByPath(editorDraft, target.getAttribute('data-bind'), target.value);
        editorDirty = true;
      } else if (target.hasAttribute('data-month-weeks')) {
        var index = Number(target.getAttribute('data-month-weeks'));
        var months = editorDraft.data.training.months || [];
        if (months[index]) {
          months[index]._weeksText = target.value;
          editorDirty = true;
        }
      }
    } else if (editView === 'create') {
      if (target.hasAttribute('data-create-name')) createState.name = target.value;
    }
  }

  function handleEditorChange(e) {
    var target = e.target;
    if (!target) return;
    if (target.matches && target.matches('[data-pdf-input]')) {
      handlePdfFilePicked(target.files && target.files[0]);
      target.value = '';
      return;
    }
    if (editView !== 'editor' || !editorDraft || !target.hasAttribute) return;
    if (target.hasAttribute('data-bind')) {
      setByPath(editorDraft, target.getAttribute('data-bind'), target.value);
      editorDirty = true;
      if (target.getAttribute('data-rerender') === 'true') {
        normalizeDraftScheduleDays();
        paintEditor(true);
      }
    }
  }

  function handleEditBodyClick(e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var el;

    el = target.closest('[data-pdf-browse]');
    if (el) {
      e.preventDefault();
      var fileInput = editBodyEl.querySelector('[data-pdf-input]');
      if (fileInput) fileInput.click();
      return;
    }

    el = target.closest('[data-edit-action]');
    if (el && editView === 'start') {
      e.preventDefault();
      if (el.getAttribute('data-edit-action') === 'create') showCreateView(true, '');
      else openEditor();
      return;
    }

    el = target.closest('[data-program-switch]');
    if (el) {
      e.preventDefault();
      var switchId = el.getAttribute('data-program-switch');
      pendingDeleteId = null;
      closeEditModal(true);
      switchProgram(switchId);
      return;
    }

    el = target.closest('[data-program-delete]');
    if (el) {
      e.preventDefault();
      pendingDeleteId = el.getAttribute('data-program-delete');
      refreshStartBody(true);
      return;
    }

    el = target.closest('[data-program-delete-cancel]');
    if (el) {
      e.preventDefault();
      pendingDeleteId = null;
      refreshStartBody(true);
      return;
    }

    el = target.closest('[data-program-delete-confirm]');
    if (el) {
      e.preventDefault();
      deleteProgramById(el.getAttribute('data-program-delete-confirm'));
      return;
    }

    el = target.closest('[data-program-restore-default]');
    if (el) {
      e.preventDefault();
      restoreDefaultProgram();
      return;
    }

    el = target.closest('[data-editor-tab]');
    if (el && editView === 'editor') {
      e.preventDefault();
      editorTab = el.getAttribute('data-editor-tab') || 'training';
      editorError = '';
      paintEditor(false);
      var activeTabButton = editBodyEl.querySelector('[data-editor-tab="' + editorTab + '"]');
      if (activeTabButton && activeTabButton.focus) {
        try { activeTabButton.focus({ preventScroll: true }); } catch (err) {}
      }
      return;
    }

    el = target.closest('[data-workout-select]');
    if (el && editView === 'editor') {
      e.preventDefault();
      editorWorkout = el.getAttribute('data-workout-select') || 'A';
      paintEditor(true);
      var activePill = editBodyEl.querySelector('[data-workout-select="' + editorWorkout + '"]');
      if (activePill && activePill.focus) {
        try { activePill.focus({ preventScroll: true }); } catch (err2) {}
      }
      return;
    }

    el = target.closest('[data-add-month]');
    if (el && editView === 'editor') {
      e.preventDefault();
      var months = editorDraft.data.training.months;
      var maxWeek = 0;
      months.forEach(function (month) {
        (month.weeks || []).forEach(function (week) { if (week > maxWeek) maxWeek = week; });
      });
      months.push({ num: months.length + 1, title: 'Новый месяц', weeks: [maxWeek + 1], focus: '', weight: '', _weeksText: String(maxWeek + 1) });
      editorDirty = true;
      paintEditor(true);
      return;
    }

    el = target.closest('[data-remove-month]');
    if (el && editView === 'editor') {
      e.preventDefault();
      var monthIndex = Number(el.getAttribute('data-remove-month'));
      var monthList = editorDraft.data.training.months;
      if (monthList.length <= 1 || !monthList[monthIndex]) return;
      monthList.splice(monthIndex, 1);
      monthList.forEach(function (month, index) { month.num = index + 1; });
      editorDirty = true;
      paintEditor(true);
      return;
    }

    el = target.closest('[data-add-day]');
    if (el && editView === 'editor') {
      e.preventDefault();
      editorDraft.data.training.schedule.push({ day: 'Новый день', kind: 'rest', title: 'Отдых', focus: '' });
      editorDirty = true;
      paintEditor(true);
      return;
    }

    el = target.closest('[data-remove-day]');
    if (el && editView === 'editor') {
      e.preventDefault();
      var dayIndex = Number(el.getAttribute('data-remove-day'));
      var schedule = editorDraft.data.training.schedule;
      if (schedule.length <= 1 || !schedule[dayIndex]) return;
      schedule.splice(dayIndex, 1);
      editorDirty = true;
      paintEditor(true);
      return;
    }

    el = target.closest('[data-add-exercise]');
    if (el && editView === 'editor') {
      e.preventDefault();
      var workoutKey = editorWorkout;
      var exercises = editorDraft.data.training.workouts[workoutKey] || (editorDraft.data.training.workouts[workoutKey] = []);
      exercises.push({ name: 'Новое упражнение', sets: ['3×8–12', '3×8–12', '3×8–12'], rest: '60 с', tip: '' });
      editorDirty = true;
      paintEditor(true);
      return;
    }

    el = target.closest('[data-remove-exercise]');
    if (el && editView === 'editor') {
      e.preventDefault();
      var exerciseIndex = Number(el.getAttribute('data-remove-exercise'));
      var exerciseList = editorDraft.data.training.workouts[editorWorkout] || [];
      if (exerciseList.length <= 1 || !exerciseList[exerciseIndex]) return;
      exerciseList.splice(exerciseIndex, 1);
      editorDirty = true;
      paintEditor(true);
      return;
    }

    el = target.closest('[data-move-exercise]');
    if (el && editView === 'editor') {
      e.preventDefault();
      var moveIndex = Number(el.getAttribute('data-move-exercise'));
      var direction = Number(el.getAttribute('data-dir')) || 0;
      var moveList = editorDraft.data.training.workouts[editorWorkout] || [];
      var swapIndex = moveIndex + direction;
      if (swapIndex < 0 || swapIndex >= moveList.length) return;
      var temp = moveList[moveIndex];
      moveList[moveIndex] = moveList[swapIndex];
      moveList[swapIndex] = temp;
      editorDirty = true;
      paintEditor(true);
      return;
    }

    el = target.closest('[data-add-row]');
    if (el && editView === 'editor') {
      e.preventDefault();
      addEditRow(el.getAttribute('data-add-row'));
      editorDirty = true;
      paintEditor(true);
      return;
    }

    el = target.closest('[data-remove-row]');
    if (el && editView === 'editor') {
      e.preventDefault();
      var rowParts = String(el.getAttribute('data-remove-row') || '').split('|');
      var rowIndex = Number(rowParts[1]);
      var rowArray = getEditableArray(rowParts[0]);
      if (!rowArray || isNaN(rowIndex) || rowIndex < 0 || rowIndex >= rowArray.length) return;
      rowArray.splice(rowIndex, 1);
      editorDirty = true;
      paintEditor(true);
      return;
    }

    el = target.closest('[data-editor-save]');
    if (el && editView === 'editor') {
      e.preventDefault();
      saveEditorChanges();
      return;
    }

    el = target.closest('[data-editor-cancel]');
    if (el && editView === 'editor') {
      e.preventDefault();
      if (editorDirty && !window.confirm('Выйти из редактора без сохранения изменений?')) return;
      editorDirty = false;
      showStartView();
      return;
    }

    el = target.closest('[data-reset-default]');
    if (el && editView === 'editor' && editorDraft && editorDraft.kind === 'builtin') {
      e.preventDefault();
      if (!window.confirm('Сбросить все изменения к стандартному плану?')) return;
      editorDraft.name = 'Bateman Protocol · 6 месяцев';
      editorDraft.data = deepClone(DEFAULT_PROGRAM_DATA);
      editorDirty = true;
      editorError = '';
      editorTab = 'training';
      editorWorkout = 'A';
      paintEditor(false);
      showToast('Загружен стандартный план. Нажмите «Сохранить изменения».');
      return;
    }

    el = target.closest('[data-pdf-replace]');
    if (el && editView === 'editor') {
      e.preventDefault();
      createState = { name: (editorDraft && editorDraft.name) || '', file: null, error: '' };
      showCreateView(false);
      return;
    }

    el = target.closest('[data-pdf-submit]');
    if (el && editView === 'create') {
      e.preventDefault();
      openConfirmView();
      return;
    }

    el = target.closest('[data-create-cancel]');
    if (el && editView === 'create') {
      e.preventDefault();
      showStartView();
      return;
    }

    el = target.closest('[data-confirm-back]');
    if (el && editView === 'confirm') {
      e.preventDefault();
      showCreateView(false);
      return;
    }

    el = target.closest('[data-confirm-delete-old]');
    if (el && editView === 'confirm') {
      e.preventDefault();
      finishCreation(true);
      return;
    }

    el = target.closest('[data-confirm-keep-old]');
    if (el && editView === 'confirm') {
      e.preventDefault();
      finishCreation(false);
      return;
    }
  }

  function trapEditModalFocus(e) {
    if (!editDialogEl) return;
    var focusable = editDialogEl.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    var list = Array.prototype.filter.call(focusable, function (el) {
      return el.offsetParent !== null && !el.disabled && el.tabIndex >= 0;
    });
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    if (e.shiftKey && (document.activeElement === first || !editDialogEl.contains(document.activeElement))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  if (editBodyEl) {
    editBodyEl.addEventListener('click', handleEditBodyClick);
    editBodyEl.addEventListener('input', handleEditorInput);
    editBodyEl.addEventListener('change', handleEditorChange);
    editBodyEl.addEventListener('dragover', function (e) {
      var zone = e.target && e.target.closest ? e.target.closest('[data-pdf-browse]') : null;
      if (!zone) return;
      e.preventDefault();
      try { if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; } catch (err) {}
      zone.classList.add('is-dragover');
    });
    editBodyEl.addEventListener('dragleave', function (e) {
      var zone = e.target && e.target.closest ? e.target.closest('[data-pdf-browse]') : null;
      if (zone) zone.classList.remove('is-dragover');
    });
    editBodyEl.addEventListener('drop', function (e) {
      var zone = e.target && e.target.closest ? e.target.closest('[data-pdf-browse]') : null;
      if (!zone) return;
      e.preventDefault();
      zone.classList.remove('is-dragover');
      var files = e.dataTransfer && e.dataTransfer.files;
      if (files && files.length) handlePdfFilePicked(files[0]);
    });
  }

  if (editBackBtnEl) editBackBtnEl.addEventListener('click', goBackInEditModal);
  if (editCloseBtnEl) editCloseBtnEl.addEventListener('click', function () { closeEditModal(false); });
  if (editBackdropEl) editBackdropEl.addEventListener('click', function () { closeEditModal(false); });

  document.addEventListener('keydown', function (e) {
    if (!editModalEl || editModalEl.hidden || !editModalEl.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      goBackInEditModal();
      return;
    }
    if (e.key === 'Tab') trapEditModalFocus(e);
  });

  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;

    var recreate = target.closest('[data-pdf-recreate]');
    if (recreate) {
      e.preventDefault();
      openEditModal('training');
      showCreateView(true, '');
      return;
    }

    var editButton = target.closest('[data-edit-program]');
    if (editButton) {
      if (target.closest('#editModal')) return;
      e.preventDefault();
      openEditModal(editButton.getAttribute('data-edit-program') || 'training');
      return;
    }

    var manageButton = target.closest('#programManage');
    if (manageButton) {
      e.preventDefault();
      openEditModal('training');
    }
  });

  initProgramStore();
  renderActiveProgram();
})();
