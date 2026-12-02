/* ============================================
   QUIMILAB — Química em Movimento
   Interactive JavaScript
   ============================================ */

// =============================================
// VIDEO CONFIGURATION — EDITE AQUI PARA ADICIONAR VÍDEOS
// =============================================
// Quando os vídeos estiverem prontos, cole os links do YouTube abaixo.
// Exemplo: "https://www.youtube.com/watch?v=XXXXX"
// Deixe vazio ("") para exibir o espaço reservado.

const VIDEO_EXPERIMENTO_URL = "";
const VIDEO_COTIDIANO_URL = "";

// =============================================
// INFORMAÇÕES EDITÁVEIS DOS VÍDEOS
// =============================================
const VIDEO_EXPERIMENTO_TITULO = "Experimento de Química";
const VIDEO_EXPERIMENTO_SUBTITULO = "Veja a Química acontecendo na prática";
const VIDEO_EXPERIMENTO_DESCRICAO = "Descrição do experimento será adicionada aqui.";
const VIDEO_EXPERIMENTO_EXPLICACAO = "A explicação dos resultados e do conceito químico demonstrado será adicionada após a gravação.";

const VIDEO_COTIDIANO_TITULO = "A Química ao Nosso Redor";
const VIDEO_COTIDIANO_SUBTITULO = "Descubra a ciência presente no dia a dia";
const VIDEO_COTIDIANO_DESCRICAO = "Descrição do fenômeno observado será adicionada aqui.";
const VIDEO_COTIDIANO_EXPLICACAO = "A explicação química será adicionada após a gravação.";

// =============================================
// INITIALIZATION
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initReadingProgress();
  initBackToTop();
  initRevealAnimations();
  initMoleculeCanvas();
  initParticleDemo();
  initEquilibriumDiagram();
  initLeChatelierDemo();
  initQuizzes();
  initReviewQuizzes();
  initPHInteraction();
  initVideoCards();
  initTabSystem();
});

// =============================================
// NAVIGATION
// =============================================
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.querySelector('.nav-overlay');
  const navItems = document.querySelectorAll('.nav-links a, .nav-logo');

  function closeMobileMenu() {
    menuToggle?.classList.remove('active');
    navLinks?.classList.remove('open');
    overlay?.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNavLink();
  });

  // Mobile menu toggle
  menuToggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    overlay?.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close overlay on click
  overlay?.addEventListener('click', () => {
    closeMobileMenu();
  });

  // Close menu when clicking outside the drawer
  document.addEventListener('click', (e) => {
    if (navLinks?.classList.contains('open')) {
      if (!navLinks.contains(e.target) && !menuToggle?.contains(e.target)) {
        closeMobileMenu();
      }
    }
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks?.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  // Smooth scroll and close menu on link click
  navItems.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetSection = document.querySelector(href);
        if (targetSection) {
          e.preventDefault();
          closeMobileMenu();

          const navHeight = navbar ? navbar.offsetHeight : 70;
          const targetY = targetSection.getBoundingClientRect().top + window.scrollY - navHeight;

          window.scrollTo({
            top: targetY < 0 ? 0 : targetY,
            behavior: 'smooth'
          });

          try {
            history.pushState(null, '', href);
          } catch {}

          updateActiveNavLink();
        }
      }
    });
  });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  let current = '';

  const scrollBottom = window.innerHeight + window.scrollY;
  const isNearBottom = scrollBottom >= document.documentElement.scrollHeight - 60;

  if (isNearBottom && sections.length > 0) {
    current = sections[sections.length - 1].getAttribute('id');
  } else {
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
  }

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// =============================================
// READING PROGRESS
// =============================================
function initReadingProgress() {
  const progressBar = document.getElementById('reading-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / docHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });
}

// =============================================
// BACK TO TOP
// =============================================
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// =============================================
// REVEAL ANIMATIONS (Intersection Observer)
// =============================================
function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// =============================================
// MOLECULE CANVAS (Hero background)
// =============================================
function initMoleculeCanvas() {
  const canvas = document.getElementById('molecule-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const molecules = [];
  const count = Math.min(35, Math.floor(window.innerWidth / 40));

  for (let i = 0; i < count; i++) {
    molecules.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 3 + 1.5,
      opacity: Math.random() * 0.3 + 0.1,
      color: Math.random() > 0.5 ? '59, 130, 246' : '6, 182, 212'
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    for (let i = 0; i < molecules.length; i++) {
      for (let j = i + 1; j < molecules.length; j++) {
        const dx = molecules[i].x - molecules[j].x;
        const dy = molecules[i].y - molecules[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(molecules[i].x, molecules[i].y);
          ctx.lineTo(molecules[j].x, molecules[j].y);
          ctx.strokeStyle = `rgba(59, 130, 246, ${0.08 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    // Draw and update molecules
    molecules.forEach(m => {
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${m.color}, ${m.opacity})`;
      ctx.fill();

      m.x += m.vx;
      m.y += m.vy;

      if (m.x < 0 || m.x > canvas.width) m.vx *= -1;
      if (m.y < 0 || m.y > canvas.height) m.vy *= -1;
    });

    requestAnimationFrame(animate);
  }

  animate();
}

// =============================================
// PARTICLE DEMO (Kinetics interactive)
// =============================================
function initParticleDemo() {
  const canvas = document.getElementById('particle-demo-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const tempSlider = document.getElementById('temp-slider');
  const concSlider = document.getElementById('conc-slider');
  const tempValue = document.getElementById('temp-value');
  const concValue = document.getElementById('conc-value');
  const collisionCounter = document.getElementById('collision-counter');

  function resize() {
    const wrapper = canvas.parentElement;
    canvas.width = wrapper.offsetWidth;
    canvas.height = wrapper.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  let particles = [];
  let collisions = 0;
  let lastCollisionReset = Date.now();

  function createParticles() {
    const count = parseInt(concSlider.value);
    particles = [];
    for (let i = 0; i < count; i++) {
      const type = Math.random() > 0.5 ? 'A' : 'B';
      particles.push({
        x: Math.random() * (canvas.width - 20) + 10,
        y: Math.random() * (canvas.height - 20) + 10,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        r: type === 'A' ? 8 : 6,
        type: type,
        color: type === 'A' ? '#3b82f6' : '#06b6d4',
        glowColor: type === 'A' ? 'rgba(59,130,246,0.3)' : 'rgba(6,182,212,0.3)',
        colliding: false,
        colTimer: 0
      });
    }
  }

  createParticles();

  function updateParticles() {
    const speed = parseInt(tempSlider.value) / 50;

    particles.forEach(p => {
      p.x += p.vx * speed;
      p.y += p.vy * speed;

      if (p.x - p.r < 0 || p.x + p.r > canvas.width) { p.vx *= -1; p.x = Math.max(p.r, Math.min(canvas.width - p.r, p.x)); }
      if (p.y - p.r < 0 || p.y + p.r > canvas.height) { p.vy *= -1; p.y = Math.max(p.r, Math.min(canvas.height - p.r, p.y)); }

      if (p.colTimer > 0) p.colTimer--;
      if (p.colTimer === 0) p.colliding = false;
    });

    // Check collisions
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        if (a.type === b.type) continue;
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < a.r + b.r + 4) {
          collisions++;
          a.colliding = true; b.colliding = true;
          a.colTimer = 15; b.colTimer = 15;
          // Bounce
          const nx = dx / dist, ny = dy / dist;
          a.vx = nx * 2 * speed; a.vy = ny * 2 * speed;
          b.vx = -nx * 2 * speed; b.vy = -ny * 2 * speed;
        }
      }
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.04)';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < canvas.width; x += 30) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 30) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    particles.forEach(p => {
      // Glow
      if (p.colliding) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + 8, 0, Math.PI * 2);
        ctx.fillStyle = p.type === 'A' ? 'rgba(251,191,36,0.3)' : 'rgba(251,191,36,0.3)';
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.colliding ? '#fbbf24' : p.color;
      ctx.fill();

      // Inner highlight
      ctx.beginPath();
      ctx.arc(p.x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fill();
    });

    // Labels
    ctx.fillStyle = 'rgba(148, 163, 200, 0.6)';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText('● Reagente A', 10, canvas.height - 30);
    ctx.fillStyle = 'rgba(6, 182, 212, 0.6)';
    ctx.fillText('● Reagente B', 10, canvas.height - 12);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.6)';
    ctx.fillText('● Colisão efetiva', 120, canvas.height - 21);

    // Collision counter
    if (Date.now() - lastCollisionReset > 3000) {
      collisions = 0;
      lastCollisionReset = Date.now();
    }
    if (collisionCounter) {
      collisionCounter.textContent = collisions;
    }
  }

  function animate() {
    updateParticles();
    drawParticles();
    requestAnimationFrame(animate);
  }
  animate();

  tempSlider?.addEventListener('input', () => {
    tempValue.textContent = tempSlider.value + '°C';
  });

  concSlider?.addEventListener('input', () => {
    concValue.textContent = concSlider.value + ' partículas';
    createParticles();
  });
}

// =============================================
// EQUILIBRIUM DIAGRAM
// =============================================
function initEquilibriumDiagram() {
  const canvas = document.getElementById('equilibrium-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    const wrapper = canvas.parentElement;
    canvas.width = Math.min(wrapper.offsetWidth - 48, 600);
    canvas.height = 300;
  }
  resize();
  window.addEventListener('resize', () => { resize(); draw(); });

  function draw() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const margin = { top: 30, right: 20, bottom: 40, left: 50 };
    const plotW = w - margin.left - margin.right;
    const plotH = h - margin.top - margin.bottom;

    // Axes
    ctx.strokeStyle = 'rgba(148, 163, 200, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(margin.left, margin.top);
    ctx.lineTo(margin.left, h - margin.bottom);
    ctx.lineTo(w - margin.right, h - margin.bottom);
    ctx.stroke();

    // Labels
    ctx.fillStyle = 'rgba(148, 163, 200, 0.7)';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Tempo', w / 2, h - 8);

    ctx.save();
    ctx.translate(14, h / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Velocidade', 0, 0);
    ctx.restore();

    // Equilibrium line
    const eqX = margin.left + plotW * 0.55;
    ctx.strokeStyle = 'rgba(148, 163, 200, 0.15)';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(eqX, margin.top);
    ctx.lineTo(eqX, h - margin.bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = 'rgba(148, 163, 200, 0.5)';
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText('Equilíbrio', eqX, margin.top - 8);

    // Direct reaction curve (decreasing to equilibrium)
    ctx.beginPath();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2.5;
    const directStart = margin.top + 20;
    const eqLevel = margin.top + plotH * 0.55;

    for (let x = margin.left; x <= w - margin.right; x++) {
      const t = (x - margin.left) / plotW;
      let y;
      if (t < 0.55) {
        y = directStart + (eqLevel - directStart) * (1 - Math.exp(-4 * t / 0.55));
      } else {
        y = eqLevel;
      }
      if (x === margin.left) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Inverse reaction curve (increasing to equilibrium)
    ctx.beginPath();
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2.5;
    const inverseStart = h - margin.bottom - 20;

    for (let x = margin.left; x <= w - margin.right; x++) {
      const t = (x - margin.left) / plotW;
      let y;
      if (t < 0.55) {
        y = inverseStart + (eqLevel - inverseStart) * (1 - Math.exp(-4 * t / 0.55));
      } else {
        y = eqLevel;
      }
      if (x === margin.left) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Legend
    ctx.fillStyle = '#3b82f6';
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillRect(w - margin.right - 150, margin.top + 5, 12, 3);
    ctx.fillText('Reação direta', w - margin.right - 133, margin.top + 12);

    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(w - margin.right - 150, margin.top + 25, 12, 3);
    ctx.fillText('Reação inversa', w - margin.right - 133, margin.top + 32);
  }

  draw();
}

// =============================================
// LE CHATELIER DEMO
// =============================================
function initLeChatelierDemo() {
  const buttons = document.querySelectorAll('.le-chatelier-btn');
  const resultBox = document.getElementById('le-chatelier-result');
  if (!buttons.length || !resultBox) return;

  const responses = {
    'add-reagent': {
      title: '➕ Aumento da concentração de reagentes',
      text: 'Ao adicionar mais reagentes ao sistema, o equilíbrio se desloca no sentido da <strong>reação direta</strong> (para a direita), favorecendo a formação de mais produtos. O sistema "consome" o excesso de reagentes para reestabelecer o equilíbrio, de acordo com o Princípio de Le Chatelier.'
    },
    'increase-temp': {
      title: '🌡️ Aumento de temperatura',
      text: 'O efeito depende do tipo de reação. Em reações <strong>endotérmicas</strong> (ΔH > 0), o aumento de temperatura desloca o equilíbrio no sentido direto, favorecendo os produtos. Em reações <strong>exotérmicas</strong> (ΔH < 0), o equilíbrio se desloca no sentido inverso, favorecendo os reagentes. O sistema tende a "absorver" o calor adicionado.'
    },
    'increase-pressure': {
      title: '⬆️ Aumento de pressão',
      text: 'Em sistemas gasosos, o aumento de pressão desloca o equilíbrio no sentido que possui <strong>menor volume</strong>, ou seja, menor número de mols gasosos. Se os reagentes tiverem mais mols gasosos que os produtos, o equilíbrio favorece a formação de produtos. A pressão não afeta equilíbrios em que o número de mols gasosos é igual dos dois lados.'
    },
    'add-catalyst': {
      title: '⚡ Adição de catalisador',
      text: 'O catalisador <strong>NÃO desloca</strong> o equilíbrio. Ele apenas acelera igualmente as reações direta e inversa, fazendo com que o sistema atinja o estado de equilíbrio mais rapidamente. A composição de equilíbrio (proporção entre reagentes e produtos) permanece a mesma.'
    },
    'remove-product': {
      title: '➖ Remoção de produtos',
      text: 'Ao remover produtos do sistema, o equilíbrio se desloca no sentido da <strong>reação direta</strong> (para a direita), produzindo mais produtos para compensar a remoção. Essa estratégia é utilizada industrialmente para aumentar o rendimento de reações, como no processo Haber de síntese da amônia.'
    },
    'decrease-temp': {
      title: '❄️ Diminuição de temperatura',
      text: 'A diminuição de temperatura favorece a reação <strong>exotérmica</strong>. Em reações exotérmicas no sentido direto, o equilíbrio se desloca para a direita, aumentando a formação de produtos. Em reações endotérmicas no sentido direto, o equilíbrio se desloca para a esquerda, favorecendo os reagentes.'
    }
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      const resp = responses[action];
      if (!resp) return;

      resultBox.innerHTML = `<h4>${resp.title}</h4><p>${resp.text}</p>`;
      resultBox.classList.add('show');
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
}

// =============================================
// QUIZ SYSTEM (ENEM HISTÓRICO REAL)
// =============================================
function initQuizzes() {
  // Inicialização dos cards de questões do ENEM
  document.querySelectorAll('.quiz-card').forEach(card => {
    const options = card.querySelectorAll('.quiz-option');
    const feedback = card.querySelector('.quiz-feedback');
    const correct = card.dataset.correct;
    const checkBtn = card.querySelector('.btn-check-quiz');
    const retryBtn = card.querySelector('.btn-retry-quiz');
    const selectHint = card.querySelector('.quiz-select-hint');
    const feedbackTitle = card.querySelector('.feedback-title');
    const feedbackIcon = card.querySelector('.feedback-icon');

    let currentSelectedOption = null;
    let isChecked = false;

    // Seleção de alternativa (sem revelar o gabarito de imediato)
    options.forEach(option => {
      const selectOption = () => {
        if (isChecked || option.classList.contains('disabled')) return;

        options.forEach(o => {
          o.classList.remove('selected');
          o.setAttribute('aria-checked', 'false');
        });

        option.classList.add('selected');
        option.setAttribute('aria-checked', 'true');
        currentSelectedOption = option.dataset.option;

        if (checkBtn) {
          checkBtn.disabled = false;
        }
        if (selectHint) {
          selectHint.textContent = `Alternativa (${currentSelectedOption}) selecionada. Pronto para conferir!`;
          selectHint.style.color = 'var(--electric-blue-light)';
        }
      };

      option.addEventListener('click', selectOption);
      option.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectOption();
        }
      });
    });

    // Botão "Conferir resposta"
    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        if (!currentSelectedOption || isChecked) return;

        isChecked = true;
        checkBtn.disabled = true;

        // Desabilita opções para evitar alterações posteriores
        options.forEach(o => o.classList.add('disabled'));

        const isCorrect = currentSelectedOption === correct;

        if (isCorrect) {
          const selectedEl = card.querySelector(`.quiz-option[data-option="${currentSelectedOption}"]`);
          if (selectedEl) selectedEl.classList.add('correct');

          if (feedback) {
            feedback.className = 'quiz-feedback correct-feedback show';
            if (feedbackIcon) feedbackIcon.textContent = '🎉';
            if (feedbackTitle) feedbackTitle.textContent = 'Parabéns! Você acertou a questão do ENEM!';
          }
          if (selectHint) {
            selectHint.textContent = '✅ Resposta correta! Confira a resolução e justificativas abaixo.';
            selectHint.style.color = '#4ade80';
          }
        } else {
          const selectedEl = card.querySelector(`.quiz-option[data-option="${currentSelectedOption}"]`);
          if (selectedEl) selectedEl.classList.add('wrong');

          const correctEl = card.querySelector(`.quiz-option[data-option="${correct}"]`);
          if (correctEl) correctEl.classList.add('correct');

          if (feedback) {
            feedback.className = 'quiz-feedback wrong-feedback show';
            if (feedbackIcon) feedbackIcon.textContent = '⚠️';
            if (feedbackTitle) feedbackTitle.textContent = 'Resposta incorreta. Veja o gabarito oficial e a análise abaixo:';
          }
          if (selectHint) {
            selectHint.textContent = '❌ Não foi dessa vez. Estude os comentários abaixo para fixar o conteúdo!';
            selectHint.style.color = '#f87171';
          }
        }

        // Rolagem suave até a área de feedback
        if (feedback) {
          setTimeout(() => {
            feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }, 150);
        }
      });
    }

    // Botão "Refazer questão"
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        isChecked = false;
        currentSelectedOption = null;

        options.forEach(o => {
          o.classList.remove('selected', 'correct', 'wrong', 'disabled');
          o.setAttribute('aria-checked', 'false');
        });

        if (checkBtn) checkBtn.disabled = true;
        if (feedback) feedback.className = 'quiz-feedback';
        if (selectHint) {
          selectHint.textContent = 'Selecione uma alternativa acima para conferir';
          selectHint.style.color = 'var(--text-muted)';
        }

        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  });

  // Inicialização do filtro por abas do ENEM (Cinética vs Equilíbrio)
  initEnemCategoryFilter();
}

function initEnemCategoryFilter() {
  const tabs = document.querySelectorAll('.enem-tab');
  const groups = document.querySelectorAll('.quiz-category-group');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      groups.forEach(group => {
        const groupType = group.dataset.group;
        if (filter === 'all' || groupType === filter) {
          group.classList.remove('hidden');
          group.style.opacity = '0';
          group.style.transform = 'translateY(10px)';
          setTimeout(() => {
            group.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
          }, 30);
        } else {
          group.classList.add('hidden');
        }
      });
    });
  });
}

// =============================================
// REVIEW QUIZZES
// =============================================
function initReviewQuizzes() {
  document.querySelectorAll('.review-quiz-card').forEach(card => {
    const options = card.querySelectorAll('.review-option');
    const feedback = card.querySelector('.review-feedback');
    const correct = card.dataset.correct;

    options.forEach(option => {
      option.addEventListener('click', () => {
        if (option.classList.contains('disabled')) return;
        options.forEach(o => o.classList.add('disabled'));

        const selected = option.dataset.option;
        if (selected === correct) {
          option.classList.add('correct');
          if (feedback) {
            feedback.className = 'review-feedback show';
            feedback.style.background = 'rgba(34, 197, 94, 0.08)';
            feedback.style.borderColor = 'rgba(34, 197, 94, 0.2)';
            feedback.style.color = '#86efac';
          }
        } else {
          option.classList.add('wrong');
          options.forEach(o => {
            if (o.dataset.option === correct) o.classList.add('correct');
          });
          if (feedback) {
            feedback.className = 'review-feedback show';
            feedback.style.background = 'rgba(239, 68, 68, 0.08)';
            feedback.style.borderColor = 'rgba(239, 68, 68, 0.2)';
            feedback.style.color = '#fca5a5';
          }
        }
      });
    });
  });
}

// =============================================
// pH INTERACTION
// =============================================
function initPHInteraction() {
  const segments = document.querySelectorAll('.ph-segment');
  const tooltip = document.getElementById('ph-tooltip');

  const phInfo = {
    0: 'Extremamente ácido — Ex: ácido de bateria',
    1: 'Muito ácido — Ex: ácido clorídrico concentrado',
    2: 'Muito ácido — Ex: suco de limão (~2,0), ácido gástrico',
    3: 'Ácido — Ex: vinagre (~3,0), refrigerantes',
    4: 'Ácido moderado — Ex: suco de tomate, chuva ácida',
    5: 'Levemente ácido — Ex: café (~5,0), banana',
    6: 'Levemente ácido — Ex: leite (~6,5), saliva',
    7: 'Neutro — Ex: água pura a 25 °C',
    8: 'Levemente básico — Ex: água do mar, clara de ovo',
    9: 'Básico — Ex: bicarbonato de sódio (~8,5–9,0)',
    10: 'Básico — Ex: sabonetes (~9,0–10,0), leite de magnésia',
    11: 'Bastante básico — Ex: amônia doméstica',
    12: 'Muito básico — Ex: água sanitária, cal',
    13: 'Extremamente básico — Ex: soda cáustica diluída',
    14: 'Extremamente básico — Ex: soda cáustica concentrada'
  };

  segments.forEach(seg => {
    seg.addEventListener('mouseenter', (e) => {
      const ph = seg.dataset.ph;
      if (tooltip) {
        tooltip.textContent = phInfo[ph] || `pH ${ph}`;
        tooltip.style.display = 'block';
      }
    });

    seg.addEventListener('mouseleave', () => {
      if (tooltip) tooltip.style.display = 'none';
    });
  });
}

// =============================================
// VIDEO CARDS
// =============================================
function initVideoCards() {
  setupVideoCard('video-experimento', VIDEO_EXPERIMENTO_URL, VIDEO_EXPERIMENTO_TITULO, VIDEO_EXPERIMENTO_SUBTITULO, VIDEO_EXPERIMENTO_DESCRICAO, VIDEO_EXPERIMENTO_EXPLICACAO);
  setupVideoCard('video-cotidiano', VIDEO_COTIDIANO_URL, VIDEO_COTIDIANO_TITULO, VIDEO_COTIDIANO_SUBTITULO, VIDEO_COTIDIANO_DESCRICAO, VIDEO_COTIDIANO_EXPLICACAO);
}

function setupVideoCard(cardId, url, titulo, subtitulo, descricao, explicacao) {
  const card = document.getElementById(cardId);
  if (!card) return;

  // Update text content
  const titleEl = card.querySelector('.video-title');
  const subtitleEl = card.querySelector('.video-subtitle');
  const descEl = card.querySelector('.video-desc');
  const explEl = card.querySelector('.video-explicacao');

  if (titleEl) titleEl.textContent = titulo;
  if (subtitleEl) subtitleEl.textContent = subtitulo;
  if (descEl) descEl.textContent = descricao;
  if (explEl) explEl.textContent = explicacao;

  // Handle video URL
  const placeholderEl = card.querySelector('.video-placeholder');
  const embedContainer = card.querySelector('.video-embed-container');

  if (url && url.trim() !== '') {
    const embedUrl = getYouTubeEmbedUrl(url);
    if (embedUrl && placeholderEl && embedContainer) {
      placeholderEl.style.display = 'none';
      embedContainer.style.display = 'block';
      embedContainer.innerHTML = `<iframe class="video-embed" src="${embedUrl}" title="${titulo}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;
    }
  }
}

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return `https://www.youtube.com/embed/${match[1]}`;
  }
  return null;
}

// =============================================
// TAB SYSTEM
// =============================================
function initTabSystem() {
  document.querySelectorAll('.tab-navigation').forEach(nav => {
    const buttons = nav.querySelectorAll('.tab-btn');
    const parent = nav.closest('.section') || nav.parentElement;
    const contents = parent.querySelectorAll('.tab-content');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(btn.dataset.tab);
        if (target) target.classList.add('active');
      });
    });
  });
}
