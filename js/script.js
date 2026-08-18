/* =========================================================
   TERMINAL CODER THEME — script.js
   Muhammad Ilyas Adil Portfolio
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     ACCESSIBILITY — REDUCED MOTION
     ========================================================= */

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;


  /* =========================================================
     0. SOUND SYSTEM
     ========================================================= */

  const SFX = {
    click: 'assets/sfx/click.mp3',
    hover: 'assets/sfx/hover.mp3',
    pop: 'assets/sfx/pop.mp3',
    cardIn: 'assets/sfx/card-in.mp3'
  };

  function playSFX(src, volume = 0.4) {

    if (!src || prefersReducedMotion) return;

    try {

      const audio = new Audio(src);

      audio.volume = volume;

      const promise = audio.play();

      if (promise && promise.catch) {
        promise.catch(() => {});
      }

    } catch (error) {
      /* Missing sound files must never break the portfolio. */
    }
  }


  /* =========================================================
     1. THEME SWITCHER
     ========================================================= */

  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    body.setAttribute('data-theme', savedTheme);
  }

  function updateThemeUI() {

    if (!themeToggle) return;

    const currentTheme =
      body.getAttribute('data-theme') || 'dark';

    const isLight = currentTheme === 'light';

    themeToggle.textContent =
      isLight ? '◑' : '◐';

    themeToggle.setAttribute(
      'aria-pressed',
      String(isLight)
    );

    themeToggle.setAttribute(
      'aria-label',
      isLight
        ? 'Switch to dark theme'
        : 'Switch to light theme'
    );

    themeToggle.setAttribute(
      'title',
      isLight
        ? 'Switch to dark theme'
        : 'Switch to light theme'
    );
  }

  updateThemeUI();

  if (themeToggle) {

    themeToggle.addEventListener('click', () => {

      const currentTheme =
        body.getAttribute('data-theme') || 'dark';

      const nextTheme =
        currentTheme === 'light'
          ? 'dark'
          : 'light';

      body.setAttribute(
        'data-theme',
        nextTheme
      );

      localStorage.setItem(
        'theme',
        nextTheme
      );

      updateThemeUI();

      playSFX(
        SFX.click,
        0.35
      );

    });

  }


  /* =========================================================
     2. SCROLL PROGRESS BAR
     ========================================================= */

  const progress =
    document.getElementById('progress');

  function updateProgress() {

    if (!progress) return;

    const documentElement =
      document.documentElement;

    const scrollableHeight =
      documentElement.scrollHeight -
      documentElement.clientHeight;

    if (scrollableHeight <= 0) {

      progress.style.width = '0%';

      return;
    }

    const scrolled =
      (documentElement.scrollTop /
        scrollableHeight) * 100;

    progress.style.width =
      Math.min(
        100,
        Math.max(0, scrolled)
      ) + '%';
  }

  document.addEventListener(
    'scroll',
    updateProgress,
    {
      passive: true
    }
  );

  window.addEventListener(
    'resize',
    updateProgress
  );

  updateProgress();


  /* =========================================================
     3. MOBILE NAVIGATION
     ========================================================= */

  const navToggle =
    document.getElementById('navToggle');

  const navLinks =
    document.getElementById('navLinks');

  function setNavState(isOpen) {

    if (!navToggle || !navLinks) return;

    navLinks.classList.toggle(
      'open',
      isOpen
    );

    navToggle.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    navToggle.setAttribute(
      'aria-label',
      isOpen
        ? 'Close navigation menu'
        : 'Open navigation menu'
    );

    navToggle.textContent =
      isOpen ? '×' : '☰';
  }

  if (navToggle && navLinks) {

    navToggle.addEventListener(
      'click',
      () => {

        const isOpen =
          navLinks.classList.contains('open');

        setNavState(!isOpen);

        playSFX(
          SFX.click,
          0.35
        );
      }
    );

    navLinks
      .querySelectorAll('a')
      .forEach(link => {

        link.addEventListener(
          'click',
          () => {

            setNavState(false);

            playSFX(
              SFX.click,
              0.35
            );
          }
        );

      });

    document.addEventListener(
      'keydown',
      event => {

        if (
          event.key === 'Escape' &&
          navLinks.classList.contains('open')
        ) {

          setNavState(false);

          navToggle.focus();
        }

      }
    );

    window.addEventListener(
      'resize',
      () => {

        if (window.innerWidth >= 860) {
          setNavState(false);
        }

      }
    );

  }


  /* =========================================================
     4. TERMINAL BOOT SEQUENCE
     ========================================================= */

  function typeInto(
    element,
    text,
    speed,
    done
  ) {

    if (!element) {

      if (typeof done === 'function') {
        done();
      }

      return;
    }

    if (prefersReducedMotion) {

      element.textContent = text;

      if (typeof done === 'function') {
        done();
      }

      return;
    }

    let index = 0;

    function step() {

      element.textContent =
        text.slice(
          0,
          index + 1
        );

      index++;

      if (index < text.length) {

        setTimeout(
          step,
          speed
        );

      } else if (
        typeof done === 'function'
      ) {

        setTimeout(
          done,
          300
        );

      }
    }

    step();
  }


  const bootLine1 =
    document.getElementById('bootLine1');

  const bootLine2Wrap =
    document.getElementById('bootLine2Wrap');

  const bootLine2 =
    document.getElementById('bootLine2');

  const bootLine3Wrap =
    document.getElementById('bootLine3Wrap');

  const bootLine3 =
    document.getElementById('bootLine3');

  const bootLine4Wrap =
    document.getElementById('bootLine4Wrap');

  const bootLine4 =
    document.getElementById('bootLine4');

  const bootLine5Wrap =
    document.getElementById('bootLine5Wrap');

  const bootLine5 =
    document.getElementById('bootLine5');

  const bootLine6Wrap =
    document.getElementById('bootLine6Wrap');

  const typedRoleEl =
    document.getElementById('typedRole');


  const roles = [
    'Software Engineering Student',
    'Full-Stack Web Developer',
    'AI & Automation Enthusiast'
  ];


  function typedRoleLoop() {

    if (!typedRoleEl) return;

    if (prefersReducedMotion) {

      typedRoleEl.textContent =
        roles[0];

      return;
    }

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function loop() {

      const currentRole =
        roles[roleIndex];

      if (!deleting) {

        typedRoleEl.textContent =
          currentRole.slice(
            0,
            characterIndex + 1
          );

        characterIndex++;

        if (
          characterIndex ===
          currentRole.length
        ) {

          deleting = true;

          setTimeout(
            loop,
            1400
          );

          return;
        }

      } else {

        typedRoleEl.textContent =
          currentRole.slice(
            0,
            characterIndex - 1
          );

        characterIndex--;

        if (characterIndex === 0) {

          deleting = false;

          roleIndex =
            (roleIndex + 1) %
            roles.length;
        }
      }

      setTimeout(
        loop,
        deleting ? 30 : 60
      );
    }

    loop();
  }


  if (
    bootLine1 &&
    bootLine2Wrap &&
    bootLine2 &&
    bootLine3Wrap &&
    bootLine3 &&
    bootLine4Wrap &&
    bootLine4 &&
    bootLine5Wrap &&
    bootLine5 &&
    bootLine6Wrap &&
    typedRoleEl
  ) {

    typeInto(
      bootLine1,
      'whoami',
      70,
      () => {

        bootLine2Wrap.hidden = false;

        typeInto(
          bootLine2,
          'ls projects/',
          70,
          () => {

            bootLine3Wrap.hidden = false;

            typeInto(
              bootLine3,
              'gympass-portal  smart-expense-tracker  airline-mgmt-system  +3 more',
              15,
              () => {

                bootLine4Wrap.hidden = false;

                typeInto(
                  bootLine4,
                  'cat role.txt',
                  70,
                  () => {

                    bootLine5Wrap.hidden = false;

                    typeInto(
                      bootLine5,
                      'Muhammad Ilyas Adil — ready to ship.',
                      25,
                      () => {

                        bootLine6Wrap.hidden = false;

                        typedRoleLoop();

                      }
                    );

                  }
                );

              }
            );

          }
        );

      }
    );

  }


  /* =========================================================
     5. GENERIC SCROLL REVEALS
     ========================================================= */

  const revealElements =
    document.querySelectorAll('.reveal');

  if (prefersReducedMotion) {

    revealElements.forEach(
      element => {
        element.classList.add('in');
      }
    );

  } else if (
    'IntersectionObserver' in window
  ) {

    const revealObserver =
      new IntersectionObserver(
        entries => {

          entries.forEach(
            (entry, index) => {

              if (
                entry.isIntersecting
              ) {

                setTimeout(
                  () => {
                    entry.target.classList.add(
                      'in'
                    );
                  },
                  index * 50
                );

                revealObserver.unobserve(
                  entry.target
                );
              }

            }
          );

        },
        {
          threshold: 0.15,
          rootMargin:
            '0px 0px -60px 0px'
        }
      );

    revealElements.forEach(
      element =>
        revealObserver.observe(element)
    );

  } else {

    revealElements.forEach(
      element => {
        element.classList.add('in');
      }
    );

  }


  /* =========================================================
     6. SKILL BARS
     ========================================================= */

  const skillElements =
    document.querySelectorAll('.skill');

  function completeSkill(skill) {

    const percent =
      Number(skill.dataset.percent) || 0;

    const fill =
      skill.querySelector('.fill');

    const percentageLabel =
      skill.querySelector('.skill-pct');

    if (fill) {
      fill.style.width =
        percent + '%';
    }

    if (percentageLabel) {
      percentageLabel.textContent =
        percent + '%';
    }
  }


  if (
    prefersReducedMotion ||
    !('IntersectionObserver' in window)
  ) {

    skillElements.forEach(
      completeSkill
    );

  } else {

    const skillObserver =
      new IntersectionObserver(
        entries => {

          entries.forEach(
            entry => {

              if (
                !entry.isIntersecting
              ) return;

              const skill =
                entry.target;

              const percent =
                Number(
                  skill.dataset.percent
                ) || 0;

              const fill =
                skill.querySelector('.fill');

              const percentageLabel =
                skill.querySelector(
                  '.skill-pct'
                );

              if (fill) {
                fill.style.width =
                  percent + '%';
              }

              playSFX(
                SFX.pop,
                0.3
              );

              let current = 0;

              const step =
                Math.max(
                  1,
                  Math.round(
                    percent / 30
                  )
                );

              if (percentageLabel) {

                const timer =
                  setInterval(
                    () => {

                      current =
                        Math.min(
                          percent,
                          current + step
                        );

                      percentageLabel.textContent =
                        current + '%';

                      if (
                        current >= percent
                      ) {

                        clearInterval(
                          timer
                        );
                      }

                    },
                    30
                  );

              }

              skillObserver.unobserve(
                skill
              );
            }
          );

        },
        {
          threshold: 0.4
        }
      );

    skillElements.forEach(
      skill =>
        skillObserver.observe(skill)
    );

  }


  /* =========================================================
     7. PROJECT FILTER
     ========================================================= */

  const filterButtons =
    document.querySelectorAll(
      '.filter-btn'
    );

  const projectCards =
    document.querySelectorAll(
      '#projectGrid .project-card'
    );

  const noResults =
    document.getElementById(
      'noResults'
    );


  function applyProjectFilter(
    filter
  ) {

    let visibleCount = 0;

    projectCards.forEach(
      card => {

        const tags =
          (card.dataset.tags || '')
            .split(',')
            .map(
              tag => tag.trim()
            )
            .filter(Boolean);

        const matches =
          filter === 'all' ||
          tags.includes(filter);

        card.classList.toggle(
          'hidden-by-filter',
          !matches
        );

        if (matches) {
          visibleCount++;
        }

      }
    );

    if (noResults) {

      noResults.hidden =
        visibleCount !== 0;
    }

  }


  filterButtons.forEach(
    button => {

      button.addEventListener(
        'click',
        () => {

          filterButtons.forEach(
            currentButton => {

              const active =
                currentButton === button;

              currentButton.classList.toggle(
                'active',
                active
              );

              currentButton.setAttribute(
                'aria-pressed',
                String(active)
              );

            }
          );

          const filter =
            button.dataset.filter ||
            'all';

          applyProjectFilter(
            filter
          );

          playSFX(
            SFX.click,
            0.3
          );

        }
      );

    }
  );


  /* =========================================================
     8. PROJECT CARD ENTRANCE ANIMATION
     ========================================================= */

  const allCards =
    document.querySelectorAll(
      '[data-card]'
    );

  if (
    prefersReducedMotion ||
    !('IntersectionObserver' in window)
  ) {

    allCards.forEach(
      card => {
        card.classList.add('in');
      }
    );

  } else {

    const cardObserver =
      new IntersectionObserver(
        entries => {

          entries.forEach(
            entry => {

              if (
                !entry.isIntersecting
              ) return;

              entry.target.classList.add(
                'in'
              );

              playSFX(
                SFX.cardIn,
                0.3
              );

              cardObserver.unobserve(
                entry.target
              );

            }
          );

        },
        {
          threshold: 0.2
        }
      );

    allCards.forEach(
      card =>
        cardObserver.observe(card)
    );

  }


  /* =========================================================
     9. PROJECT HOVER SOUND
     ========================================================= */

  if (
    !prefersReducedMotion &&
    window.matchMedia(
      '(hover: hover)'
    ).matches
  ) {

    projectCards.forEach(
      card => {

        card.addEventListener(
          'mouseenter',
          () => {

            playSFX(
              SFX.hover,
              0.25
            );

          }
        );

      }
    );

  }


  /* =========================================================
     10. PROJECT LINKS
     
     GitHub / Live Demo buttons can be added to cards.
     Example HTML:
     
     <div class="project-links">
       <a href="..." target="_blank" rel="noopener">
         GitHub ↗
       </a>
       <a href="..." target="_blank" rel="noopener">
         Live Demo ↗
       </a>
     </div>
     
     This JS automatically:
     - opens external project links safely
     - adds click sound
     - does not interfere with filtering
     ========================================================= */

  const projectLinks =
    document.querySelectorAll(
      '.project-links a, .project-card a'
    );

  projectLinks.forEach(
    link => {

      link.addEventListener(
        'click',
        () => {

          playSFX(
            SFX.click,
            0.3
          );

        }
      );

      /*
        External links opened in a new tab
        should always use rel="noopener".
      */

      if (
        link.target === '_blank'
      ) {

        const currentRel =
          link.getAttribute('rel') || '';

        if (
          !currentRel
            .split(/\s+/)
            .includes('noopener')
        ) {

          link.setAttribute(
            'rel',
            (
              currentRel +
              ' noopener'
            ).trim()
          );

        }

      }

    }
  );


  /* =========================================================
     11. INTERNSHIP WEEK LOG
     ========================================================= */

  const weekLog =
    document.getElementById(
      'weekLog'
    );

  if (weekLog) {

    if (
      prefersReducedMotion ||
      !('IntersectionObserver' in window)
    ) {

      weekLog.classList.add('in');

    } else {

      const weekObserver =
        new IntersectionObserver(
          entries => {

            entries.forEach(
              entry => {

                if (
                  !entry.isIntersecting
                ) return;

                entry.target.classList.add(
                  'in'
                );

                weekObserver.unobserve(
                  entry.target
                );

              }
            );

          },
          {
            threshold: 0.2
          }
        );

      weekObserver.observe(
        weekLog
      );

    }


    if (
      !prefersReducedMotion &&
      window.matchMedia(
        '(hover: hover)'
      ).matches
    ) {

      weekLog
        .querySelectorAll(
          '.week-item'
        )
        .forEach(
          item => {

            item.addEventListener(
              'mouseenter',
              () => {

                playSFX(
                  SFX.hover,
                  0.25
                );

              }
            );

          }
        );

    }

  }


  /* =========================================================
     12. CONTACT FORM
     
     REAL FORMSPREE SUBMISSION
     ========================================================= */

  const form =
    document.getElementById(
      'contactForm'
    );

  const successMessage =
    document.getElementById(
      'formSuccess'
    );

  const submitButton =
    form
      ? form.querySelector(
          'button[type="submit"]'
        )
      : null;


  function setFieldError(
    fieldId,
    errorId,
    message
  ) {

    const field =
      document.getElementById(
        fieldId
      );

    const errorElement =
      document.getElementById(
        errorId
      );

    if (!field || !errorElement) {
      return;
    }

    const row =
      field.closest('.form-row');

    if (row) {

      row.classList.toggle(
        'invalid',
        Boolean(message)
      );

    }

    field.setAttribute(
      'aria-invalid',
      String(Boolean(message))
    );

    errorElement.textContent =
      message || '';
  }


  function showFormMessage(
    message,
    type
  ) {

    if (!successMessage) return;

    successMessage.textContent =
      message;

    successMessage.hidden = false;

    successMessage.classList.remove(
      'success',
      'error'
    );

    successMessage.classList.add(
      type
    );
  }


  function clearFormErrors() {

    setFieldError(
      'cf-name',
      'err-name',
      ''
    );

    setFieldError(
      'cf-email',
      'err-email',
      ''
    );

    setFieldError(
      'cf-message',
      'err-message',
      ''
    );

  }


  if (form) {

    form.addEventListener(
      'submit',
      async event => {

        event.preventDefault();

        clearFormErrors();

        if (successMessage) {
          successMessage.hidden = true;
        }


        /* ---------- Get values ---------- */

        const name =
          form.elements.name
            ? form.elements.name.value.trim()
            : '';

        const email =
          form.elements.email
            ? form.elements.email.value.trim()
            : '';

        const message =
          form.elements.message
            ? form.elements.message.value.trim()
            : '';


        /* ---------- Validation ---------- */

        let isValid = true;

        const emailPattern =
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!name) {

          setFieldError(
            'cf-name',
            'err-name',
            'Name is required.'
          );

          isValid = false;
        }


        if (!email) {

          setFieldError(
            'cf-email',
            'err-email',
            'Email is required.'
          );

          isValid = false;

        } else if (
          !emailPattern.test(email)
        ) {

          setFieldError(
            'cf-email',
            'err-email',
            'Enter a valid email address.'
          );

          isValid = false;
        }


        if (!message) {

          setFieldError(
            'cf-message',
            'err-message',
            'Message cannot be empty.'
          );

          isValid = false;

        } else if (
          message.length < 10
        ) {

          setFieldError(
            'cf-message',
            'err-message',
            'Message should be at least 10 characters.'
          );

          isValid = false;
        }


        if (!isValid) {

          playSFX(
            SFX.click,
            0.3
          );

          const firstInvalid =
            form.querySelector(
              '[aria-invalid="true"]'
            );

          if (firstInvalid) {
            firstInvalid.focus();
          }

          return;
        }


        /* ---------- Make sure Formspree exists ---------- */

        const action =
          form.getAttribute('action') || '';

        if (
          !action.includes(
            'formspree.io'
          )
        ) {

          showFormMessage(
            '$ CONFIG ERROR — Formspree endpoint is missing.',
            'error'
          );

          return;
        }


        /* ---------- Sending state ---------- */

        const originalButtonText =
          submitButton
            ? submitButton.textContent
            : './submit.sh';


        if (submitButton) {

          submitButton.disabled = true;

          submitButton.setAttribute(
            'aria-busy',
            'true'
          );

          submitButton.textContent =
            './sending...';

        }


        try {

          const response =
            await fetch(
              action,
              {
                method: 'POST',
                body: new FormData(form),
                headers: {
                  Accept:
                    'application/json'
                }
              }
            );


          /* ---------- Successful submission ---------- */

          if (response.ok) {

            showFormMessage(
              '$ 200 OK — message sent successfully. I\'ll get back to you soon.',
              'success'
            );

            form.reset();

            clearFormErrors();

            playSFX(
              SFX.pop,
              0.35
            );

          }

          /* ---------- Formspree validation error ---------- */

          else {

            let errorMessage =
              '$ ERROR — message could not be sent. Please try again.';


            try {

              const data =
                await response.json();


              if (
                data &&
                Array.isArray(data.errors) &&
                data.errors.length > 0
              ) {

                errorMessage =
                  '$ ERROR — ' +
                  data.errors
                    .map(
                      error =>
                        error.message
                    )
                    .join(' ');

              }

            } catch (parseError) {

              /*
                Formspree may return a response
                that cannot be parsed as JSON.
              */

            }


            showFormMessage(
              errorMessage,
              'error'
            );

            playSFX(
              SFX.click,
              0.3
            );

          }

        } catch (error) {

          showFormMessage(
            '$ NETWORK ERROR — please check your connection and try again.',
            'error'
          );

          playSFX(
            SFX.click,
            0.3
          );

        } finally {

          if (submitButton) {

            submitButton.disabled =
              false;

            submitButton.removeAttribute(
              'aria-busy'
            );

            submitButton.textContent =
              originalButtonText;
          }

        }

      }
    );

  }


  /* =========================================================
     13. CONTACT FIELD INTERACTION
     ========================================================= */

  if (form) {

    form
      .querySelectorAll(
        'input, textarea'
      )
      .forEach(
        field => {

          field.addEventListener(
            'input',
            () => {

              const row =
                field.closest('.form-row');

              if (!row) return;

              row.classList.remove(
                'invalid'
              );

              field.setAttribute(
                'aria-invalid',
                'false'
              );

              const error =
                row.querySelector(
                  '.error-msg'
                );

              if (error) {
                error.textContent = '';
              }

            }
          );

        }
      );

  }


  /* =========================================================
     14. EASTER EGG — KONAMI CODE
     ========================================================= */

  const konamiCode = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a'
  ];

  let konamiIndex = 0;

  const easterEgg =
    document.getElementById(
      'easterEgg'
    );

  const easterEggClose =
    document.getElementById(
      'eeClose'
    );


  document.addEventListener(
    'keydown',
    event => {

      const expectedKey =
        konamiCode[
          konamiIndex
        ];


      if (
        event.key ===
        expectedKey
      ) {

        konamiIndex++;

        if (
          konamiIndex ===
          konamiCode.length
        ) {

          if (easterEgg) {

            easterEgg.classList.add(
              'show'
            );

          }

          playSFX(
            SFX.pop,
            0.4
          );

          konamiIndex = 0;
        }

      } else {

        konamiIndex =
          event.key ===
          konamiCode[0]
            ? 1
            : 0;
      }

    }
  );


  if (
    easterEggClose &&
    easterEgg
  ) {

    easterEggClose.addEventListener(
      'click',
      () => {

        easterEgg.classList.remove(
          'show'
        );

      }
    );


    easterEgg.addEventListener(
      'click',
      event => {

        if (
          event.target ===
          easterEgg
        ) {

          easterEgg.classList.remove(
            'show'
          );

        }

      }
    );


    document.addEventListener(
      'keydown',
      event => {

        if (
          event.key === 'Escape' &&
          easterEgg.classList.contains(
            'show'
          )
        ) {

          easterEgg.classList.remove(
            'show'
          );

          if (easterEggClose) {
            easterEggClose.focus();
          }

        }

      }
    );

  }


  /* =========================================================
     15. INITIAL SAFETY CHECK
     ========================================================= */

  /*
    If the page contains project cards,
    make sure they are visible after JS
    initialization and the default filter
    is applied.
  */

  if (projectCards.length > 0) {

    const activeFilter =
      document.querySelector(
        '.filter-btn.active'
      );

    applyProjectFilter(
      activeFilter
        ? activeFilter.dataset.filter
        : 'all'
    );

  }

});