/* =========================================================
   TERMINAL CODER THEME — script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 0. SOUND SYSTEM ----------
     Drop your own CC0/free-license SFX files into assets/sfx/.
     Every playSFX() call is wrapped in try/catch so missing
     files never break the page — they just silently don't
     play until you add them. Good sources: freesound.org,
     mixkit.co, pixabay.com/sound-effects (check license terms). */
  const SFX = {
    click: 'assets/sfx/click.mp3',
    hover: 'assets/sfx/hover.mp3',
    pop:   'assets/sfx/pop.mp3',
    cardIn:'assets/sfx/card-in.mp3'
  };

  function playSFX(src, volume){
    if(!src) return;
    try{
      const a = new Audio(src);
      a.volume = (volume !== undefined) ? volume : 0.4;
      const p = a.play();
      if(p && p.catch) p.catch(() => {});
    }catch(e){ /* ignore */ }
  }

  /* ---------- 1. THEME SWITCHER (signature feature) ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const savedTheme = localStorage.getItem('theme');
  if(savedTheme){ body.setAttribute('data-theme', savedTheme); }

  function updateThemeIcon(){
    themeToggle.textContent = body.getAttribute('data-theme') === 'light' ? '◑' : '◐';
  }
  updateThemeIcon();

  themeToggle.addEventListener('click', () => {
    const next = body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    body.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon();
    playSFX(SFX.click, 0.35);
  });

  /* ---------- 2. SCROLL PROGRESS BAR ---------- */
  const progress = document.getElementById('progress');
  function updateProgress(){
    const el = document.documentElement;
    const scrolled = (el.scrollTop) / (el.scrollHeight - el.clientHeight) * 100;
    progress.style.width = scrolled + '%';
  }
  document.addEventListener('scroll', updateProgress);
  updateProgress();

  /* ---------- 3. NAV TOGGLE ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      playSFX(SFX.click, 0.35);
      navLinks.classList.remove('open');
    });
  });

  /* ---------- 4. BOOT TERMINAL SEQUENCE + TYPEWRITER HERO (signature feature) ---------- */
  function typeInto(el, text, speed, done){
    let i = 0;
    (function step(){
      el.textContent = text.slice(0, i + 1);
      i++;
      if(i < text.length){ setTimeout(step, speed); }
      else if(done){ setTimeout(done, 300); }
    })();
  }

  const bootLine1 = document.getElementById('bootLine1');
  const bootLine2Wrap = document.getElementById('bootLine2Wrap');
  const bootLine2 = document.getElementById('bootLine2');
  const bootLine3Wrap = document.getElementById('bootLine3Wrap');
  const bootLine3 = document.getElementById('bootLine3');
  const bootLine4Wrap = document.getElementById('bootLine4Wrap');
  const bootLine4 = document.getElementById('bootLine4');
  const bootLine5Wrap = document.getElementById('bootLine5Wrap');
  const bootLine5 = document.getElementById('bootLine5');
  const bootLine6Wrap = document.getElementById('bootLine6Wrap');
  const typedRoleEl = document.getElementById('typedRole');

  const roles = [
    'Software Engineering Student',
    'Full-Stack Web Developer',
    'AI & Automation Enthusiast'
  ];

  function typedRoleLoop(){
    let rIndex = 0, cIndex = 0, deleting = false;
    (function loop(){
      const word = roles[rIndex];
      if(!deleting){
        typedRoleEl.textContent = word.slice(0, cIndex + 1);
        cIndex++;
        if(cIndex === word.length){ deleting = true; setTimeout(loop, 1400); return; }
      } else {
        typedRoleEl.textContent = word.slice(0, cIndex - 1);
        cIndex--;
        if(cIndex === 0){ deleting = false; rIndex = (rIndex + 1) % roles.length; }
      }
      setTimeout(loop, deleting ? 30 : 60);
    })();
  }

  typeInto(bootLine1, 'whoami', 70, () => {
    bootLine2Wrap.hidden = false;
    typeInto(bootLine2, 'ls projects/', 70, () => {
      bootLine3Wrap.hidden = false;
      typeInto(bootLine3, 'gympass-portal  smart-expense-tracker  airline-mgmt-system  +3 more', 15, () => {
        bootLine4Wrap.hidden = false;
        typeInto(bootLine4, 'cat role.txt', 70, () => {
          bootLine5Wrap.hidden = false;
          typeInto(bootLine5, 'Muhammad Ilyas Adil — ready to ship.', 25, () => {
            bootLine6Wrap.hidden = false;
            typedRoleLoop();
          });
        });
      });
    });
  });

  /* ---------- 5. GENERIC SCROLL REVEALS ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if(entry.isIntersecting){
        setTimeout(() => entry.target.classList.add('in'), i * 50);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- 6. SKILLS: scroll-triggered install bars (signature feature) ---------- */
  const skillEls = document.querySelectorAll('.skill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const target = entry.target;
        const percent = Number(target.dataset.percent);
        const fill = target.querySelector('.fill');
        const pctLabel = target.querySelector('.skill-pct');
        fill.style.width = percent + '%';
        playSFX(SFX.pop, 0.3);
        let current = 0;
        const step = Math.max(1, Math.round(percent / 30));
        const timer = setInterval(() => {
          current = Math.min(percent, current + step);
          pctLabel.textContent = current + '%';
          if(current >= percent){ clearInterval(timer); }
        }, 30);
        skillObserver.unobserve(target);
      }
    });
  }, { threshold: 0.4 });
  skillEls.forEach(el => skillObserver.observe(el));

  /* ---------- 7. PROJECTS: live filter (signature feature) ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('#projectGrid .project-card');
  const noResults = document.getElementById('noResults');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      playSFX(SFX.click, 0.3);

      const filter = btn.dataset.filter;
      let visibleCount = 0;
      cards.forEach(card => {
        const tags = (card.dataset.tags || '').split(',');
        const match = filter === 'all' || tags.includes(filter);
        card.classList.toggle('hidden-by-filter', !match);
        if(match) visibleCount++;
      });
      noResults.hidden = visibleCount !== 0;
    });
  });

  /* ---------- 8. PROJECT CARDS: entrance + hover sound ---------- */
  const cardIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        playSFX(SFX.cardIn, 0.3);
        cardIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-card]').forEach(el => cardIo.observe(el));
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => playSFX(SFX.hover, 0.25));
  });

  /* ---------- 9. WEEK LOG reveal + hover sound ---------- */
  const weekLog = document.getElementById('weekLog');
  if(weekLog){
    const weekIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          weekIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    weekIo.observe(weekLog);
    weekLog.querySelectorAll('.week-item').forEach(item => {
      item.addEventListener('mouseenter', () => playSFX(SFX.hover, 0.25));
    });
  }

  /* ---------- 10. CONTACT FORM: validation (required feature) ---------- */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  function setError(fieldId, errId, message){
    const field = document.getElementById(fieldId);
    const err = document.getElementById(errId);
    field.closest('.form-row').classList.toggle('invalid', !!message);
    err.textContent = message || '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successMsg.hidden = true;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    let valid = true;
    if(name === ''){ setError('cf-name', 'err-name', 'Name is required.'); valid = false; }
    else setError('cf-name', 'err-name', '');

    if(!emailOK){ setError('cf-email', 'err-email', 'Enter a valid email address.'); valid = false; }
    else setError('cf-email', 'err-email', '');

    if(message === ''){ setError('cf-message', 'err-message', 'Message cannot be empty.'); valid = false; }
    else setError('cf-message', 'err-message', '');

    if(!valid){ playSFX(SFX.click, 0.3); return; }

    // No backend yet (that's Month 2) — show a success state instead
    successMsg.hidden = false;
    playSFX(SFX.pop, 0.35);
    form.reset();
  });

  /* ---------- 11. HIDDEN EASTER EGG: Konami code (signature feature) ---------- */
  const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let konamiIndex = 0;
  const easterEgg = document.getElementById('easterEgg');
  const eeClose = document.getElementById('eeClose');

  document.addEventListener('keydown', (e) => {
    const expected = konami[konamiIndex];
    if(e.key === expected){
      konamiIndex++;
      if(konamiIndex === konami.length){
        easterEgg.classList.add('show');
        playSFX(SFX.pop, 0.4);
        konamiIndex = 0;
      }
    } else {
      konamiIndex = (e.key === konami[0]) ? 1 : 0;
    }
  });

  eeClose.addEventListener('click', () => easterEgg.classList.remove('show'));
  easterEgg.addEventListener('click', (e) => { if(e.target === easterEgg) easterEgg.classList.remove('show'); });

});