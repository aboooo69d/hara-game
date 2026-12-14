const STORAGE_KEYS = {
  players: 'hara_players_v2',
  customQuestions: 'hara_custom_questions_v2',
  sound: 'hara_sound_enabled_v2',
  battle: 'hara_battle_state_v2'
};

const defaultQuestions = {
  confession: [
    'مين أكثر واحد في الشلة يسوي نفسه بريء؟',
    'إيش أكثر موقف محرج صار لك قدام أصحابك؟',
    'لو تبدّل حياتك مع أحد من الشلة ليوم، مين تختار؟',
    'إيش كذبة بسيطة قلتها وانكشفت بسرعة؟',
    'مين أكثر واحد يتأخر على اللمة ويجيب أعذار جاهزة؟',
    'إيش عادة غريبة عندك وما أحد يعرفها؟',
    'مين أكثر واحد يضحك في الوقت الغلط؟',
    'إيش أغرب رسالة أرسلتها بالغلط ولمين؟',
    'لو انقطعت الكهرباء والإنترنت أسبوع، مين أول واحد في الشلة بتدور عليه؟',
    'إيش أكثر أكلة تسوي نفسك تحبها مجاملةً؟'
  ],
  challenge: [
    'قلّد واحد من الشلة لمدة 20 ثانية بدون ذكر اسمه.',
    'تكلّم باللغة العربية الفصحى لمدة 45 ثانية كاملة!',
    'خلّ الشلة تختار لك لقبًا مضحكًا لنهاية الجلسة.',
    'احكِ موقفًا مضحكًا صار لك بدون ما تبتسم أو تضحك.',
    'سوّ إعلانًا ارتجاليًا حماسياً لأقرب غرض موجود قدامك.',
    'امدح كل شخص في اللمة بكلمة واحدة مختلفة.',
    'مثّل فيلمًا أو مسلسلًا مشهورًا بدون كلام وخليهم يخمّنوا.',
    'عدّ من 20 إلى 1 بالعكس بأسرع ما عندك بدون غلطة.',
    'ارسل إيموجي عشوائي لأول محادثة عندك واشرح لهم السبب.',
    'غنّ مطلع أغنية معروفة بأسلوب نشرة الأخبار!'
  ]
};

const penalties = [
  'اشرب كوب ماء كامل دفعة واحدة!',
  'خلّ اللي على يمينك يختار لك صورة رمزية أو حالة لمدة ساعة.',
  'صفّق بحماس وامدح نفسك لمدة 15 ثانية.',
  'اجلس بدون ما تلمس جوالك لمدة 10 دقائق كاملة.',
  'اعترف بأكثر شيء تخاف منه بصراحة.',
  'سوي 10 تمارين ضغط أو قفز في مكانك!'
];

// Application State
let customQuestions = loadFromStorage(STORAGE_KEYS.customQuestions, {
  confession: [],
  challenge: []
});

let players = loadFromStorage(STORAGE_KEYS.players, [
  { id: 'p1', name: 'حمود', score: 0, penalties: 0, team: 'A' },
  { id: 'p2', name: 'معتز', score: 0, penalties: 0, team: 'A' },
  { id: 'p3', name: 'أسامة', score: 0, penalties: 0, team: 'B' },
  { id: 'p4', name: 'دابي', score: 0, penalties: 0, team: 'B' }
]);

let battleState = loadFromStorage(STORAGE_KEYS.battle, {
  mode: 'solo', // 'solo' | 'teams'
  teamAName: 'الحارة الشرقية',
  teamBName: 'الحارة الغربية',
  teamAScore: 0,
  teamBScore: 0,
  completedCount: 0,
  logs: []
});

let soundEnabled = loadFromStorage(STORAGE_KEYS.sound, true);
let activePlayerId = players[0]?.id || null;
let roundNumber = 1;

// Hero Card Preview State
let heroPreviewMode = 'confession';
let heroPreviewIndex = 0;

// Dialog & Timer State
let activeGame = 'confession';
let currentQuestion = '';
let previousQuestionIndex = -1;
let timerDuration = 20;
let timerRemaining = 20;
let timerInterval = null;

// DOM Elements
const soundToggleBtn = document.querySelector('#sound-toggle');
const soundIconEl = document.querySelector('#sound-icon');

// Hero Elements
const heroMainCard = document.querySelector('#hero-main-card');
const heroMiniCard = document.querySelector('#hero-mini-card');
const cycleHeroBtn = document.querySelector('#cycle-hero-card');
const heroCardBadge = document.querySelector('#hero-card-badge');
const heroCardCounter = document.querySelector('#hero-card-counter');
const heroCardIcon = document.querySelector('#hero-card-icon');
const heroCardQuestion = document.querySelector('#hero-card-question');
const heroCardMode = document.querySelector('#hero-card-mode');
const heroMiniIcon = document.querySelector('#hero-mini-icon');
const heroMiniTitle = document.querySelector('#hero-mini-title');
const heroMiniSub = document.querySelector('#hero-mini-sub');
const heroAvatarsEl = document.querySelector('#hero-avatars');
const heroSquadSummaryEl = document.querySelector('#hero-squad-summary');

// Squad & Team Elements
const modeSoloBtn = document.querySelector('#mode-solo-btn');
const modeTeamsBtn = document.querySelector('#mode-teams-btn');
const teamsBattleBoard = document.querySelector('#teams-battle-board');
const teamANameInput = document.querySelector('#team-a-name');
const teamBNameInput = document.querySelector('#team-b-name');
const teamAScoreEl = document.querySelector('#team-a-score');
const teamBScoreEl = document.querySelector('#team-b-score');
const playerTeamSelect = document.querySelector('#player-team-select');
const addPlayerForm = document.querySelector('#add-player-form');
const playerNameInput = document.querySelector('#player-name-input');
const playersGrid = document.querySelector('#players-grid');
const pickRandomPlayerBtn = document.querySelector('#pick-random-player');
const resetScoresBtn = document.querySelector('#reset-scores-btn');
const currentTurnNameEl = document.querySelector('#current-turn-name');
const currentTurnTeamEl = document.querySelector('#current-turn-team');
const roundCounterEl = document.querySelector('#round-counter');

// Activity Log Elements
const activityFeedBox = document.querySelector('#activity-feed-box');
const activityList = document.querySelector('#activity-list');
const clearLogBtn = document.querySelector('#clear-log-btn');

// Custom Questions Elements
const customQuestionForm = document.querySelector('#custom-question-form');
const customCategorySelect = document.querySelector('#custom-category');
const customTextInput = document.querySelector('#custom-text');
const customItemsList = document.querySelector('#custom-items-list');
const customTotalCountEl = document.querySelector('#custom-total-count');
const clearCustomBtn = document.querySelector('#clear-custom-btn');
const confessionCountTag = document.querySelector('#confession-count-tag');
const challengeCountTag = document.querySelector('#challenge-count-tag');

// Play Dialog Elements
const playDialog = document.querySelector('#play-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogEyebrow = document.querySelector('#dialog-eyebrow');
const dialogPlayerPill = document.querySelector('#dialog-player-pill');
const dialogIcon = document.querySelector('#dialog-icon');
const dialogSubtitle = document.querySelector('#dialog-subtitle');
const copyStatus = document.querySelector('#copy-status');
const timerBox = document.querySelector('#timer-box');
const timerDisplay = document.querySelector('#timer-display');
const timerFill = document.querySelector('#timer-fill');
const timerToggleBtn = document.querySelector('#timer-toggle-btn');
const timerResetBtn = document.querySelector('#timer-reset-btn');
const presetBtns = document.querySelectorAll('.preset-btn');
const penaltyBox = document.querySelector('#penalty-box');
const penaltyText = document.querySelector('#penalty-text');

// Summary Dialog Elements
const summaryDialog = document.querySelector('#summary-dialog');
const openSummaryBtn = document.querySelector('#open-summary-btn');
const closeSummaryBtn = document.querySelector('#close-summary-btn');
const summaryWinnerLabel = document.querySelector('#summary-winner-label');
const summaryWinnerName = document.querySelector('#summary-winner-name');
const summaryWinnerScore = document.querySelector('#summary-winner-score');
const statTopPlayer = document.querySelector('#stat-top-player');
const statTopPenalties = document.querySelector('#stat-top-penalties');
const statCompletedCount = document.querySelector('#stat-completed-count');
const statRoundsCount = document.querySelector('#stat-rounds-count');
const summaryStandings = document.querySelector('#summary-standings');
const shareSummaryBtn = document.querySelector('#share-summary-btn');
const newSessionFromSummaryBtn = document.querySelector('#new-session-from-summary');
const summaryCopyStatus = document.querySelector('#summary-copy-status');

// Helpers
function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function saveBattleState() {
  saveToStorage(STORAGE_KEYS.battle, battleState);
}

function getPool(mode) {
  return [...defaultQuestions[mode], ...(customQuestions[mode] || [])];
}

function playTone(freq = 520, duration = 0.09, type = 'sine') {
  if (!soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio context restrictions
  }
}

function addActivityLog(text) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('ar-YE', { hour: '2-digit', minute: '2-digit' });
  battleState.logs.unshift({ text, time: timeStr });
  battleState.logs = battleState.logs.slice(0, 6);
  saveBattleState();
  renderActivityLog();
renderExtras();
}

function renderActivityLog() {
  if (!battleState.logs || battleState.logs.length === 0) {
    activityFeedBox.hidden = true;
    return;
  }
  activityFeedBox.hidden = false;
  activityList.innerHTML = battleState.logs
    .map(item => `<li><span>${escapeHtml(item.text)}</span><time>${escapeHtml(item.time)}</time></li>`)
    .join('');
}

clearLogBtn.addEventListener('click', () => {
  battleState.logs = [];
  saveBattleState();
  renderActivityLog();
});

// Sound Toggle
function updateSoundUI() {
  soundToggleBtn.setAttribute('aria-pressed', String(soundEnabled));
  soundIconEl.textContent = soundEnabled ? '🔊' : '🔇';
}

soundToggleBtn.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  saveToStorage(STORAGE_KEYS.sound, soundEnabled);
  updateSoundUI();
  if (soundEnabled) playTone(660, 0.1);
});

// Hero Card Logic
function renderHeroCard() {
  const pool = getPool(heroPreviewMode);
  if (heroPreviewIndex >= pool.length) heroPreviewIndex = 0;

  const isChallenge = heroPreviewMode === 'challenge';
  heroMainCard.classList.toggle('is-challenge', isChallenge);
  heroCardBadge.textContent = isChallenge ? 'قدّها ولا لا؟' : 'جاهز تعترف؟';
  heroCardCounter.textContent = `${String(heroPreviewIndex + 1).padStart(2, '0')} / ${String(pool.length).padStart(2, '0')}`;
  heroCardIcon.textContent = isChallenge ? '⚡' : '؟';
  heroCardQuestion.textContent = pool[heroPreviewIndex];
  heroCardMode.textContent = isChallenge ? 'تحدي الحارة' : 'كرسي الاعتراف';

  heroMiniIcon.textContent = isChallenge ? '؟' : '⚡';
  heroMiniTitle.textContent = isChallenge ? 'كرسي الاعتراف' : 'تحدي الحارة';
  heroMiniSub.textContent = 'اضغط للتبديل بين اللعبتين';
}

cycleHeroBtn.addEventListener('click', () => {
  const pool = getPool(heroPreviewMode);
  heroPreviewIndex = (heroPreviewIndex + 1) % pool.length;
  renderHeroCard();
  playTone(580, 0.07);
});

heroMiniCard.addEventListener('click', () => {
  heroPreviewMode = heroPreviewMode === 'confession' ? 'challenge' : 'confession';
  heroPreviewIndex = 0;
  renderHeroCard();
  playTone(480, 0.08);
});

heroMainCard.addEventListener('click', () => {
  const pool = getPool(heroPreviewMode);
  openGame(heroPreviewMode, pool[heroPreviewIndex]);
});

heroMainCard.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    const pool = getPool(heroPreviewMode);
    openGame(heroPreviewMode, pool[heroPreviewIndex]);
  }
});

// Mode & Team Battle Logic
function renderBattleUI() {
  const isTeams = battleState.mode === 'teams';
  modeSoloBtn.classList.toggle('active', !isTeams);
  modeTeamsBtn.classList.toggle('active', isTeams);
  teamsBattleBoard.hidden = !isTeams;
  playerTeamSelect.hidden = !isTeams;

  teamANameInput.value = battleState.teamAName;
  teamBNameInput.value = battleState.teamBName;
  teamAScoreEl.textContent = battleState.teamAScore;
  teamBScoreEl.textContent = battleState.teamBScore;

  if (playerTeamSelect.options[0]) playerTeamSelect.options[0].textContent = battleState.teamAName;
  if (playerTeamSelect.options[1]) playerTeamSelect.options[1].textContent = battleState.teamBName;
}

modeSoloBtn.addEventListener('click', () => {
  battleState.mode = 'solo';
  saveBattleState();
  renderBattleUI();
  renderPlayers();
  playTone(500, 0.07);
});

modeTeamsBtn.addEventListener('click', () => {
  battleState.mode = 'teams';
  saveBattleState();
  renderBattleUI();
  renderPlayers();
  playTone(620, 0.08);
});

teamANameInput.addEventListener('input', () => {
  battleState.teamAName = teamANameInput.value.trim() || 'الفريق الأول';
  saveBattleState();
  playerTeamSelect.options[0].textContent = battleState.teamAName;
  renderPlayers();
});

teamBNameInput.addEventListener('input', () => {
  battleState.teamBName = teamBNameInput.value.trim() || 'الفريق الثاني';
  saveBattleState();
  playerTeamSelect.options[1].textContent = battleState.teamBName;
  renderPlayers();
});

document.querySelectorAll('[data-team-adjust]').forEach(btn => {
  btn.addEventListener('click', () => {
    const team = btn.dataset.teamAdjust;
    const delta = Number(btn.dataset.delta);
    if (team === 'A') {
      battleState.teamAScore = Math.max(0, battleState.teamAScore + delta);
    } else {
      battleState.teamBScore = Math.max(0, battleState.teamBScore + delta);
    }
    saveBattleState();
    renderBattleUI();
    playTone(delta > 0 ? 700 : 400, 0.07);
  });
});

// Squad & Scoreboard Logic
function getActivePlayer() {
  return players.find(p => p.id === activePlayerId) || null;
}

function getTeamLabel(teamKey) {
  return teamKey === 'B' ? battleState.teamBName : battleState.teamAName;
}

function updateTurnUI() {
  const active = getActivePlayer();
  const isTeams = battleState.mode === 'teams';

  currentTurnNameEl.textContent = active ? active.name : 'أضف لاعبين أو العبوا جماعي';
  roundCounterEl.textContent = `الجولة ${roundNumber}`;

  if (active && isTeams) {
    const teamName = getTeamLabel(active.team);
    currentTurnTeamEl.hidden = false;
    currentTurnTeamEl.textContent = teamName;
    dialogPlayerPill.textContent = `الدور: ${active.name} (${teamName})`;
  } else {
    currentTurnTeamEl.hidden = true;
    dialogPlayerPill.textContent = active ? `الدور: ${active.name}` : 'الدور: الشلة';
  }

  if (players.length > 0) {
    heroAvatarsEl.innerHTML = players
      .slice(0, 4)
      .map(p => `<i>${escapeHtml(p.name.trim().charAt(0))}</i>`)
      .join('');
    heroSquadSummaryEl.textContent = isTeams
      ? `${battleState.teamAName} (${battleState.teamAScore}) × ${battleState.teamBName} (${battleState.teamBScore})`
      : `الشلة جاهزة (${players.length} لاعبين) — الدور على ${active ? active.name : players[0].name}`;
  } else {
    heroAvatarsEl.innerHTML = '<i>ح</i><i>م</i><i>ع</i>';
    heroSquadSummaryEl.textContent = 'اللعبة أحلى لما تكون الشلة كاملة!';
  }
}

function renderPlayers() {
  if (players.length === 0) {
    playersGrid.innerHTML = `<p style="color:var(--muted);font-size:13px;grid-column:1/-1;text-align:center;margin:10px 0;">ما فيه لاعبين حالياً. أضف أسماء أصحابك من الأعلى!</p>`;
    activePlayerId = null;
    updateTurnUI();
    return;
  }

  if (!players.some(p => p.id === activePlayerId)) {
    activePlayerId = players[0].id;
  }

  const maxScore = Math.max(...players.map(p => p.score));
  const isTeams = battleState.mode === 'teams';

  playersGrid.innerHTML = players.map(player => {
    const isActive = player.id === activePlayerId;
    const isLeader = maxScore > 0 && player.score === maxScore;
    const teamKey = player.team === 'B' ? 'B' : 'A';

    return `
      <div class="player-card ${isActive ? 'is-active' : ''}" data-player-id="${player.id}">
        <div class="player-top">
          <div class="player-info">
            <span class="player-avatar">${escapeHtml(player.name.charAt(0))}</span>
            <span class="player-name" title="${escapeHtml(player.name)}">
              ${escapeHtml(player.name)}
              ${isLeader ? '<span class="leader-crown" title="المتصدر">👑</span>' : ''}
            </span>
          </div>
          <button class="remove-player-btn" type="button" data-action="remove" aria-label="حذف ${escapeHtml(player.name)}">×</button>
        </div>

        ${isTeams ? `
          <div class="player-team-row">
            <span>الفريق:</span>
            <button type="button" class="team-toggle-pill ${teamKey === 'B' ? 'is-team-b' : ''}" data-action="toggle-team" title="اضغط لنقل اللاعب للفريق الآخر">
              ${escapeHtml(getTeamLabel(teamKey))} ⇄
            </button>
          </div>
        ` : ''}

        <div class="player-bottom">
          <span class="score-pill">${player.score} نقطة</span>
          <div class="score-controls">
            <button class="set-turn-btn" type="button" data-action="turn">${isActive ? 'عليه الدور' : 'اختره'}</button>
            <button class="score-btn" type="button" data-action="minus" aria-label="إنقاص نقطة">-</button>
            <button class="score-btn" type="button" data-action="plus" aria-label="زيادة نقطة">+</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  updateTurnUI();
  if (typeof renderWheelPlayer === 'function') renderWheelPlayer();
  if (typeof renderExtras === 'function') renderExtras();
}

addPlayerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = playerNameInput.value.trim();
  if (!name) return;

  const newPlayer = {
    id: 'p_' + Date.now(),
    name,
    score: 0,
    penalties: 0,
    team: playerTeamSelect.value || 'A'
  };
  players.push(newPlayer);
  if (!activePlayerId) activePlayerId = newPlayer.id;

  saveToStorage(STORAGE_KEYS.players, players);
  playerNameInput.value = '';
  renderPlayers();
  playTone(620, 0.08);
});

playersGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const card = btn.closest('.player-card');
  if (!card) return;
  const id = card.dataset.playerId;
  const action = btn.dataset.action;

  if (action === 'remove') {
    players = players.filter(p => p.id !== id);
    saveToStorage(STORAGE_KEYS.players, players);
    renderPlayers();
  } else if (action === 'plus') {
    const p = players.find(item => item.id === id);
    if (p) {
      p.score += 1;
      if (battleState.mode === 'teams') {
        if (p.team === 'B') battleState.teamBScore += 1;
        else battleState.teamAScore += 1;
        saveBattleState();
        renderBattleUI();
      }
      saveToStorage(STORAGE_KEYS.players, players);
      renderPlayers();
      playTone(720, 0.08);
    }
  } else if (action === 'minus') {
    const p = players.find(item => item.id === id);
    if (p && p.score > 0) {
      p.score -= 1;
      if (battleState.mode === 'teams') {
        if (p.team === 'B') battleState.teamBScore = Math.max(0, battleState.teamBScore - 1);
        else battleState.teamAScore = Math.max(0, battleState.teamAScore - 1);
        saveBattleState();
        renderBattleUI();
      }
      saveToStorage(STORAGE_KEYS.players, players);
      renderPlayers();
    }
  } else if (action === 'turn') {
    activePlayerId = id;
    renderPlayers();
    playTone(540, 0.07);
  } else if (action === 'toggle-team') {
    const p = players.find(item => item.id === id);
    if (p) {
      p.team = p.team === 'B' ? 'A' : 'B';
      saveToStorage(STORAGE_KEYS.players, players);
      renderPlayers();
      playTone(560, 0.07);
    }
  }
});

function pickRandomTurn(animate = true) {
  if (players.length === 0) return;
  if (players.length === 1) {
    activePlayerId = players[0].id;
    renderPlayers();
    return;
  }

  if (!animate) {
    const candidates = players.filter(p => p.id !== activePlayerId);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    activePlayerId = chosen.id;
    renderPlayers();
    return;
  }

  let ticks = 0;
  const maxTicks = 10;
  const cards = document.querySelectorAll('.player-card');
  const shuffleTimer = setInterval(() => {
    cards.forEach(c => c.classList.remove('is-shuffling'));
    const randIndex = Math.floor(Math.random() * players.length);
    if (cards[randIndex]) cards[randIndex].classList.add('is-shuffling');
    playTone(400 + ticks * 30, 0.04);
    ticks++;

    if (ticks >= maxTicks) {
      clearInterval(shuffleTimer);
      const candidates = players.filter(p => p.id !== activePlayerId);
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      activePlayerId = chosen.id;
      roundNumber += 1;
      renderPlayers();
      playTone(780, 0.14);
    }
  }, 75);
}

pickRandomPlayerBtn.addEventListener('click', () => pickRandomTurn(true));

function resetSessionData() {
  players.forEach(p => {
    p.score = 0;
    p.penalties = 0;
  });
  battleState.teamAScore = 0;
  battleState.teamBScore = 0;
  battleState.completedCount = 0;
  battleState.logs = [];
  roundNumber = 1;
  saveToStorage(STORAGE_KEYS.players, players);
  saveBattleState();
  renderBattleUI();
  renderPlayers();
  renderActivityLog();
}

resetScoresBtn.addEventListener('click', () => {
  resetSessionData();
  playTone(360, 0.1);
});

// Fortune Wheel
const fortuneWheel = document.querySelector('#fortune-wheel');
const spinWheelBtn = document.querySelector('#spin-wheel-btn');
const wheelPlayerName = document.querySelector('#wheel-player-name');
const wheelResult = document.querySelector('#wheel-result');
const wheelOutcomes = [
  { type: 'confession', text: 'كرسي الاعتراف! اسحب سؤالاً وجاوب بصراحة.' },
  { type: 'points', points: 2, text: 'ضربة حظ! حصلت على نقطتين إضافيتين.' },
  { type: 'challenge', text: 'تحدي الحارة! عليك تنفيذ تحدٍ.' },
  { type: 'penalty', text: 'عقوبة الحارة! اسحب عقوبتك.' },
  { type: 'points', points: 1, text: 'نقطة إضافية في رصيدك!' },
  { type: 'confession', text: 'اعتراف جديد ينتظرك!' },
  { type: 'challenge', text: 'استعد للتحدي!' },
  { type: 'next', text: 'تبديل الدور! ينتقل اللعب للاعب آخر.' }
];
let wheelRotation = 0;
let wheelBusy = false;
function renderWheelPlayer() {
  const active = getActivePlayer();
  wheelPlayerName.textContent = active ? active.name : 'الشلة';
}
function applyWheelOutcome(outcome) {
  const active = getActivePlayer();
  wheelResult.textContent = outcome.text;
  if (outcome.type === 'points') {
    if (active) {
      active.score += outcome.points;
      if (battleState.mode === 'teams') {
        if (active.team === 'B') battleState.teamBScore += outcome.points;
        else battleState.teamAScore += outcome.points;
        renderBattleUI();
      }
      saveToStorage(STORAGE_KEYS.players, players);
      addActivityLog(`🎡 ${active.name} ربح ${outcome.points} نقطة من عجلة الحظ`);
      renderPlayers();
    } else {
      wheelResult.textContent = 'أضف لاعباً أولاً حتى تُسجّل النقاط.';
    }
    playTone(820, 0.18);
  } else if (outcome.type === 'confession' || outcome.type === 'challenge') {
    addActivityLog(`🎡 العجلة اختارت ${outcome.type === 'challenge' ? 'تحدي الحارة' : 'كرسي الاعتراف'}`);
    openGame(outcome.type);
  } else if (outcome.type === 'penalty') {
    const penalty = penalties[Math.floor(Math.random() * penalties.length)];
    if (active) {
      active.penalties = (active.penalties || 0) + 1;
      saveToStorage(STORAGE_KEYS.players, players);
      renderPlayers();
      addActivityLog(`🎡 ${active.name} سحب عقوبة من عجلة الحظ`);
    }
    wheelResult.textContent = `🎲 عقوبتك: ${penalty}`;
    playTone(340, 0.2, 'triangle');
  } else if (outcome.type === 'next') {
    if (players.length > 1) {
      pickRandomTurn(false);
      roundNumber += 1;
      renderPlayers();
      renderWheelPlayer();
      addActivityLog('🎡 العجلة بدّلت الدور إلى لاعب آخر');
    } else {
      wheelResult.textContent = 'أضف لاعبين اثنين على الأقل لتبديل الدور.';
    }
    playTone(600, 0.12);
  }
  renderWheelPlayer();
}
spinWheelBtn.addEventListener('click', () => {
  if (wheelBusy) return;
  wheelBusy = true;
  spinWheelBtn.disabled = true;
  wheelResult.textContent = 'العجلة تدور...';
  const index = Math.floor(Math.random() * wheelOutcomes.length);
  const segment = 360 / wheelOutcomes.length;
  const target = 360 * (5 + Math.floor(Math.random() * 3)) + (360 - (index * segment + segment / 2));
  wheelRotation += target;
  fortuneWheel.style.transform = `rotate(${wheelRotation}deg)`;
  playTone(480, 0.08);
  window.setTimeout(() => {
    applyWheelOutcome(wheelOutcomes[index]);
    wheelBusy = false;
    spinWheelBtn.disabled = false;
  }, 4200);
});

// Custom Questions Logic
function updateQuestionCounts() {
  const confTotal = getPool('confession').length;
  const chalTotal = getPool('challenge').length;
  confessionCountTag.textContent = `${confTotal} سؤال اعتراف`;
  challengeCountTag.textContent = `${chalTotal} تحدي حماس`;
}

function renderCustomQuestions() {
  const allCustom = [
    ...(customQuestions.confession || []).map((text, idx) => ({ mode: 'confession', text, idx })),
    ...(customQuestions.challenge || []).map((text, idx) => ({ mode: 'challenge', text, idx }))
  ];

  customTotalCountEl.textContent = allCustom.length;
  clearCustomBtn.hidden = allCustom.length === 0;
  updateQuestionCounts();
  renderHeroCard();

  if (allCustom.length === 0) {
    customItemsList.innerHTML = `<li class="empty-custom">ما أضفت أسئلة خاصة بعد. اكتب أول سؤال من هنا!</li>`;
    return;
  }

  customItemsList.innerHTML = allCustom.map(item => `
    <li>
      <div class="custom-item-meta">
        <span class="custom-badge ${item.mode === 'challenge' ? 'is-challenge' : ''}">
          ${item.mode === 'challenge' ? '⚡ تحدي' : '؟ اعتراف'}
        </span>
        <span class="custom-item-text" title="${escapeHtml(item.text)}">${escapeHtml(item.text)}</span>
      </div>
      <button class="remove-player-btn" type="button" data-mode="${item.mode}" data-idx="${item.idx}" aria-label="حذف السؤال">×</button>
    </li>
  `).join('');
}

customQuestionForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const mode = customCategorySelect.value;
  const text = customTextInput.value.trim();
  if (!text) return;

  customQuestions[mode] = customQuestions[mode] || [];
  customQuestions[mode].unshift(text);
  saveToStorage(STORAGE_KEYS.customQuestions, customQuestions);

  customTextInput.value = '';
  renderCustomQuestions();
  playTone(680, 0.1);
});

customItemsList.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-mode]');
  if (!btn) return;
  const { mode, idx } = btn.dataset;
  customQuestions[mode].splice(Number(idx), 1);
  saveToStorage(STORAGE_KEYS.customQuestions, customQuestions);
  renderCustomQuestions();
});

clearCustomBtn.addEventListener('click', () => {
  customQuestions = { confession: [], challenge: [] };
  saveToStorage(STORAGE_KEYS.customQuestions, customQuestions);
  renderCustomQuestions();
});

// Timer Logic
function formatSeconds(sec) {
  const mins = String(Math.floor(sec / 60)).padStart(2, '0');
  const rem = String(sec % 60).padStart(2, '0');
  return `${mins}:${rem}`;
}

function updateTimerUI() {
  timerDisplay.textContent = formatSeconds(timerRemaining);
  timerDisplay.classList.toggle('is-urgent', timerRemaining <= 5 && timerRemaining > 0);
  const pct = timerDuration > 0 ? (timerRemaining / timerDuration) * 100 : 0;
  timerFill.style.width = `${pct}%`;
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerToggleBtn.textContent = 'ابدأ المؤقت ▶';
}

function resetTimer(newDuration = timerDuration) {
  stopTimer();
  timerDuration = newDuration;
  timerRemaining = newDuration;
  updateTimerUI();
}

timerToggleBtn.addEventListener('click', () => {
  if (timerInterval) {
    stopTimer();
    return;
  }

  if (timerRemaining <= 0) {
    timerRemaining = timerDuration;
  }

  timerToggleBtn.textContent = 'إيقاف مؤقت ⏸';
  playTone(600, 0.08);

  timerInterval = setInterval(() => {
    timerRemaining -= 1;
    updateTimerUI();

    if (timerRemaining <= 5 && timerRemaining > 0) {
      playTone(500, 0.06);
    }

    if (timerRemaining <= 0) {
      stopTimer();
      timerDisplay.textContent = 'انتهى الوقت! ⏰';
      playTone(320, 0.35, 'sawtooth');
    }
  }, 1000);
});

timerResetBtn.addEventListener('click', () => {
  resetTimer(timerDuration);
});

presetBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    presetBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    resetTimer(Number(btn.dataset.seconds));
  });
});

// Play Dialog Logic
function setNewQuestion(forcedQuestion = null) {
  const pool = getPool(activeGame);
  if (forcedQuestion) {
    currentQuestion = forcedQuestion;
  } else {
    let index = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && index === previousQuestionIndex) {
      index = (index + 1) % pool.length;
    }
    previousQuestionIndex = index;
    currentQuestion = pool[index];
  }

  dialogTitle.textContent = currentQuestion;
  copyStatus.textContent = '';
  penaltyBox.hidden = true;
  resetTimer(timerDuration);
}

function openGame(game, forcedQuestion = null) {
  activeGame = game;
  previousQuestionIndex = -1;

  const isChallenge = game === 'challenge';
  dialogEyebrow.textContent = isChallenge ? 'تحدي الحارة' : 'كرسي الاعتراف';
  dialogIcon.textContent = isChallenge ? '⚡' : '؟';
  dialogSubtitle.textContent = isChallenge ? 'نفّذ التحدي قبل ما يخلص الوقت!' : 'جاوب بصراحة… أو اسحب عقوبة!';
  timerBox.hidden = !isChallenge;
  if (isChallenge && typeof difficultySeconds !== 'undefined') {
    resetTimer(difficultySeconds[difficulty] || 45);
    presetBtns.forEach(b => b.classList.toggle('active', Number(b.dataset.seconds) === timerDuration));
  }

  updateTurnUI();
  setNewQuestion(forcedQuestion);

  if (typeof playDialog.showModal === 'function') {
    playDialog.showModal();
  } else {
    playDialog.setAttribute('open', '');
  }
  playTone(560, 0.09);
}

document.querySelectorAll('[data-game]').forEach(button => {
  button.addEventListener('click', () => openGame(button.dataset.game));
});

document.querySelector('#next-question').addEventListener('click', () => {
  setNewQuestion();
  playTone(520, 0.07);
});

document.querySelector('#switch-turn-dialog').addEventListener('click', () => {
  if (players.length === 0) {
    copyStatus.textContent = 'أضف أسماء الشلة من قسم "شلة الليلة" أولاً!';
    return;
  }
  pickRandomTurn(false);
  roundNumber += 1;
  updateTurnUI();
  setNewQuestion();
  playTone(640, 0.09);
});

document.querySelector('#complete-turn-btn').addEventListener('click', () => {
  stopTimer();
  const active = getActivePlayer();
  const modeTag = activeGame === 'challenge' ? 'تحدي' : 'اعتراف';
  battleState.completedCount += 1;

  if (active) {
    const earnedPoints = doubleNextCompletion ? 2 : 1;
    doubleNextCompletion = false;
    active.score += earnedPoints;
    if (battleState.mode === 'teams') {
      if (active.team === 'B') battleState.teamBScore += earnedPoints;
      else battleState.teamAScore += earnedPoints;
      renderBattleUI();
    }
    saveToStorage(STORAGE_KEYS.players, players);
    addActivityLog(`✔ ${active.name} أنجز ${modeTag} (+${earnedPoints} نقطة)`);

    pickRandomTurn(false);
    roundNumber += 1;
    renderPlayers();
    copyStatus.textContent = `كفو يا ${active.name}! +1 نقطة، والدور انتقل لـ ${getActivePlayer()?.name || ''}.`;
  } else {
    addActivityLog(`✔ الشلة أنجزت ${modeTag} بنجاح`);
    copyStatus.textContent = 'كفو! تم تنفيذ الجولة بنجاح 🎉';
  }

  saveBattleState();
  playTone(820, 0.14);
  setTimeout(() => {
    if (playDialog.open) setNewQuestion();
  }, 1100);
});

document.querySelector('#penalty-turn-btn').addEventListener('click', () => {
  stopTimer();
  const randomPenalty = penalties[Math.floor(Math.random() * penalties.length)];
  if (shieldNextPenalty) { shieldNextPenalty = false; penaltyText.textContent = '🛡️ الحصانة فعّالة! تم تجاوز العقوبة.'; copyStatus.textContent = 'استخدمت بطاقة الحصانة.'; return; }
  penaltyText.textContent = randomPenalty;
  penaltyBox.hidden = false;

  const active = getActivePlayer();
  if (active) {
    active.penalties = (active.penalties || 0) + 1;
    saveToStorage(STORAGE_KEYS.players, players);
    addActivityLog(`🎲 ${active.name} انسحب وسحب عقوبة`);
  } else {
    addActivityLog('🎲 تم سحب عقوبة في الجولة');
  }

  playTone(340, 0.18, 'triangle');
});

document.querySelector('.close-dialog').addEventListener('click', () => {
  stopTimer();
  playDialog.close();
});

playDialog.addEventListener('click', (event) => {
  if (event.target === playDialog) {
    stopTimer();
    playDialog.close();
  }
});

playDialog.addEventListener('close', stopTimer);

document.querySelector('#copy-question').addEventListener('click', async () => {
  const modeLabel = activeGame === 'challenge' ? '⚡ تحدي الحارة' : '؟ كرسي الاعتراف';
  const active = getActivePlayer();
  const shareText = `${modeLabel}${active ? ` (${active.name})` : ''}:
"${currentQuestion}"
— من لعبة الحارة`;

  try {
    if (navigator.share && /Mobi|Android|iPhone/i.test(navigator.userAgent)) {
      await navigator.share({ title: 'تحدي الحارة', text: shareText });
      copyStatus.textContent = 'تمت المشاركة مع الشلة!';
      return;
    }
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(shareText);
    copyStatus.textContent = 'تم نسخ السؤال جاهز للإرسال في قروب الشلة!';
  } catch {
    copyStatus.textContent = 'تعذر النسخ التلقائي. يمكنك تحديد السؤال ونسخه يدوياً.';
  }
});

// End of Session Summary Dialog
function buildSummaryData() {
  const isTeams = battleState.mode === 'teams';
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const topScorer = sortedPlayers[0] && sortedPlayers[0].score > 0 ? sortedPlayers[0] : null;
  const mostPenalties = [...players]
    .sort((a, b) => (b.penalties || 0) - (a.penalties || 0))[0];
  const penaltyKing = mostPenalties && (mostPenalties.penalties || 0) > 0 ? mostPenalties : null;

  let winnerLabel = 'متصدر الليلة';
  let winnerName = topScorer ? topScorer.name : 'كل الشلة فايزة!';
  let winnerScore = topScorer ? `${topScorer.score} نقطة` : 'جلسة وناسة';

  if (isTeams) {
    winnerLabel = 'الفريق الفائز';
    if (battleState.teamAScore > battleState.teamBScore) {
      winnerName = battleState.teamAName;
      winnerScore = `${battleState.teamAScore} × ${battleState.teamBScore}`;
    } else if (battleState.teamBScore > battleState.teamAScore) {
      winnerName = battleState.teamBName;
      winnerScore = `${battleState.teamBScore} × ${battleState.teamAScore}`;
    } else {
      winnerName = 'تعادل حماس بين الفريقين!';
      winnerScore = `${battleState.teamAScore} × ${battleState.teamBScore}`;
    }
  }

  return {
    isTeams,
    sortedPlayers,
    topScorer,
    penaltyKing,
    winnerLabel,
    winnerName,
    winnerScore
  };
}

openSummaryBtn.addEventListener('click', () => {
  saveMatchResult();
  const data = buildSummaryData();
  summaryCopyStatus.textContent = '';

  summaryWinnerLabel.textContent = data.winnerLabel;
  summaryWinnerName.textContent = data.winnerName;
  summaryWinnerScore.textContent = data.winnerScore;

  statTopPlayer.textContent = data.topScorer ? `${data.topScorer.name} (${data.topScorer.score})` : 'لا يوجد بعد';
  statTopPenalties.textContent = data.penaltyKing ? `${data.penaltyKing.name} (${data.penaltyKing.penalties})` : 'ولا عقوبة!';
  statCompletedCount.textContent = battleState.completedCount;
  statRoundsCount.textContent = roundNumber;

  if (data.sortedPlayers.length > 0) {
    summaryStandings.hidden = false;
    summaryStandings.innerHTML = data.sortedPlayers
      .map((p, i) => `
        <div class="standing-row">
          <span>${i + 1}. ${escapeHtml(p.name)} ${data.isTeams ? `(${escapeHtml(getTeamLabel(p.team))})` : ''}</span>
          <strong>${p.score} نقطة</strong>
        </div>
      `)
      .join('');
  } else {
    summaryStandings.hidden = true;
  }

  if (typeof summaryDialog.showModal === 'function') {
    summaryDialog.showModal();
  } else {
    summaryDialog.setAttribute('open', '');
  }
  playTone(760, 0.14);
});

closeSummaryBtn.addEventListener('click', () => summaryDialog.close());
summaryDialog.addEventListener('click', (e) => {
  if (e.target === summaryDialog) summaryDialog.close();
});

shareSummaryBtn.addEventListener('click', async () => {
  const data = buildSummaryData();
  const lines = [
    '🏆 ملخص ليلة تحدي الحارة:',
    `• ${data.winnerLabel}: ${data.winnerName} (${data.winnerScore})`,
    `• صائد النقاط: ${data.topScorer ? `${data.topScorer.name} (${data.topScorer.score} نقطة)` : '—'}`,
    `• ملك العقوبات: ${data.penaltyKing ? `${data.penaltyKing.name} (${data.penaltyKing.penalties} عقوبات)` : 'لا يوجد'}`,
    `• إجمالي التحديات والاعترافات المنجزة: ${battleState.completedCount}`,
    '— من لعبة الحارة ✨'
  ];
  const text = lines.join('\n');

  try {
    if (navigator.share && /Mobi|Android|iPhone/i.test(navigator.userAgent)) {
      await navigator.share({ title: 'ملخص تحدي الحارة', text });
      summaryCopyStatus.textContent = 'تمت مشاركة الملخص!';
      return;
    }
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(text);
    summaryCopyStatus.textContent = 'تم نسخ ملخص الليلة جاهز للإرسال في قروب الشلة!';
  } catch {
    summaryCopyStatus.textContent = 'تعذر النسخ التلقائي.';
  }
});

newSessionFromSummaryBtn.addEventListener('click', () => {
  resetSessionData();
  summaryDialog.close();
  playTone(460, 0.1);
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}



// Surprise deck, difficulty, leaderboard, achievements and persistent match history
const HISTORY_KEY = 'hara_match_history_v1';
let matchHistory = loadFromStorage(HISTORY_KEY, []);
let difficulty = loadFromStorage('hara_difficulty_v1', 'easy');
const difficultySeconds = { easy: 45, normal: 30, hard: 15 };
const surpriseDeck = [
  {title:'ضاعفها! ⚡',desc:'إذا أنجزت التحدي بنجاح تحصل على نقطتين بدلاً من نقطة.',type:'double'},
  {title:'هدية الحارة 🎁',desc:'أضف نقطتين إلى رصيد اللاعب الحالي.',type:'points',points:2},
  {title:'بدّل مكانك 🔄',desc:'اختر لاعباً آخر ليأخذ دورك الآن.',type:'switch'},
  {title:'تحدي خاطف ⏱️',desc:'نفّذ تحدياً خلال 10 ثوانٍ فقط!',type:'quick'},
  {title:'حصانة 🛡️',desc:'تجاوز العقوبة القادمة دون تسجيلها عليك.',type:'shield'},
  {title:'اسحب عقوبة 🎲',desc:'اسحب عقوبة عشوائية ونفّذها بروح رياضية.',type:'penalty'},
  {title:'سرقة نقطة 🃏',desc:'خذ نقطة من لاعب تختاره (إن وجد لاعب آخر).',type:'steal'},
  {title:'فرصة ثانية ✨',desc:'اسحب سؤالاً أو تحدياً جديداً فوراً.',type:'reroll'}
];
let doubleNextCompletion = false;
let shieldNextPenalty = false;
const surpriseCardEl = document.querySelector('#surprise-card');
const surpriseTitleEl = document.querySelector('#surprise-title');
const surpriseDescEl = document.querySelector('#surprise-description');
function renderExtras(){
  document.querySelectorAll('.difficulty-btn').forEach(b=>b.classList.toggle('active',b.dataset.difficulty===difficulty));
  const ranked=[...players].sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name,'ar'));
  document.querySelector('#leaderboard-list').innerHTML=ranked.length?ranked.map((p,i)=>`<li><strong>${['🥇','🥈','🥉'][i]||'⭐'} ${escapeHtml(p.name)}</strong> — ${p.score} نقطة</li>`).join(''):'<li>أضف لاعبين لعرض الترتيب</li>';
  const achievements=[
    ['🌱 بداية المشوار',players.some(p=>p.score>0)||battleState.completedCount>0],
    ['🔥 أول خمس نقاط',players.some(p=>p.score>=5)],
    ['👑 ملك النقاط',players.some(p=>p.score>=10)],
    ['⚡ بطل التحديات',battleState.completedCount>=5],
    ['🎲 واجه العقوبة',players.some(p=>(p.penalties||0)>0)],
    ['🤝 روح الفريق',battleState.mode==='teams'&&players.length>=2]
  ];
  document.querySelector('#achievement-list').innerHTML=achievements.map(([label,earned])=>`<span class="achievement-badge ${earned?'':'locked'}">${label}${earned?' ✓':' 🔒'}</span>`).join('');
  document.querySelector('#match-history-list').innerHTML=matchHistory.length?matchHistory.slice(0,8).map(h=>`<li><strong>${escapeHtml(h.winner)}</strong> — ${escapeHtml(h.date)} <small>(${h.score})</small></li>`).join(''):'<li>نتائج جلساتك المحفوظة ستظهر هنا.</li>';
}
document.querySelectorAll('.difficulty-btn').forEach(btn=>btn.addEventListener('click',()=>{
  difficulty=btn.dataset.difficulty;saveToStorage('hara_difficulty_v1',difficulty);
  const seconds=difficultySeconds[difficulty];resetTimer(seconds);
  presetBtns.forEach(b=>b.classList.toggle('active',Number(b.dataset.seconds)===seconds));
  renderExtras();playTone(620,.08);
}));
document.querySelector('#draw-surprise-btn').addEventListener('click',()=>{
  const card=surpriseDeck[Math.floor(Math.random()*surpriseDeck.length)];
  surpriseCardEl.classList.add('is-revealed');surpriseTitleEl.textContent=card.title;surpriseDescEl.textContent=card.desc;
  const active=getActivePlayer();
  if(card.type==='double') doubleNextCompletion=true;
  if(card.type==='shield') shieldNextPenalty=true;
  if(card.type==='points'&&active){active.score+=card.points;if(battleState.mode==='teams'){if(active.team==='B')battleState.teamBScore+=card.points;else battleState.teamAScore+=card.points;renderBattleUI();}saveToStorage(STORAGE_KEYS.players,players);renderPlayers();}
  if(card.type==='switch'&&players.length>1){pickRandomTurn(false);roundNumber++;renderPlayers();}
  if(card.type==='quick'){resetTimer(10);if(!playDialog.open)openGame('challenge');}
  if(card.type==='penalty'&&active){active.penalties=(active.penalties||0)+1;saveToStorage(STORAGE_KEYS.players,players);renderPlayers();surpriseDescEl.textContent+=' العقوبة: '+penalties[Math.floor(Math.random()*penalties.length)];}
  if(card.type==='steal'&&active){const other=players.find(p=>p.id!==active.id&&p.score>0);if(other){other.score--;active.score++;saveToStorage(STORAGE_KEYS.players,players);renderPlayers();surpriseDescEl.textContent=`أخذت نقطة من ${other.name}!`;}else surpriseDescEl.textContent='لا يوجد لاعب آخر لديه نقاط قابلة للسرقة.';}
  if(card.type==='reroll'&&!playDialog.open)openGame(Math.random()<.5?'confession':'challenge');
  addActivityLog(`🃏 بطاقة مفاجأة: ${card.title}`);renderExtras();playTone(760,.15);
});
document.querySelector('#clear-history-btn').addEventListener('click',()=>{matchHistory=[];saveToStorage(HISTORY_KEY,matchHistory);renderExtras();});
function saveMatchResult(){
  if(!players.length)return;
  const ranked=[...players].sort((a,b)=>b.score-a.score);
  const winner=battleState.mode==='teams'?(battleState.teamAScore===battleState.teamBScore?'تعادل الفريقين':battleState.teamAScore>battleState.teamBScore?battleState.teamAName:battleState.teamBName):(ranked[0]?.name||'—');
  matchHistory.unshift({winner,date:new Date().toLocaleDateString('ar-YE'),score:battleState.mode==='teams'?`${battleState.teamAScore} - ${battleState.teamBScore}`:`${ranked[0]?.score||0} نقطة`});
  matchHistory=matchHistory.slice(0,20);saveToStorage(HISTORY_KEY,matchHistory);renderExtras();
}

// Initial Render
const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
updateSoundUI();
if (typeof difficultySeconds !== 'undefined') resetTimer(difficultySeconds[difficulty] || 45);
updateQuestionCounts();
renderBattleUI();
renderHeroCard();
renderPlayers();
renderCustomQuestions();
renderActivityLog();
renderExtras();

