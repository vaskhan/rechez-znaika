(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mascot «РечеЗнайка» (SVG) ---------- */
  const mascot = mode => `<svg class="m m-${mode}" viewBox="${mode === 'mini' ? '14 4 172 170' : '0 0 200 210'}" aria-hidden="true">
    <ellipse class="shadow" cx="100" cy="202" rx="52" ry="7" fill="rgba(46,37,70,.13)"/>
    <g class="body-g">
      <path class="arm-l" d="M44 116c-14 2-26 10-28 21 7 4 19-2 30-11z" fill="#F28C6E"/>
      <path d="M100 30c-46 0-80 30-80 70 0 26 14 46 36 58l-8 26 28-16c8 2 16 3 24 3 46 0 80-30 80-71S146 30 100 30z" fill="#FFA587"/>
      <path d="M52 62c12-16 30-22 48-22" fill="none" stroke="#FFC6B2" stroke-width="9" stroke-linecap="round"/>
      <path d="M100 32c-2-14 6-22 16-25-4 9-2 17-8 25z" fill="#8FD3B6"/><path d="M100 32c-6-10-14-13-21-10 4 7 11 10 21 10z" fill="#5FB88E"/>
      <ellipse cx="100" cy="132" rx="44" ry="30" fill="#FFE3D6"/>
      <g class="eyes"><g class="eye-o"><ellipse cx="76" cy="90" rx="17" ry="19" fill="#fff"/><ellipse cx="124" cy="90" rx="17" ry="19" fill="#fff"/>
        <g class="pupils"><circle cx="79" cy="93" r="8.5" fill="#2E2546"/><circle cx="127" cy="93" r="8.5" fill="#2E2546"/><circle cx="82" cy="89" r="3" fill="#fff"/><circle cx="130" cy="89" r="3" fill="#fff"/></g></g>
        <path class="happy" d="M64 96q12-15 24 0M112 96q12-15 24 0" fill="none" stroke="#2E2546" stroke-width="5" stroke-linecap="round"/></g>
      <g fill="none" stroke="#2E2546" stroke-width="3.5"><circle cx="76" cy="90" r="23"/><circle cx="124" cy="90" r="23"/><path d="M97 86q3-5 6 0"/></g>
      <ellipse class="cheek-p" cx="56" cy="120" rx="10" ry="6" fill="#FF7F98" opacity=".5"/><ellipse class="cheek-p" cx="144" cy="120" rx="10" ry="6" fill="#FF7F98" opacity=".5"/>
      <path class="mouth" d="M89 121q11 11 22 0" fill="none" stroke="#2E2546" stroke-width="4" stroke-linecap="round"/>
      <path class="happy" d="M84 118q16 24 32 0z" fill="#C94A30"/>
      <g class="breath" fill="none" stroke="#7FC1F0" stroke-width="4" stroke-linecap="round"><path d="M118 118h14"/><path d="M120 127h18"/><path d="M118 136h12"/></g>
      <g class="book"><path d="M54 146l46-9 46 9v32l-46-9-46 9z" fill="#7FC1F0"/><path d="M59 148l39-7v27l-39 7z" fill="#fff"/><path d="M141 148l-39-7v27l39 7z" fill="#fff"/><path d="M66 154l26-5M66 161l26-5M108 149l26 5M108 156l26 5" stroke="#B8A6F2" stroke-width="2.5"/></g>
      <path class="arm-r" d="M156 116c14 2 26 10 28 21-7 4-19-2-30-11z" fill="#F28C6E"/>
    </g></svg>`;
  $$('[data-mascot]').forEach(el => el.insertAdjacentHTML('afterbegin', mascot(el.dataset.mascot)));

  /* pause infinite animations off-screen */
  const offIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-off', !e.isIntersecting)), { rootMargin: '80px' }) : null;
  if (offIO) $$('[data-mascot], .scene, .team__art').forEach(el => { el.classList.add('is-off'); offIO.observe(el); });

  /* ---------- header, burger, dock ---------- */
  const hdr = $('.hdr'), burger = $('#burger'), nav = $('#nav'), dock = $('#dock');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  $$('a', nav).forEach(a => a.addEventListener('click', () => {
    burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open');
  }));
  let nearForm = false;
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { nearForm = e.isIntersecting; onScroll(); }).observe($('#contacts'));

  /* hero: parallax + letters assemble into a word */
  const hero = $('#hero'), word = $('#word'), layers = $$('[data-depth]');
  let heroH = hero.offsetHeight;
  addEventListener('resize', () => { heroH = hero.offsetHeight; onScroll(); }, { passive: true });
  if (RM) word.style.setProperty('--p', 1);

  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      hdr.classList.toggle('is-scrolled', y > 10);
      dock.classList.toggle('is-on', y > 420 && !nearForm);
      if (!RM && y < heroH * 1.2) {
        const p = Math.min(1, y / (heroH * 0.42));
        word.style.setProperty('--p', p.toFixed(3));
        word.classList.toggle('is-done', p >= 1);
        layers.forEach(l => { l.style.transform = `translate3d(0,${(y * l.dataset.depth).toFixed(1)}px,0)`; });
      }
      ticking = false;
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* services: tap micro-interaction on touch */
  $$('.svc__c').forEach(c => c.addEventListener('click', () => {
    c.classList.remove('is-tap'); void c.offsetWidth; c.classList.add('is-tap');
    setTimeout(() => c.classList.remove('is-tap'), 800);
  }));

  /* ---------- checklist ---------- */
  const DATA = {
    1: {
      norm: 'Ориентир к году: ребенок откликается на имя, понимает простые слова, показывает знакомые предметы, лепечет.',
      signs: [
        'Почти не откликается на свое имя',
        'Не показывает названные предметы («Где мяч?»)',
        'Не понимает простых обращений и просьб',
        'Почти не лепечет, мало звуков и слогов',
        'Не проявляет интереса к общению, играм «ку-ку», «ладушки»'
      ]
    },
    2: {
      norm: 'Ориентир к двум годам: в речи становится больше слов, появляются первые короткие фразы из двух слов.',
      signs: [
        'Использует мало слов',
        'Не соединяет слова во фразы («мама, дай»)',
        'Объясняется в основном жестами и указательными движениями',
        'Не выполняет простые инструкции, не понимает вопросы',
        'Мало интересуется общением и играми с речью'
      ]
    },
    3: {
      norm: 'Ориентир к трем годам: ребенок строит простые предложения, его речь в основном понятна окружающим.',
      signs: [
        'Не строит простые предложения',
        'Речь трудно понять посторонним',
        'Пропускает предлоги, местоимения, союзы — говорит отдельными словами',
        'Искажает, заменяет или пропускает много звуков',
        'Запинается или заикается'
      ]
    },
    5: {
      norm: 'К 4–7 годам речь становится развернутой, звуки — четкими; перед школой важно подготовить базу для чтения и письма.',
      signs: [
        'Картавит, шепелявит, заменяет или пропускает звуки',
        'Трудно пересказать историю, составить рассказ по картинке',
        'Небольшой словарный запас по сравнению с ровесниками',
        'Запинается, заикается, сбивается с темпа речи',
        'В школе — ошибки при чтении и письме, не связанные с правилами'
      ]
    }
  };
  const list = $('#checkList'), norm = $('#checkNorm'), regress = $('#regress');
  const res = $('#checkRes'), rIcon = $('#resIcon'), rTitle = $('#resTitle'), rText = $('#resText'), rBtn = $('#resBtn');
  const pts = $$('.ruler__pt'), fill = $('#rulerFill'), walker = $('#walker');
  let age = 1;

  function renderAge(a) {
    age = a;
    const d = DATA[a];
    norm.textContent = d.norm;
    list.innerHTML = d.signs.map((s, i) =>
      `<li><label class="check__item"><input type="checkbox" data-i="${i}"><span class="box"></span><span>${s}</span></label></li>`
    ).join('');
    const idx = pts.findIndex(p => +p.dataset.age === a);
    pts.forEach((p, i) => {
      const on = i === idx;
      p.classList.toggle('is-active', on);
      p.classList.toggle('is-done', i < idx);
      p.setAttribute('aria-checked', String(on));
      p.tabIndex = on ? 0 : -1;
    });
    fill.style.transform = `scaleX(${idx / (pts.length - 1)})`;
    walker.style.setProperty('--p', idx / (pts.length - 1));
    update();
  }

  function update() {
    const n = $$('input:checked', list).length;
    const reg = regress.checked;
    res.classList.remove('lvl-1', 'lvl-2');
    if (reg) {
      res.classList.add('lvl-2'); rIcon.textContent = '!';
      rTitle.textContent = 'Не откладывайте визит';
      rText.textContent = 'Регресс речи — повод как можно скорее показать ребенка специалистам: педиатру, неврологу и логопеду. Мы поможем провести диагностику и подскажем дальнейшие шаги.';
    } else if (n >= 2) {
      res.classList.add('lvl-2'); rIcon.textContent = n;
      rTitle.textContent = 'Стоит прийти на диагностику';
      rText.textContent = 'Несколько признаков сразу — повод обратиться к логопеду. Чем раньше начать, тем быстрее будет результат. На первой встрече оценим речь в игре и составим план.';
    } else if (n === 1) {
      res.classList.add('lvl-1'); rIcon.textContent = '1';
      rTitle.textContent = 'Понаблюдайте и посоветуйтесь';
      rText.textContent = 'Один признак — еще не повод для тревоги, но консультация поможет спокойно разобраться. Дома: больше разговаривайте с ребенком, комментируйте действия, читайте книги с картинками.';
    } else {
      rIcon.textContent = '✓';
      rTitle.textContent = 'Отметьте признаки';
      rText.textContent = 'Если ничего из списка не подходит — отлично. Если есть хотя бы один пункт, лучше показать ребенка специалисту.';
    }
    rBtn.hidden = !(reg || n > 0);
    res.classList.remove('pop'); void res.offsetWidth; res.classList.add('pop');
  }

  pts.forEach((p, i) => {
    p.addEventListener('click', () => renderAge(+p.dataset.age));
    p.addEventListener('keydown', e => {
      const k = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!k) return;
      e.preventDefault();
      const j = Math.max(0, Math.min(pts.length - 1, i + k));
      renderAge(+pts[j].dataset.age); pts[j].focus();
    });
  });
  list.addEventListener('change', update);
  regress.addEventListener('change', update);
  renderAge(1);


  /* ---------- exercise of the day ---------- */
  const stage = $('#exStage'), exBtn = $('#exBtn'), phase = $('#exPhase'), dots = $$('#exDots i');
  const exM = $('.ex__m .m'), seeds = $('.seeds', stage);
  let sh = '';
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI / 2 + (i / 16) * Math.PI * 2, x = 120 + Math.cos(a) * 34, y = 112 + Math.sin(a) * 34;
    const sx = 50 + ((i * 37) % 110), sy = -30 - ((i * 53) % 120), sr = (i % 2 ? 1 : -1) * (40 + i * 6);
    sh += `<path style="--sx:${sx}px;--sy:${sy}px;--sr:${sr}deg" d="M120 112L${x.toFixed(1)} ${y.toFixed(1)}m-5-3l5 3 5-3m-5 3v-6"/>`;
  }
  seeds.innerHTML = sh;
  const EX = {
    dand: 'Плавно дуем на одуванчик — пусть летят пушинки',
    candle: 'Длинный ровный выдох — задуваем свечу',
    boat: 'Дуем на парус — кораблик плывет'
  };
  let run = 0;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function resetEx() {
    run++; stage.classList.remove('is-inhale', 'is-exhale');
    exM.classList.remove('m-happy'); dots.forEach(d => d.classList.remove('on'));
    exBtn.textContent = 'Начать'; phase.textContent = 'Нажмите «Начать» и дышите вместе с РечеЗнайкой';
  }
  async function startEx() {
    const id = ++run; exM.classList.remove('m-happy');
    dots.forEach(d => d.classList.remove('on')); exBtn.textContent = 'Сначала';
    for (let i = 0; i < 3; i++) {
      stage.classList.remove('is-exhale'); stage.classList.add('is-inhale');
      phase.textContent = 'Вдох носом… плечи не поднимаем';
      await wait(2600); if (id !== run) return;
      stage.classList.replace('is-inhale', 'is-exhale');
      phase.textContent = EX[stage.dataset.ex];
      await wait(4200); if (id !== run) return;
      dots[i].classList.add('on');
      stage.classList.remove('is-exhale');
      await wait(900); if (id !== run) return;
    }
    exM.classList.add('m-happy');
    phase.textContent = 'Молодец! Три спокойных длинных выдоха';
    exBtn.textContent = 'Еще раз';
  }
  exBtn.addEventListener('click', () => (exBtn.textContent === 'Сначала' ? resetEx() : startEx()));
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    $$('.chip').forEach(x => { x.classList.toggle('is-on', x === c); x.setAttribute('aria-checked', String(x === c)); });
    stage.dataset.ex = c.dataset.ex; resetEx();
  }));
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { if (!e.isIntersecting && run && stage.classList.length > 1) resetEx(); }).observe(stage);

  /* ---------- articles ---------- */
  $$('.art__head').forEach(btn => {
    btn.addEventListener('click', () => {
      const body = btn.nextElementSibling;
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      body.hidden = !open;
      btn.parentElement.classList.toggle('is-open', open);
      $('.art__more', btn).textContent = open ? 'Свернуть' : 'Читать';
    });
  });

  /* ---------- form ---------- */
  const form = $('#form'), err = $('#formErr');
  const phone = form.elements.phone;
  phone.addEventListener('input', () => {
    let d = phone.value.replace(/\D/g, '');
    if (!d) { phone.value = ''; return; }
    if (d[0] === '8') d = '7' + d.slice(1);
    if (d[0] !== '7') d = '7' + d;
    d = d.slice(0, 11);
    let s = '+7';
    if (d.length > 1) s += ' (' + d.slice(1, 4);
    if (d.length >= 4) s += ')';
    if (d.length > 4) s += ' ' + d.slice(4, 7);
    if (d.length > 7) s += '-' + d.slice(7, 9);
    if (d.length > 9) s += '-' + d.slice(9, 11);
    phone.value = s;
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.elements.name, agree = form.elements.agree;
    const okName = name.value.trim().length > 1;
    const okPhone = phone.value.replace(/\D/g, '').length === 11;
    name.classList.toggle('bad', !okName);
    phone.classList.toggle('bad', !okPhone);
    if (!okName || !okPhone || !agree.checked) { err.hidden = false; return; }
    err.hidden = true;
    $('.form__body', form).hidden = true;
    $('#formOk').hidden = false;
    dock.classList.add('is-gone');
  });
})();
