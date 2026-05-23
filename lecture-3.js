/**
 * Python Tkinter + Pandas Educational Website
 * Main JavaScript — demos, quiz, theme, navigation
 * Made By Alfred Ramzy (Alfredo)
 */

(function () {
  'use strict';

  // ===== Scroll Progress =====
  const progressBar = document.querySelector('.scroll-progress__bar');

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = progress + '%';
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // ===== Theme Toggle =====
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('edu-theme') || 'light';

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('edu-theme', theme);
    if (themeToggle) {
      themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
      themeToggle.setAttribute('aria-label', theme === 'dark' ? 'وضع فاتح' : 'وضع داكن');
    }
  }

  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // ===== Teacher Mode =====
  const teacherToggle = document.getElementById('teacherToggle');

  function setTeacherMode(on) {
    document.body.classList.toggle('teacher-mode', on);
    localStorage.setItem('edu-teacher', on ? '1' : '0');
    if (teacherToggle) {
      teacherToggle.textContent = on ? '📖' : '👨‍🏫';
      teacherToggle.setAttribute('aria-label', on ? 'وضع عادي' : 'وضع المعلم');
      teacherToggle.classList.toggle('active', on);
    }
  }

  if (localStorage.getItem('edu-teacher') === '1') setTeacherMode(true);

  if (teacherToggle) {
    teacherToggle.addEventListener('click', () => {
      setTeacherMode(!document.body.classList.contains('teacher-mode'));
    });
  }

  // ===== Mobile Nav =====
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav__links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // ===== Active Nav Link on Scroll =====
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav__links a');

  function updateActiveNav() {
    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navAnchors.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ===== Copy Code Buttons =====
  document.querySelectorAll('.btn-copy').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const block = btn.closest('.code-block');
      const code = block?.querySelector('code')?.textContent;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.trim());
        btn.textContent = 'تم النسخ ✓';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = 'نسخ';
          btn.classList.remove('copied');
        }, 2000);
      } catch {
        btn.textContent = 'فشل النسخ';
      }
    });
  });

  // ===== Cheat Sheet Tabs =====
  document.querySelectorAll('.tabs').forEach((tabGroup) => {
    const buttons = tabGroup.querySelectorAll('.tab-btn');
    const panelId = tabGroup.dataset.panels;
    const panels = panelId
      ? document.querySelectorAll(`[data-tab-group="${panelId}"]`)
      : tabGroup.parentElement.querySelectorAll('.tab-panel');

    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        if (panels[i]) panels[i].classList.add('active');
      });
    });
  });

  // ===== Geometry Interactive Demo =====
  const geoWidth = document.getElementById('geoWidth');
  const geoHeight = document.getElementById('geoHeight');
  const geoX = document.getElementById('geoX');
  const geoY = document.getElementById('geoY');
  const geoOutput = document.getElementById('geoOutput');
  const geoPreview = document.getElementById('geoPreview');
  const geoCanvas = document.getElementById('geoCanvas');

  function updateGeometry() {
    if (!geoWidth) return;
    const w = parseInt(geoWidth.value, 10);
    const h = parseInt(geoHeight.value, 10);
    const x = parseInt(geoX.value, 10);
    const y = parseInt(geoY.value, 10);
    const str = `${w}x${h}+${x}+${y}`;
    if (geoOutput) geoOutput.textContent = `"${str}"`;
    const wVal = document.getElementById('geoWidthVal');
    const hVal = document.getElementById('geoHeightVal');
    const xVal = document.getElementById('geoXVal');
    const yVal = document.getElementById('geoYVal');
    if (wVal) wVal.textContent = w;
    if (hVal) hVal.textContent = h;
    if (xVal) xVal.textContent = x;
    if (yVal) yVal.textContent = y;

    if (geoPreview) {
      const scale = 0.35;
      geoPreview.style.width = Math.max(120, w * scale) + 'px';
      geoPreview.style.minHeight = Math.max(80, h * scale) + 'px';
      const badge = geoPreview.querySelector('.gui-window__size-badge');
      if (badge) badge.textContent = `${w} × ${h}`;
      const title = geoPreview.querySelector('.gui-window__title');
      if (title) title.textContent = 'Hello Python';
    }

    if (geoCanvas && geoPreview) {
      const canvasRect = geoCanvas.getBoundingClientRect();
      const maxX = canvasRect.width - geoPreview.offsetWidth - 10;
      const maxY = canvasRect.height - geoPreview.offsetHeight - 10;
      const posX = Math.min(maxX, Math.max(5, (x / 800) * maxX));
      const posY = Math.min(maxY, Math.max(5, (y / 600) * maxY));
      geoPreview.style.position = 'absolute';
      geoPreview.style.left = posX + 'px';
      geoPreview.style.top = posY + 'px';
    }
  }

  [geoWidth, geoHeight, geoX, geoY].forEach((el) => {
    if (el) el.addEventListener('input', updateGeometry);
  });
  updateGeometry();

  // ===== Button Command Demo =====
  const cmdBtn = document.getElementById('cmdDemoBtn');
  const cmdOutput = document.getElementById('cmdDemoOutput');

  if (cmdBtn && cmdOutput) {
    cmdBtn.addEventListener('click', () => {
      cmdOutput.textContent = 'Hello!';
      cmdOutput.style.color = '#059669';
      cmdOutput.style.fontWeight = '600';
    });
  }

  // ===== Message Box Demo =====
  const msgboxBtn = document.getElementById('msgboxDemoBtn');
  const msgboxOverlay = document.getElementById('msgboxOverlay');
  const msgboxClose = document.getElementById('msgboxClose');

  if (msgboxBtn && msgboxOverlay) {
    msgboxBtn.addEventListener('click', () => msgboxOverlay.classList.add('active'));
  }
  if (msgboxClose) {
    msgboxClose.addEventListener('click', () => msgboxOverlay.classList.remove('active'));
  }
  if (msgboxOverlay) {
    msgboxOverlay.addEventListener('click', (e) => {
      if (e.target === msgboxOverlay) msgboxOverlay.classList.remove('active');
    });
  }

  // ===== Program 1: Press A Button =====
  const prog1Java = document.getElementById('prog1Java');
  const prog1Python = document.getElementById('prog1Python');
  const prog1Output = document.getElementById('prog1Output');

  if (prog1Java) {
    prog1Java.addEventListener('click', () => {
      prog1Output.textContent = 'You Pressed Java Button';
    });
  }
  if (prog1Python) {
    prog1Python.addEventListener('click', () => {
      prog1Output.textContent = 'You Pressed Python Button';
    });
  }

  // ===== Program 2: User Info Form =====
  const prog2Submit = document.getElementById('prog2Submit');
  const prog2Output = document.getElementById('prog2Output');

  if (prog2Submit) {
    prog2Submit.addEventListener('click', () => {
      const name = document.getElementById('prog2Name')?.value || '';
      const pass = document.getElementById('prog2Pass')?.value || '';
      const email = document.getElementById('prog2Email')?.value || '';
      if (!name && !pass && !email) {
        prog2Output.textContent = 'من فضلك املأ الحقول';
        return;
      }
      prog2Output.innerHTML =
        `الاسم: ${escapeHtml(name)}<br>الباسورد: ${escapeHtml(pass)}<br>الإيميل: ${escapeHtml(email)}`;
    });
  }

  // ===== Program 3: BMI Calculator =====
  const bmiWeight = document.getElementById('bmiWeight');
  const bmiHeight = document.getElementById('bmiHeight');
  const bmiCompute = document.getElementById('bmiCompute');
  const bmiClear = document.getElementById('bmiClear');
  const bmiResult = document.getElementById('bmiResult');

  const BMI_CATEGORIES = [
    { max: 16, label: 'Seriously Underweight — نحيف جداً' },
    { max: 18, label: 'Underweight — نحيف' },
    { max: 24, label: 'Normal — طبيعي' },
    { max: 29, label: 'Overweight — زيادة وزن' },
    { max: 35, label: 'Seriously Overweight — زيادة خطيرة' },
    { max: Infinity, label: 'Gravely Overweight — خطير جداً' }
  ];

  function getBmiCategory(bmi) {
    for (const cat of BMI_CATEGORIES) {
      if (bmi < cat.max) return cat.label;
    }
    return BMI_CATEGORIES[BMI_CATEGORIES.length - 1].label;
  }

  if (bmiCompute) {
    bmiCompute.addEventListener('click', () => {
      const w = parseFloat(bmiWeight?.value);
      const h = parseFloat(bmiHeight?.value);
      if (!w || !h || h <= 0) {
        bmiResult.textContent = 'أدخل وزن وطول صحيحين';
        return;
      }
      const bmi = w / (h * h);
      bmiResult.innerHTML = `<strong>BMI: ${bmi.toFixed(2)}</strong><br>${getBmiCategory(bmi)}`;
    });
  }

  if (bmiClear) {
    bmiClear.addEventListener('click', () => {
      if (bmiWeight) bmiWeight.value = '';
      if (bmiHeight) bmiHeight.value = '';
      if (bmiResult) bmiResult.textContent = '';
    });
  }

  // ===== Program 4: Guess Number =====
  let secretNumber = Math.floor(Math.random() * 101);
  const guessInput = document.getElementById('guessInput');
  const guessBtn = document.getElementById('guessBtn');
  const guessReset = document.getElementById('guessReset');
  const guessOutput = document.getElementById('guessOutput');
  const guessCount = document.getElementById('guessCount');
  let attempts = 0;

  function resetGuessGame() {
    secretNumber = Math.floor(Math.random() * 101);
    attempts = 0;
    if (guessInput) guessInput.value = '';
    if (guessOutput) guessOutput.textContent = 'خمن رقم من 0 لـ 100';
    if (guessCount) guessCount.textContent = 'المحاولات: 0';
  }

  if (guessBtn) {
    guessBtn.addEventListener('click', () => {
      const val = parseInt(guessInput?.value, 10);
      if (isNaN(val) || val < 0 || val > 100) {
        guessOutput.textContent = '❌ رقم غير صالح! لازم يكون من 0 لـ 100';
        return;
      }
      attempts++;
      if (guessCount) guessCount.textContent = 'المحاولات: ' + attempts;
      if (val < secretNumber) guessOutput.textContent = '⬆️ الرقم أكبر من كده!';
      else if (val > secretNumber) guessOutput.textContent = '⬇️ الرقم أصغر من كده!';
      else guessOutput.textContent = '🎉 مبروك! خمنت صح في ' + attempts + ' محاولة!';
    });
  }

  if (guessReset) guessReset.addEventListener('click', resetGuessGame);
  resetGuessGame();

  // ===== Program 5: Add Two Numbers =====
  const addNum1 = document.getElementById('addNum1');
  const addNum2 = document.getElementById('addNum2');
  const addBtn = document.getElementById('addBtn');
  const addClear = document.getElementById('addClear');
  const addResult = document.getElementById('addResult');

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const a = parseFloat(addNum1?.value);
      const b = parseFloat(addNum2?.value);
      if (isNaN(a) || isNaN(b)) {
        addResult.textContent = 'أدخل رقمين صح';
        return;
      }
      addResult.textContent = 'النتيجة: ' + (a + b);
    });
  }

  if (addClear) {
    addClear.addEventListener('click', () => {
      if (addNum1) addNum1.value = '';
      if (addNum2) addNum2.value = '';
      if (addResult) addResult.value = '';
      if (addResult.tagName !== 'INPUT') addResult.textContent = '';
    });
  }

  // ===== Program 6: Calculator =====
  const calcN1 = document.getElementById('calcN1');
  const calcN2 = document.getElementById('calcN2');
  const calcResult = document.getElementById('calcResult');

  function calcOp(op) {
    const a = parseFloat(calcN1?.value);
    const b = parseFloat(calcN2?.value);
    if (isNaN(a) || isNaN(b)) return;
    let result;
    switch (op) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': result = b !== 0 ? a / b : 'خطأ: قسمة على صفر'; break;
      default: return;
    }
    if (calcResult) calcResult.value = result;
  }

  document.querySelectorAll('[data-calc-op]').forEach((btn) => {
    btn.addEventListener('click', () => calcOp(btn.dataset.calcOp));
  });

  const calcClear = document.getElementById('calcClear');
  const calcExit = document.getElementById('calcExit');

  if (calcClear) {
    calcClear.addEventListener('click', () => {
      [calcN1, calcN2, calcResult].forEach((el) => { if (el) el.value = ''; });
    });
  }

  if (calcExit) {
    calcExit.addEventListener('click', () => {
      const win = document.getElementById('calcDemoWindow');
      if (win) win.style.opacity = '0.5';
      setTimeout(() => { if (win) win.style.opacity = '1'; }, 500);
    });
  }

  // ===== Quiz =====
  const QUIZ_QUESTIONS = [
    {
      q: 'إيه اللي بيعمل النافذة الرئيسية في Tkinter؟',
      options: ['Label()', 'Tk()', 'mainloop()', 'pack()'],
      correct: 1
    },
    {
      q: 'geometry("400x300") معناها إيه؟',
      options: ['400 عمود و 300 صف', 'عرض 400 وارتفاع 300', 'موقع X و Y', 'حجم الخط'],
      correct: 1
    },
    {
      q: 'ليه بنستخدم mainloop()؟',
      options: ['عشان نمسح النافذة', 'عشان النافذة تفضل شغالة وتستنى الأحداث', 'عشان نقرأ الإدخال', 'عشان نغير اللون'],
      correct: 1
    },
    {
      q: 'Label بيستخدم لإيه؟',
      options: ['كتابة نص من المستخدم', 'عرض نص أو صورة', 'زرار', 'إطار'],
      correct: 1
    },
    {
      q: 'إزاي نقرأ اللي المستخدم كتبه في Entry؟',
      options: ['label.config()', 'E1.get()', 'E1.pack()', 'E1.delete()'],
      correct: 1
    },
    {
      q: 'الصح في Button: command=hello ولا command=hello()؟',
      options: ['command=hello()', 'command=hello', 'الاتنين صح', 'مفيش command'],
      correct: 1
    },
    {
      q: 'config(text="...") بيستخدم مع إيه؟',
      options: ['Entry', 'Label', 'Frame', 'mainloop'],
      correct: 1
    },
    {
      q: 'E1.delete(0, \'end\') بتعمل إيه؟',
      options: ['تحط قيمة', 'تمسح محتوى Entry', 'تقرأ القيمة', 'تغلق البرنامج'],
      correct: 1
    },
    {
      q: 'E1.insert(0, value) بتعمل إيه؟',
      options: ['تمسح', 'تحط قيمة جوه Entry', 'تقرأ', 'تعرض popup'],
      correct: 1
    },
    {
      q: 'Radiobutton vs Checkbutton — الصح إيه؟',
      options: ['الاتنين لاختيار متعدد', 'Radio = واحد بس، Check = أكتر من واحد', 'مفيش فرق', 'Check = واحد بس'],
      correct: 1
    },
    {
      q: 'Frame بيعمل إيه؟',
      options: ['يعرض رسالة', 'حاوية لتنظيم الويدجتس', 'يقرأ CSV', 'يولّد رقم عشوائي'],
      correct: 1
    },
    {
      q: 'في لعبة التخمين، الرقم العشوائي لازم يتولد فين؟',
      options: ['جوه الدالة كل مرة', 'مرة واحدة برة الدالة', 'جوه mainloop', 'مش مهم'],
      correct: 1
    },
    {
      q: 'pd.read_csv() بتعمل إيه؟',
      options: ['تحفظ ملف', 'تقرأ ملف CSV لـ DataFrame', 'تمسح الصفوف', 'تعرض إحصائيات'],
      correct: 1
    },
    {
      q: 'dropna() بتعمل إيه؟',
      options: ['تمسح الصفوف اللي فيها قيم ناقصة', 'تضيف صفوف', 'تكرر الصفوف', 'تحفظ CSV'],
      correct: 0
    },
    {
      q: 'df.duplicated() بتعمل إيه؟',
      options: ['تمسح التكرار', 'تعرض الصفوف المكررة True/False', 'تقرأ CSV', 'تغير الأنواع'],
      correct: 1
    },
    {
      q: 'to_csv(..., index=False) معناها إيه؟',
      options: ['احفظ أرقام الصفوف', 'متاحفظش أرقام الصفوف', 'اقرأ الملف', 'امسح الملف'],
      correct: 1
    },
    {
      q: 'pack() لازم تعمل إيه؟',
      options: ['تخلي الويدجت يظهر على الشاشة', 'تقفل البرنامج', 'تقرأ ملف', 'تغير العنوان'],
      correct: 0
    }
  ];

  let quizIndex = 0;
  let quizScore = 0;
  const quizContainer = document.getElementById('quizContainer');
  const quizQuestionEl = document.getElementById('quizQuestion');
  const quizOptionsEl = document.getElementById('quizOptions');
  const quizProgressBar = document.getElementById('quizProgressBar');
  const quizNext = document.getElementById('quizNext');
  const quizResult = document.getElementById('quizResult');
  const quizScoreEl = document.getElementById('quizScore');
  const quizRestart = document.getElementById('quizRestart');

  function renderQuizQuestion() {
    if (!quizQuestionEl || quizIndex >= QUIZ_QUESTIONS.length) return;
    const q = QUIZ_QUESTIONS[quizIndex];
    quizQuestionEl.innerHTML = `<p><strong>سؤال ${quizIndex + 1} من ${QUIZ_QUESTIONS.length}</strong></p><p>${q.q}</p>`;
    quizOptionsEl.innerHTML = q.options
      .map(
        (opt, i) =>
          `<li><label><input type="radio" name="quizAnswer" value="${i}"><span>${opt}</span></label></li>`
      )
      .join('');
    if (quizProgressBar) {
      quizProgressBar.style.width = (quizIndex / QUIZ_QUESTIONS.length) * 100 + '%';
    }
    quizNext.textContent = quizIndex === QUIZ_QUESTIONS.length - 1 ? 'عرض النتيجة' : 'التالي';
  }

  function startQuiz() {
    quizIndex = 0;
    quizScore = 0;
    if (quizResult) quizResult.classList.remove('active');
    if (quizContainer) quizContainer.classList.remove('hidden');
    renderQuizQuestion();
  }

  if (quizNext) {
    quizNext.addEventListener('click', () => {
      const selected = document.querySelector('input[name="quizAnswer"]:checked');
      if (!selected) {
        alert('اختار إجابة الأول');
        return;
      }
      if (parseInt(selected.value, 10) === QUIZ_QUESTIONS[quizIndex].correct) quizScore++;

      quizIndex++;
      if (quizIndex >= QUIZ_QUESTIONS.length) {
        showQuizResult();
      } else {
        renderQuizQuestion();
      }
    });
  }

  function showQuizResult() {
    const wrap = quizContainer?.querySelector('.quiz-question-wrap');
    if (wrap) wrap.style.display = 'none';
    if (quizNext) quizNext.style.display = 'none';
    if (quizResult) {
      quizResult.classList.add('active');
      const pct = Math.round((quizScore / QUIZ_QUESTIONS.length) * 100);
      if (quizScoreEl) {
        quizScoreEl.textContent = `${quizScore} / ${QUIZ_QUESTIONS.length}`;
      }
      const msg = document.getElementById('quizMessage');
      if (msg) {
        if (pct >= 90) msg.textContent = 'ممتاز! أنت جاهز للامتحان 🌟';
        else if (pct >= 70) msg.textContent = 'كويس! راجع الأجزاء اللي غلطت فيها';
        else msg.textContent = 'محتاج تراجع الشرح تاني — متستسلمش!';
      }
      if (quizProgressBar) quizProgressBar.style.width = '100%';
    }
  }

  if (quizRestart) {
    quizRestart.addEventListener('click', () => {
      const wrap = quizContainer?.querySelector('.quiz-question-wrap');
      if (wrap) {
        wrap.classList.remove('hidden');
        wrap.style.display = '';
      }
      if (quizNext) {
        quizNext.classList.remove('hidden');
        quizNext.style.display = '';
      }
      if (quizResult) quizResult.classList.remove('active');
      startQuiz();
    });
  }

  // Start quiz when section visible or on load
  if (quizQuestionEl) startQuiz();

  // ===== Helper =====
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ===== Fade-in on scroll =====
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('fade-in');
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.card, .demo-panel, .widget-card').forEach((el) => {
    observer.observe(el);
  });

})();
