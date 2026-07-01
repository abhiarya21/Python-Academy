(function () {
  const TRACKS = window.CURRICULUM_TRACKS || [];
  const ALL_LESSONS = {};
  TRACKS.forEach(track => track.lessons.forEach(l => { ALL_LESSONS[l.id] = { ...l, trackId: track.id, trackTitle: track.title }; }));

  const state = {
    user: null,
    progress: { lessons: {}, totalXp: 0, streak: 0 },
    view: 'dashboard',
    lessonId: null
  };

  const el = id => document.getElementById(id);
  const viewRoot = el('viewRoot');

  // ---------- API helpers ----------
  async function api(path, opts) {
    const res = await fetch('/api' + path, Object.assign({
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin'
    }, opts));
    let body = null;
    try { body = await res.json(); } catch (e) { /* no body */ }
    if (!res.ok) throw new Error((body && body.error) || 'Request failed');
    return body;
  }

  async function loadProgress() {
    state.progress = await api('/progress');
    renderStats();
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function toast(msg) {
    const t = el('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
  }

  // ---------- Auth screen ----------
  function initAuthScreen() {
    document.querySelectorAll('.auth-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const isLogin = tab.dataset.tab === 'login';
        el('loginForm').hidden = !isLogin;
        el('signupForm').hidden = isLogin;
      });
    });

    el('loginForm').addEventListener('submit', async e => {
      e.preventDefault();
      el('loginError').textContent = '';
      try {
        const email = el('loginEmail').value;
        const password = el('loginPassword').value;
        const { user } = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
        await onAuthenticated(user);
      } catch (err) {
        el('loginError').textContent = err.message;
      }
    });

    el('signupForm').addEventListener('submit', async e => {
      e.preventDefault();
      el('signupError').textContent = '';
      try {
        const email = el('signupEmail').value;
        const password = el('signupPassword').value;
        const { user } = await api('/auth/signup', { method: 'POST', body: JSON.stringify({ email, password }) });
        await onAuthenticated(user);
      } catch (err) {
        el('signupError').textContent = err.message;
      }
    });

    el('logoutBtn').addEventListener('click', async () => {
      await api('/auth/logout', { method: 'POST' });
      state.user = null;
      el('authScreen').hidden = false;
      el('mainScreen').hidden = true;
      el('mainNav').hidden = true;
      el('statsBar').hidden = true;
    });
  }

  async function onAuthenticated(user) {
    state.user = user;
    el('authScreen').hidden = true;
    el('mainScreen').hidden = false;
    el('mainNav').hidden = false;
    el('statsBar').hidden = false;
    el('userEmailStat').textContent = user.email;
    await loadProgress();
    navigate('dashboard');
    window.PyRunner.preload(); // warm up in the background
  }

  // ---------- Top stats ----------
  function renderStats() {
    el('streakStat').textContent = '🔥 ' + state.progress.streak;
    el('xpStat').textContent = '⭐ ' + state.progress.totalXp + ' XP';
  }

  // ---------- Nav ----------
  function initNav() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });
  }

  function navigate(view, lessonId) {
    state.view = view;
    state.lessonId = lessonId || null;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.nav === view));
    if (view === 'dashboard') renderDashboard();
    else if (view === 'cheatsheet') renderCheatsheet();
    else if (view === 'lesson') renderLesson(lessonId);
    window.scrollTo(0, 0);
  }

  // ---------- Dashboard ----------
  function lessonStatus(lessonId) {
    const p = state.progress.lessons[lessonId];
    return p ? p.status : 'not_started';
  }

  function renderDashboard() {
    const badges = window.Gamification.computeBadges(TRACKS, state.progress.lessons);
    const badgesHtml = badges.map(b => `<span class="badge-chip ${b.unlocked ? '' : 'locked'}">${b.unlocked ? '🏅' : '🔒'} ${b.title}</span>`).join('');

    const tracksHtml = TRACKS.map(track => {
      const completedCount = track.lessons.filter(l => lessonStatus(l.id) === 'completed').length;
      const nodesHtml = track.lessons.map(l => {
        const status = lessonStatus(l.id);
        const icon = status === 'completed' ? '✓' : (status === 'in_progress' ? '…' : '·');
        return `
          <button class="lesson-node ${status}" data-lesson="${l.id}">
            <span class="node-badge">${icon}</span>
            <span class="node-body">
              <div class="node-title">${l.title}</div>
              <div class="node-meta">${l.estMinutes} min${status === 'completed' ? ' · completed' : ''}</div>
            </span>
            <span class="node-xp">+${l.exercises[0].xp} XP</span>
          </button>`;
      }).join('');
      return `
        <div class="track">
          <div class="track-header">
            <h2 class="track-title">${track.title}</h2>
            <span class="track-progress-label">${completedCount}/${track.lessons.length} completed</span>
          </div>
          <div class="track-path">${nodesHtml}</div>
        </div>`;
    }).join('');

    viewRoot.innerHTML = `
      <div class="dashboard-intro">
        <h1>Your Path</h1>
        <p>Work through each track top to bottom - every lesson is a short read plus real code you run and submit yourself.</p>
        <div class="badges-row">${badgesHtml}</div>
      </div>
      ${tracksHtml}
    `;

    viewRoot.querySelectorAll('.lesson-node').forEach(btn => {
      btn.addEventListener('click', () => navigate('lesson', btn.dataset.lesson));
    });
  }

  // ---------- Lesson view ----------
  function renderLesson(lessonId) {
    const lesson = ALL_LESSONS[lessonId];
    if (!lesson) { navigate('dashboard'); return; }
    const exercise = lesson.exercises[0];
    const saved = state.progress.lessons[lessonId];
    const isCompleted = saved && saved.status === 'completed';

    viewRoot.innerHTML = `
      <div class="lesson-view">
        <button class="lesson-back">&larr; Back to path</button>
        <div class="lesson-header">
          <div class="lesson-meta">${lesson.trackTitle}</div>
          <h1>${lesson.title}</h1>
          <div class="lesson-meta">${lesson.estMinutes} min read &middot; +${exercise.xp} XP</div>
        </div>

        ${isCompleted ? `<div class="lesson-complete-banner"><span>✓ Lesson completed</span><span>+${saved.xp} XP earned</span></div>` : ''}

        <div class="concept-card">
          ${lesson.concept}
          <div class="example-block">
            <h3>Try it</h3>
            <div class="cm-shell"><textarea id="exampleEditor"></textarea></div>
            <div class="example-controls">
              <button class="btn-run" id="runExampleBtn">▶ Run</button>
              <span class="loading-inline" id="exampleStatus"></span>
            </div>
            <div class="console-pane empty" id="exampleConsole">Output will appear here.</div>
          </div>
        </div>

        <div class="exercise-card">
          <h3>Your turn</h3>
          <div class="exercise-prompt">${exercise.prompt}</div>
          <div class="cm-shell"><textarea id="exerciseEditor"></textarea></div>
          <div class="run-row">
            <button class="btn-run" id="runExerciseBtn">▶ Run</button>
            <button class="btn-submit" id="submitExerciseBtn">Submit</button>
            <button class="btn-hint" id="hintBtn">💡 Hint</button>
            <span class="loading-inline" id="exerciseStatus"></span>
          </div>
          <div class="console-pane empty" id="exerciseConsole">Output will appear here.</div>
          <div class="test-results" id="testResults"></div>
          <div class="hints-box" id="hintsBox"></div>
        </div>
      </div>
    `;

    viewRoot.querySelector('.lesson-back').addEventListener('click', () => navigate('dashboard'));

    const exampleEditor = window.makeEditor(el('exampleEditor'), { value: lesson.example.code });
    const exerciseEditor = window.makeEditor(el('exerciseEditor'), { value: (saved && saved.code) || exercise.starterCode });

    el('runExampleBtn').addEventListener('click', () => runCode(exampleEditor.getValue(), el('exampleConsole'), el('exampleStatus'), el('runExampleBtn')));
    el('runExerciseBtn').addEventListener('click', () => runCode(exerciseEditor.getValue(), el('exerciseConsole'), el('exerciseStatus'), el('runExerciseBtn')));

    let hintIndex = 0;
    el('hintBtn').addEventListener('click', () => {
      if (hintIndex >= exercise.hints.length) { toast("That's all the hints for this one!"); return; }
      const div = document.createElement('div');
      div.className = 'hint-item';
      div.textContent = `Hint ${hintIndex + 1}: ${exercise.hints[hintIndex]}`;
      el('hintsBox').appendChild(div);
      hintIndex++;
    });

    let attempts = 0;
    el('submitExerciseBtn').addEventListener('click', () => submitExercise(lesson, exercise, exerciseEditor, () => attempts++, () => attempts));
  }

  async function runCode(code, consoleEl, statusEl, btn) {
    btn.disabled = true;
    statusEl.textContent = '';
    consoleEl.classList.remove('empty');
    consoleEl.textContent = 'Running...';
    try {
      const { stdout, error } = await window.PyRunner.run(code, msg => { statusEl.textContent = msg || ''; });
      if (error) {
        consoleEl.innerHTML = (stdout ? escapeHtml(stdout) : '') + `<span class="err-line">${escapeHtml(error)}</span>`;
      } else {
        consoleEl.textContent = stdout || '(no output - your code ran with nothing printed)';
      }
    } catch (err) {
      consoleEl.innerHTML = `<span class="err-line">${escapeHtml(err.message)}</span>`;
    } finally {
      btn.disabled = false;
      statusEl.textContent = '';
    }
  }

  async function submitExercise(lesson, exercise, editor, bumpAttempts, getAttempts) {
    const btn = el('submitExerciseBtn');
    const statusEl = el('exerciseStatus');
    const consoleEl = el('exerciseConsole');
    const resultsEl = el('testResults');
    btn.disabled = true;
    consoleEl.classList.remove('empty');
    consoleEl.textContent = 'Grading...';
    resultsEl.innerHTML = '';
    try {
      const code = editor.getValue();
      const result = await window.PyRunner.runExercise(code, exercise.hiddenTests, msg => { statusEl.textContent = msg || ''; });

      if (result.error) {
        consoleEl.innerHTML = (result.stdout ? escapeHtml(result.stdout) : '') + `<span class="err-line">${escapeHtml(result.error)}</span>`;
        bumpAttempts();
        toast('Your code hit an error - check the console output below.');
        return;
      }

      consoleEl.textContent = result.stdout || '(no output printed)';
      resultsEl.innerHTML = result.results.map((r, i) => `
        <div class="test-row ${r.passed ? 'pass' : 'fail'}">
          <span>${r.passed ? '✓' : '✗'}</span>
          <span>${r.passed ? `Check ${i + 1} passed.` : escapeHtml(r.message || `Check ${i + 1} failed.`)}</span>
        </div>`).join('');

      const allPassed = result.results.length > 0 && result.results.every(r => r.passed);
      if (allPassed) {
        const alreadyCompleted = state.progress.lessons[lesson.id] && state.progress.lessons[lesson.id].status === 'completed';
        await api('/progress/' + lesson.id, {
          method: 'POST',
          body: JSON.stringify({ status: 'completed', code, xpEarned: exercise.xp })
        });
        await loadProgress();
        if (!alreadyCompleted) {
          window.Gamification.confettiBurst();
          toast(`Lesson complete! +${exercise.xp} XP`);
        } else {
          toast('Nice - still correct!');
        }
        renderLesson(lesson.id);
      } else {
        bumpAttempts();
        await api('/progress/' + lesson.id, {
          method: 'POST',
          body: JSON.stringify({ status: 'in_progress', code, xpEarned: 0 })
        });
        if (getAttempts() >= 2) {
          toast('Stuck? Try the hints, or re-read the concept above.');
        }
      }
    } catch (err) {
      consoleEl.innerHTML = `<span class="err-line">${escapeHtml(err.message)}</span>`;
    } finally {
      btn.disabled = false;
      statusEl.textContent = '';
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // ---------- Cheat sheet ----------
  function renderCheatsheet() {
    const entries = [];
    TRACKS.forEach(track => track.lessons.forEach(l => entries.push({ track: track.title, title: l.title, summary: l.cheatSummary })));

    function renderList(filter) {
      const f = (filter || '').toLowerCase();
      const filtered = entries.filter(e => !f || e.title.toLowerCase().includes(f) || e.summary.toLowerCase().includes(f) || e.track.toLowerCase().includes(f));
      el('cheatList').innerHTML = filtered.map(e => `
        <div class="cheat-entry">
          <div class="cheat-track">${e.track}</div>
          <h3>${e.title}</h3>
          <div>${e.summary}</div>
        </div>`).join('') || '<p>No matches. Try a different search term.</p>';
    }

    viewRoot.innerHTML = `
      <h1>Cheat Sheet</h1>
      <p>A quick-reference summary of every lesson - search to jump straight to what you need.</p>
      <input type="text" class="cheatsheet-search" id="cheatSearch" placeholder="Search e.g. 'loop', 'dictionary', 'decorator'...">
      <div id="cheatList"></div>
    `;
    renderList('');
    el('cheatSearch').addEventListener('input', e => renderList(e.target.value));
  }

  // ---------- Boot ----------
  async function boot() {
    initAuthScreen();
    initNav();
    try {
      const { user } = await api('/auth/me');
      await onAuthenticated(user);
    } catch (e) {
      el('authScreen').hidden = false;
    }
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
