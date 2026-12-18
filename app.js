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

  function weekBlock(week) {
    if (week <= 9) return 1;
    if (week <= 18) return 2;
    return 3;
  }

  function weekIsDeload(week) {
    return week === 9 || week === 18;
  }

  function weekIsTest(week) {
    return week === 26;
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
    return monthPlan[0];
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
    if (week >= 23) return 'Мини-сушка: −0,3–0,4 кг за неделю. Силовые веса сохраняем, белок не снижаем.';
    if (week >= 14) return 'Набор: +0,3–0,4 кг за неделю. Талия — не больше +1 см в месяц.';
    return 'Набор: +0,25–0,35 кг за неделю. Средний вес важнее одного утреннего замера.';
  }

  function deloadSets(text) {
    return String(text).replace(/^(\d+)/, function (_, n) {
      return String(Math.max(1, Number(n) - 1));
    });
  }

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

    function renderMonths() {
      if (!monthsGrid) return;
      monthsGrid.innerHTML = monthPlan.map(function (month) {
        var block = weekBlock(month.weeks[0]);
        return '<button class="month-card" type="button" data-month="' + month.num + '">' +
          '<span class="month-card__num">' + pad2(month.num) + '</span>' +
          '<span class="month-card__title">' + month.title + '</span>' +
          '<span class="month-card__meta">' + pluralWeeks(month.weeks.length) + ' · ' + blockInfo[block].name + '</span>' +
          '<span class="month-card__foot">' +
            '<span class="month-card__weight">' + month.weight + '</span>' +
            '<span class="badge">' + month.weeks[0] + '–' + month.weeks[month.weeks.length - 1] + '</span>' +
          '</span>' +
        '</button>';
      }).join('');
    }

    function renderWeeks(month) {
      if (!weeksGrid) return;
      weeksGrid.innerHTML = month.weeks.map(function (week) {
        var deload = weekIsDeload(week);
        var test = weekIsTest(week);
        var flag = deload ? '<span class="week-card__flag week-card__flag--rest">Разгрузка</span>' :
          (test ? '<span class="week-card__flag">Тест</span>' : '');
        return '<button class="week-card" type="button" data-week="' + week + '">' +
          '<span class="week-card__label">' + blockInfo[weekBlock(week)].name + ' · Неделя ' + week + ' из 26</span>' +
          '<span class="week-card__num">' + pad2(week) + '</span>' +
          '<span class="week-card__meta">' + weekFocus(week) + '</span>' +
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
        weeksNote.innerHTML = '<strong>Ориентир по весу.</strong> ' + month.weight + ' за месяц. ' +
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
          return '<tr class="is-training" data-day="' + index + '">' +
            '<td class="day-name">' + day.day + '</td>' +
            '<td>' +
              '<button class="day-open" type="button" data-day="' + index + '" aria-label="Открыть тренировку: ' + day.day + ', ' + day.title + '">' +
                '<strong>' + day.title + '</strong>' +
                '<span>' + day.focus + '</span>' +
              '</button>' +
            '</td>' +
            '<td>~' + (day.workout === 'C' ? '55' : '70') + ' минут · ' + (day.workout === 'C' ? 'без железа' : 'зал') + '</td>' +
            '<td class="week-arrow" aria-hidden="true">→</td>' +
          '</tr>';
        }
        return '<tr class="is-rest">' +
          '<td class="day-name">' + day.day + '</td>' +
          '<td class="rest-label">' + day.title + '</td>' +
          '<td>' + day.focus + '</td>' +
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
        '<span class="chip chip--accent">Неделя ' + week + ' из 26</span>' +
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

      var body = workouts[workoutKey].map(function (row, index) {
        var prescription = Array.isArray(row[1]) ? row[1][block - 1] : row[1];
        if (deload) prescription = deloadSets(prescription);

        var tip = row[3] || '';
        var cells = '<td class="num">' + pad2(index + 1) + '</td>' +
          '<td class="exercise">' + row[0] + '<span class="note' + (isHome ? ' note--home' : '') + '">' + tip + '</span></td>' +
          '<td class="sets">' + prescription + '</td>' +
          '<td class="rest"><button type="button" class="rest-btn" data-rest="' + row[2] + '" aria-label="Таймер отдыха: ' + row[2] + '">' + row[2] + '</button></td>';

        if (isHome) cells += '<td class="note-cell">' + tip + '</td>';
        return '<tr>' + cells + '</tr>';
      }).join('');

      return '<div class="table-wrap"><table class="exercise-table">' + head + '<tbody>' + body + '</tbody></table></div>';
    }

    function renderDayBody(day, week) {
      var info = workoutInfo[day.workout];
      var block = weekBlock(week);
      var deload = weekIsDeload(week);
      var chips = '<div class="modal__chips">' +
        '<span class="chip">' + info.place + '</span>' +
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
        '<p class="section-lead">' + info.desc + '</p>' +
        renderExerciseTable(day.workout, block, deload) +
        callout +
        '<p class="modal__day-note">Отдых между подходами можно запустить кнопкой в таблице. Данные тренировки не сохраняются — это статичный план.</p>';
    }

    function openDay(dayIndex) {
      if (activeWeek === null) return;
      var day = weekSchedule[dayIndex];
      if (!day || day.kind !== 'training') return;
      var info = workoutInfo[day.workout];

      setModalHead(info.place + ' · Тренировка ' + day.workout + ' · Неделя ' + activeWeek, info.name, true);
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
            focusTarget = program.querySelector('[data-program-tab].is-active');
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
})();
