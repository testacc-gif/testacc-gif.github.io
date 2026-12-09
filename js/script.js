'use strict';

const root = document.documentElement;
const themeToggle = document.querySelector('[data-theme-toggle]');
const themeLabel = document.querySelector('[data-theme-label]');

function applyTheme(theme, savePreference) {
  root.dataset.theme = theme;
  const nextThemeLabel = theme === 'dark' ? 'Light mode' : 'Dark mode';

  if (themeLabel) {
    themeLabel.textContent = nextThemeLabel;
  }
  if (themeToggle) {
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  }

  if (savePreference) {
    try {
      window.localStorage.setItem('raul-portfolio-theme', theme);
    } catch (error) {
      console.warn('Theme changed for this visit, but the preference could not be saved.', error);
    }
  }
}

try {
  const savedTheme = window.localStorage.getItem('raul-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme, false);
  }
} catch (error) {
  console.warn('Saved theme preference could not be read; using the default dark theme.', error);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });
}

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-navigation');

function closeNavigation() {
  if (!menuToggle || !navigation) {
    return;
  }

  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  navigation.classList.remove('is-open');
}

if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeNavigation();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeNavigation();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) {
      closeNavigation();
    }
  });
}

const loader = document.querySelector('.page-loader');
if (loader) {
  const finishLoading = () => {
    window.setTimeout(() => loader.classList.add('is-done'), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 350);
  };

  window.addEventListener('load', finishLoading, { once: true });
}

root.classList.add('js-ready');
const revealItems = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const scrollProgress = document.querySelector('#scroll-progress');
function updateScrollProgress() {
  if (!scrollProgress) {
    return;
  }

  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

const penaltyGame = document.querySelector('[data-penalty-game]');

if (penaltyGame) {
  const achievementData = [
    { title: 'Starting My Academic Journey', description: 'I started my study career at School № 301.' },
    { title: 'Kangaroo Math Olympiad — 1st Place', description: 'As an ambitious student to mathematics, I often participated in olympiads and competitions. My first step was getting 1st place in Kangaroo Math Olympiad.' },
    { title: 'Lutfi Zade-Math Olympiad', description: 'Next, I took part in Lutfi Zade-Math Olympiad and got a place in front-runners.' },
    { title: 'Chemistry Olympiad — 3rd Place', description: 'I also participated in chemistry olympiads and got the 3rd place.' },
    { title: 'ADA University', description: 'After graduating from high school, I decided to continue my study career at ADA University.' }
  ];
  const scene = penaltyGame.querySelector('[data-game-scene]');
  const goalkeeper = penaltyGame.querySelector('[data-goalkeeper]');
  const aimButtons = Array.from(penaltyGame.querySelectorAll('[data-aim]'));
  const shootButton = penaltyGame.querySelector('[data-shoot]');
  const restartButton = penaltyGame.querySelector('[data-restart]');
  const status = penaltyGame.querySelector('[data-game-status]');
  const sceneResult = penaltyGame.querySelector('[data-scene-result]');
  const achievementList = penaltyGame.querySelector('[data-achievement-list]');
  const emptyAchievements = penaltyGame.querySelector('[data-achievement-empty]');
  const finale = penaltyGame.querySelector('[data-game-finale]');
  let attempts = 0;
  let goals = 0;
  let aim = 'center';
  let shotInProgress = false;

  function updateScoreboard() {
    penaltyGame.querySelector('[data-attempt-count]').textContent = String(attempts);
    penaltyGame.querySelector('[data-goal-count]').textContent = String(goals);
    penaltyGame.querySelector('[data-remaining-count]').textContent = String(5 - attempts);
    penaltyGame.querySelector('[data-achievement-count]').textContent = String(goals);
  }

  function revealAchievements() {
    achievementList.replaceChildren();
    achievementData.forEach((achievement, index) => {
      const unlocked = index < goals;
      const card = document.createElement('li');
      card.className = `achievement-card ${unlocked ? 'is-unlocked' : 'is-locked'}`;
      const badge = document.createElement('span');
      badge.className = 'achievement-badge';
      badge.textContent = String(index + 1).padStart(2, '0');
      const copy = document.createElement('div');
      copy.className = 'achievement-copy';
      const label = document.createElement('span');
      label.className = 'achievement-unlocked-label';
      label.textContent = unlocked ? 'MILESTONE UNLOCKED' : 'LOCKED MILESTONE';
      const title = document.createElement('h3');
      title.textContent = unlocked ? achievement.title : `Achievement ${index + 1}`;
      const description = document.createElement('p');
      description.textContent = unlocked ? achievement.description : 'Score a successful penalty to reveal this milestone.';
      copy.append(label, title, description);
      card.append(badge, copy);
      achievementList.append(card);
    });
    emptyAchievements.hidden = goals > 0;
  }

  function resetScene() {
    scene.classList.remove('is-shooting', 'has-goal', 'was-saved', 'was-missed');
    goalkeeper.classList.remove('is-diving-left', 'is-diving-center', 'is-diving-right');
    sceneResult.textContent = '';
  }

  aimButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (shotInProgress || attempts >= 5) {
        return;
      }

      aim = button.dataset.aim;
      aimButtons.forEach((option) => {
        const selected = option === button;
        option.classList.toggle('is-selected', selected);
        option.setAttribute('aria-pressed', String(selected));
      });
      status.textContent = `Aim is set to ${aim}. Take your shot when ready.`;
    });
  });

  shootButton.addEventListener('click', () => {
    if (shotInProgress || attempts >= 5) {
      return;
    }

    shotInProgress = true;
    attempts += 1;
    updateScoreboard();
    shootButton.disabled = true;
    resetScene();

    const goalkeeperDirection = ['left', 'center', 'right'][Math.floor(Math.random() * 3)];
    const isMiss = Math.random() < 0.1;
    const isGoal = !isMiss && goalkeeperDirection !== aim;
    const directions = {
      left: ['-76px', '-170px'],
      center: ['0px', '-195px'],
      right: ['76px', '-170px']
    };

    scene.style.setProperty('--shot-x', directions[aim][0]);
    scene.style.setProperty('--shot-y', isMiss ? '-245px' : directions[aim][1]);
    goalkeeper.classList.add(`is-diving-${goalkeeperDirection}`);
    scene.classList.add('is-shooting');

    if (isGoal) {
      scene.classList.add('has-goal');
      sceneResult.textContent = 'GOAL';
    } else if (isMiss) {
      scene.classList.add('was-missed');
      sceneResult.textContent = 'WIDE';
    } else {
      scene.classList.add('was-saved');
      sceneResult.textContent = 'SAVED';
    }

    window.setTimeout(() => {
      scene.classList.remove('is-shooting');
      goalkeeper.classList.remove('is-diving-left', 'is-diving-center', 'is-diving-right');
      if (isGoal) {
        goals += 1;
        revealAchievements();
        status.textContent = `Goal! ${achievementData[goals - 1].title} unlocked.`;
      } else if (isMiss) {
        status.textContent = 'The shot went wide. No achievement unlocked.';
      } else {
        status.textContent = 'Saved by the goalkeeper. No achievement unlocked.';
      }

      updateScoreboard();
      shotInProgress = false;

      if (attempts === 5) {
        shootButton.disabled = true;
        finale.hidden = false;
        penaltyGame.querySelector('[data-final-score]').textContent = `${goals} / 5`;
        penaltyGame.querySelector('[data-final-summary]').textContent = `${goals} successful ${goals === 1 ? 'penalty' : 'penalties'} and ${goals} ${goals === 1 ? 'achievement' : 'achievements'} unlocked.`;
        status.textContent = 'Challenge complete. Restart to play again.';
      } else {
        shootButton.disabled = false;
      }
    }, 850);
  });

  restartButton.addEventListener('click', () => {
    attempts = 0;
    goals = 0;
    aim = 'center';
    shotInProgress = false;
    aimButtons.forEach((button) => {
      const selected = button.dataset.aim === aim;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    achievementList.replaceChildren();
    emptyAchievements.hidden = false;
    finale.hidden = true;
    shootButton.disabled = false;
    scene.style.removeProperty('--shot-x');
    scene.style.removeProperty('--shot-y');
    resetScene();
    updateScoreboard();
    status.textContent = 'Aim is set to center. Choose a direction and take your first shot.';
  });

  revealAchievements();
  updateScoreboard();
}

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const cursorAura = document.querySelector('.cursor-aura');

if (finePointer && !reducedMotion && cursorAura) {
  window.addEventListener('pointermove', (event) => {
    cursorAura.style.left = `${event.clientX}px`;
    cursorAura.style.top = `${event.clientY}px`;
    cursorAura.classList.add('is-visible');
  }, { passive: true });

  document.addEventListener('pointerover', (event) => {
    cursorAura.classList.toggle('is-active', Boolean(event.target.closest('a, button, summary')));
  });

  document.addEventListener('pointerout', (event) => {
    if (!event.relatedTarget) {
      cursorAura.classList.remove('is-visible', 'is-active');
    }
  });
}

if (finePointer && !reducedMotion) {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const horizontalPosition = (event.clientX - bounds.left) / bounds.width;
      const verticalPosition = (event.clientY - bounds.top) / bounds.height;
      const tiltX = (0.5 - verticalPosition) * 5;
      const tiltY = (horizontalPosition - 0.5) * 5;

      card.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
      card.classList.add('is-tilting');
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      card.classList.remove('is-tilting');
    });
  });
}
