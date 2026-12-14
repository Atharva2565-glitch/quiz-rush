/*
 * Quiz Rush — timed trivia game (vanilla JavaScript).
 *
 * 6 categories × 12 questions. Each game: 10 random questions against
 * the clock (Easy 20s / Medium 15s / Hard 10s per question). Scoring:
 * base points by question difficulty (100/200/300) + time bonus +
 * streak bonus, all scaled by the chosen difficulty multiplier.
 * Includes 50-50 and +10s lifelines (once each), sounds, leaderboard,
 * per-category bests — all persisted in localStorage.
 */
(function () {
  'use strict';

  /* Question format: [question, [optA,optB,optC,optD], correctIndex, difficulty 1-3] */
  var CATEGORIES = {
    general: {
      name: 'General Knowledge', icon: '🧠', color: '#8b5cf6',
      desc: 'A bit of everything — capitals, symbols, famous firsts.',
      qs: [
        ['What is the capital of Australia?', ['Sydney', 'Melbourne', 'Canberra', 'Perth'], 2, 1],
        ['How many sides does a hexagon have?', ['5', '6', '7', '8'], 1, 1],
        ['Which gas do plants absorb from the air for photosynthesis?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], 2, 1],
        ['What is the currency of Japan?', ['Won', 'Yuan', 'Yen', 'Ringgit'], 2, 1],
        ['Which instrument is used to measure temperature?', ['Barometer', 'Thermometer', 'Hygrometer', 'Altimeter'], 1, 2],
        ['How many minutes are there in a full week?', ['1440', '7200', '10080', '9600'], 2, 2],
        ['Who was the first recipient of the Nobel Prize in Physics?', ['Marie Curie', 'Albert Einstein', 'Wilhelm Röntgen', 'Niels Bohr'], 2, 2],
        ['In which country were the first modern Olympic Games held in 1896?', ['Italy', 'Greece', 'France', 'United Kingdom'], 1, 2],
        ['Which metal is liquid at room temperature?', ['Iron', 'Mercury', 'Copper', 'Aluminium'], 1, 3],
        ['Who wrote the Sanskrit play Abhijnana Shakuntalam?', ['Valmiki', 'Kalidasa', 'Banabhatta', 'Jayadeva'], 1, 3],
        ['Which language has the most native speakers in the world?', ['English', 'Hindi', 'Mandarin Chinese', 'Spanish'], 2, 3],
        ['What is the chemical symbol for gold?', ['Ag', 'Au', 'Gd', 'Go'], 1, 3]
      ]
    },
    science: {
      name: 'Science', icon: '🔬', color: '#06b6d4',
      desc: 'Physics, chemistry, biology and space — mind the units.',
      qs: [
        ['What is the chemical formula of water?', ['CO₂', 'H₂O', 'O₂', 'H₂O₂'], 1, 1],
        ['Which planet is known as the Red Planet?', ['Venus', 'Mars', 'Jupiter', 'Mercury'], 1, 1],
        ['Which force pulls objects toward Earth?', ['Magnetism', 'Friction', 'Gravity', 'Inertia'], 2, 1],
        ['How many legs does a spider have?', ['6', '8', '10', '4'], 1, 1],
        ['Which organ pumps blood through the human body?', ['Liver', 'Brain', 'Heart', 'Lungs'], 2, 2],
        ['What is the SI unit of electric current?', ['Volt', 'Ampere', 'Ohm', 'Watt'], 1, 2],
        ['Approximately how fast does light travel in a vacuum?', ['300 km/s', '3,000 km/s', '300,000 km/s', '30,000 km/s'], 2, 2],
        ['Which vitamin does your skin produce in sunlight?', ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'], 3, 2],
        ['Which part of the cell is known as its powerhouse?', ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi body'], 2, 3],
        ['What is the hardest naturally occurring substance?', ['Quartz', 'Diamond', 'Titanium', 'Topaz'], 1, 3],
        ['Which particle is known as the "God particle"?', ['Photon', 'Gluon', 'Higgs boson', 'Neutrino'], 2, 3],
        ['Which gas makes up most of Earth\u2019s atmosphere?', ['Oxygen', 'Carbon dioxide', 'Argon', 'Nitrogen'], 3, 3]
      ]
    },
    history: {
      name: 'History', icon: '🏛️', color: '#f59e0b',
      desc: 'Battles, freedom fighters and empires — dates included.',
      qs: [
        ['In which year did India gain independence?', ['1945', '1946', '1947', '1950'], 2, 1],
        ['Who was the first President of India?', ['Jawaharlal Nehru', 'Dr. Rajendra Prasad', 'Dr. APJ Abdul Kalam', 'Sardar Patel'], 1, 1],
        ['Who built the Taj Mahal?', ['Akbar', 'Babur', 'Shah Jahan', 'Aurangzeb'], 2, 1],
        ['Who was the first President of the United States?', ['Abraham Lincoln', 'Thomas Jefferson', 'George Washington', 'John Adams'], 2, 1],
        ['In which year did Mahatma Gandhi lead the Salt March?', ['1929', '1930', '1931', '1935'], 1, 2],
        ['The Battle of Plassey was fought in which year?', ['1757', '1764', '1772', '1748'], 0, 2],
        ['Who was the first Mughal emperor of India?', ['Humayun', 'Akbar', 'Babur', 'Sher Shah Suri'], 2, 2],
        ['In which year did World War II end?', ['1943', '1944', '1945', '1947'], 2, 2],
        ['The Berlin Wall fell in which year?', ['1985', '1987', '1989', '1991'], 2, 3],
        ['Who was the first woman President of the Indian National Congress?', ['Kasturba Gandhi', 'Sarojini Naidu', 'Indira Gandhi', 'Vijaya Lakshmi Pandit'], 1, 3],
        ["India's first satellite, launched in 1975, was named?", ['Bhaskara', 'Aryabhata', 'Rohini', 'INSAT-1A'], 1, 3],
        ['The ancient university of Takshashila was located in present-day?', ['India', 'Nepal', 'Pakistan', 'Afghanistan'], 2, 3]
      ]
    },
    geography: {
      name: 'Geography', icon: '🌍', color: '#22c55e',
      desc: 'Capitals, rivers, oceans and mountain ranges.',
      qs: [
        ['What is the capital of Canada?', ['Toronto', 'Ottawa', 'Vancouver', 'Montreal'], 1, 1],
        ['Which is generally considered the longest river in the world?', ['Amazon', 'Nile', 'Yangtze', 'Mississippi'], 1, 1],
        ['Which country is home to Mount Everest?', ['India', 'China', 'Nepal', 'Bhutan'], 2, 1],
        ['Which is the largest hot desert in the world?', ['Gobi', 'Sahara', 'Arabian', 'Kalahari'], 1, 1],
        ['The Ganga river originates near which place?', ['Yamunotri', 'Gangotri', 'Badrinath', 'Kedarnath'], 1, 2],
        ['Which is India\u2019s smallest state by area?', ['Sikkim', 'Goa', 'Tripura', 'Manipur'], 1, 2],
        ['Which is the largest ocean on Earth?', ['Atlantic', 'Indian', 'Arctic', 'Pacific'], 3, 2],
        ['How many Indian states does the Tropic of Cancer pass through?', ['6', '7', '8', '9'], 2, 2],
        ['The Great Barrier Reef is located near which country?', ['Indonesia', 'Australia', 'Brazil', 'South Africa'], 1, 3],
        ['Which is the deepest oceanic trench in the world?', ['Java Trench', 'Mariana Trench', 'Puerto Rico Trench', 'Tonga Trench'], 1, 3],
        ['What is the capital of Kazakhstan?', ['Almaty', 'Astana', 'Tashkent', 'Bishkek'], 1, 3],
        ['Which is the largest island in the world?', ['Borneo', 'Madagascar', 'Greenland', 'New Guinea'], 2, 3]
      ]
    },
    technology: {
      name: 'Technology', icon: '💻', color: '#38bdf8',
      desc: 'Computers, the web and programming basics.',
      qs: [
        ['Who co-founded Microsoft along with Paul Allen?', ['Steve Jobs', 'Bill Gates', 'Elon Musk', 'Jeff Bezos'], 1, 1],
        ['What does CPU stand for?', ['Central Processing Unit', 'Computer Personal Unit', 'Control Program Utility', 'Central Program Unit'], 0, 1],
        ['Which computer language runs natively in web browsers?', ['Python', 'Java', 'JavaScript', 'C++'], 2, 1],
        ['Who invented the World Wide Web?', ['Alan Turing', 'Tim Berners-Lee', 'Vint Cerf', 'Linus Torvalds'], 1, 2],
        ['In which year was the first iPhone launched?', ['2005', '2007', '2009', '2010'], 1, 2],
        ['What is the decimal number 10 in binary?', ['1100', '1010', '1001', '1110'], 1, 2],
        ['HTTP status code 404 means?', ['Server Error', 'Not Found', 'Redirect', 'Forbidden'], 1, 2],
        ['Who created the Python programming language?', ['James Gosling', 'Guido van Rossum', 'Brendan Eich', 'Dennis Ritchie'], 1, 2],
        ['The "S" in HTTPS mainly provides which security layer?', ['Encryption', 'Compression', 'Caching', 'Cookies'], 0, 3],
        ['Which sorting algorithm stays O(n log n) in its worst case?', ['Bubble Sort', 'Insertion Sort', 'Merge Sort', 'Selection Sort'], 2, 3],
        ['Charles Babbage is known for designing which machine?', ['ENIAC', 'Analytical Engine', 'Turing Machine', 'Colossus'], 1, 3],
        ['Which company originally developed Android before Google bought it?', ['Samsung', 'Android Inc.', 'Nokia', 'HTC'], 1, 3]
      ]
    },
    sports: {
      name: 'Sports', icon: '🏏', color: '#fb923c',
      desc: 'Cricket first (obviously), plus football, tennis and the Olympics.',
      qs: [
        ['How many players does one cricket team field at a time?', ['9', '10', '11', '12'], 2, 1],
        ['How many rings are there in the Olympic symbol?', ['4', '5', '6', '7'], 1, 1],
        ['How often is the FIFA Football World Cup held?', ['Every 2 years', 'Every 3 years', 'Every 4 years', 'Every year'], 2, 1],
        ['A score of 100 runs by one batsman in cricket is called a?', ['Half-century', 'Century', 'Double hundred', 'Ton-up'], 1, 1],
        ['In which year did India win its first Cricket World Cup?', ['1983', '1987', '1996', '1979'], 0, 2],
        ['In tennis, a score of zero is called?', ['Nil', 'Love', 'Duck', 'Ace'], 1, 2],
        ['The marathon running distance is approximately?', ['32 km', '42 km', '36 km', '26 km'], 1, 2],
        ['Which country invented cricket?', ['Australia', 'South Africa', 'England', 'India'], 2, 2],
        ['Who holds the men\u2019s 100m world record of 9.58 seconds?', ['Tyson Gay', 'Usain Bolt', 'Yohan Blake', 'Carl Lewis'], 1, 3],
        ['Which country has won the most Olympic medals overall?', ['USSR / Russia', 'United States', 'China', 'Great Britain'], 1, 3],
        ['Who was the first Indian woman to win an Olympic medal?', ['Mary Kom', 'Karnam Malleswari', 'P.T. Usha', 'Saina Nehwal'], 1, 3],
        ['Who has scored the most goals in FIFA World Cup history?', ['Ronaldo Nazário', 'Miroslav Klose', 'Pelé', 'Gerd Müller'], 1, 3]
      ]
    }
  };

  var DIFFICULTIES = {
    easy: { seconds: 20, mult: 1, label: 'Easy' },
    medium: { seconds: 15, mult: 1.5, label: 'Medium' },
    hard: { seconds: 10, mult: 2, label: 'Hard' }
  };
  var BASE_POINTS = { 1: 100, 2: 200, 3: 300 };
  var DIFF_LABELS = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
  var QUESTIONS_PER_GAME = 10;
  var STORAGE_KEY = 'quizRushV1';

  /* ---------------- persisted settings/scores ---------------- */

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return {
        name: parsed.name || '',
        difficulty: DIFFICULTIES[parsed.difficulty] ? parsed.difficulty : 'medium',
        muted: !!parsed.muted,
        bestByCategory: parsed.bestByCategory && typeof parsed.bestByCategory === 'object' ? parsed.bestByCategory : {},
        leaderboard: Array.isArray(parsed.leaderboard) ? parsed.leaderboard : []
      };
    } catch (e) {
      return { name: '', difficulty: 'medium', muted: false, bestByCategory: {}, leaderboard: [] };
    }
  }

  var store = loadStore();

  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) { /* private mode */ }
  }

  /* ---------------- elements ---------------- */

  function $(id) { return document.getElementById(id); }

  var els = {
    homeScreen: $('homeScreen'), gameScreen: $('gameScreen'), resultScreen: $('resultScreen'),
    playerName: $('playerName'), categoryGrid: $('categoryGrid'),
    leaderboardList: $('leaderboardList'), leaderboardEmpty: $('leaderboardEmpty'),
    soundBtn: $('soundBtn'),
    gameCategory: $('gameCategory'), qProgress: $('qProgress'), progressFill: $('progressFill'),
    scoreVal: $('scoreVal'), streakVal: $('streakVal'), streakChip: $('streakChip'),
    timerFill: $('timerFill'), timerText: $('timerText'),
    qDifficulty: $('qDifficulty'), qPoints: $('qPoints'), questionText: $('questionText'),
    optionsGrid: $('optionsGrid'), feedbackText: $('feedbackText'),
    fiftyBtn: $('fiftyBtn'), timeBtn: $('timeBtn'),
    finalScore: $('finalScore'), pointsPop: $('pointsPop'),
    resultEmoji: $('resultEmoji'), resultTitle: $('resultTitle'),
    resCorrect: $('resCorrect'), resAccuracy: $('resAccuracy'),
    resStreak: $('resStreak'), resAvgTime: $('resAvgTime'),
    reviewList: $('reviewList'),
    confirmModal: $('confirmModal'),
    confettiCanvas: $('confettiCanvas'),
    toast: $('toast')
  };

  var toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.hidden = true; }, 3200);
  }

  /* ---------------- sound ---------------- */

  var audioCtx = null;
  function beep(freq, delay, dur) {
    if (store.muted) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      var t0 = audioCtx.currentTime + (delay || 0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.16, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + (dur || 0.16));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + (dur || 0.16) + 0.03);
    } catch (e) { /* audio unavailable */ }
  }
  function sfxCorrect() { beep(784, 0, 0.12); beep(1175, 0.09, 0.18); }
  function sfxWrong() { beep(233, 0, 0.22, 'sawtooth'); }
  function sfxFinish() { beep(784, 0, 0.12); beep(988, 0.1, 0.12); beep(1319, 0.2, 0.25); }

  function refreshSoundBtn() {
    els.soundBtn.textContent = store.muted ? '🔇 Sound off' : '🔊 Sound on';
    els.soundBtn.setAttribute('aria-pressed', String(!store.muted));
  }
  els.soundBtn.addEventListener('click', function () {
    store.muted = !store.muted;
    saveStore();
    refreshSoundBtn();
    if (!store.muted) beep(880, 0, 0.1);
  });

  /* ---------------- home rendering ---------------- */

  function renderCategories() {
    els.categoryGrid.innerHTML = '';
    Object.keys(CATEGORIES).forEach(function (id) {
      var cat = CATEGORIES[id];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'category-card';
      btn.style.setProperty('--cat', cat.color);
      btn.setAttribute('data-category', id);

      var icon = document.createElement('span');
      icon.className = 'cat-icon';
      icon.textContent = cat.icon;

      var name = document.createElement('span');
      name.className = 'cat-name';
      name.textContent = cat.name;

      var desc = document.createElement('span');
      desc.className = 'cat-desc';
      desc.textContent = cat.desc;

      var meta = document.createElement('span');
      meta.className = 'cat-meta';
      var count = document.createElement('span');
      count.textContent = cat.qs.length + ' questions';
      var best = document.createElement('span');
      var bestScore = store.bestByCategory[id];
      best.textContent = bestScore ? 'Best: ' + bestScore.toLocaleString('en-IN') : 'Not played yet';
      meta.appendChild(count);
      meta.appendChild(best);

      btn.appendChild(icon);
      btn.appendChild(name);
      btn.appendChild(desc);
      btn.appendChild(meta);
      btn.addEventListener('click', function () { startGame(id); });
      els.categoryGrid.appendChild(btn);
    });
  }

  function renderLeaderboard() {
    els.leaderboardList.innerHTML = '';
    var entries = store.leaderboard.slice(0, 10);
    els.leaderboardEmpty.hidden = entries.length > 0;
    entries.forEach(function (entry, i) {
      var li = document.createElement('li');
      var rank = document.createElement('span');
      rank.className = 'rank';
      rank.textContent = (i + 1) + '.';
      var who = document.createElement('span');
      who.className = 'who';
      who.textContent = entry.name;
      var small = document.createElement('small');
      small.textContent = entry.category + ' · ' + entry.difficulty + ' · ' + entry.date;
      who.appendChild(small);
      var pts = document.createElement('span');
      pts.className = 'pts';
      pts.textContent = Number(entry.score).toLocaleString('en-IN');
      li.appendChild(rank);
      li.appendChild(who);
      li.appendChild(pts);
      els.leaderboardList.appendChild(li);
    });
  }

  function renderDifficultyButtons() {
    document.querySelectorAll('.diff-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-diff') === store.difficulty);
    });
  }

  document.querySelectorAll('.diff-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      store.difficulty = btn.getAttribute('data-diff');
      saveStore();
      renderDifficultyButtons();
      beep(700, 0, 0.06);
    });
  });

  els.playerName.addEventListener('input', function () {
    store.name = els.playerName.value;
    saveStore();
  });

  function showScreen(which) {
    els.homeScreen.hidden = which !== 'home';
    els.gameScreen.hidden = which !== 'game';
    els.resultScreen.hidden = which !== 'result';
    window.scrollTo({ top: 0 });
  }

  /* ---------------- game state ---------------- */

  var game = null;
  var timerInterval = null;
  var advanceTimeout = null;
  var confettiRaf = null;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function stopTimers() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    if (advanceTimeout) { clearTimeout(advanceTimeout); advanceTimeout = null; }
  }

  function startGame(categoryId) {
    var cat = CATEGORIES[categoryId];
    if (!cat) return;
    var pool = shuffle(cat.qs).slice(0, Math.min(QUESTIONS_PER_GAME, cat.qs.length));
    var questions = pool.map(function (q) {
      var order = shuffle([0, 1, 2, 3]);
      return {
        text: q[0],
        options: order.map(function (i) { return q[1][i]; }),
        correctIndex: order.indexOf(q[2]),
        difficulty: q[3]
      };
    });

    game = {
      categoryId: categoryId,
      categoryName: cat.name,
      difficulty: store.difficulty,
      questions: questions,
      index: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      correct: 0,
      answers: [],
      phase: 'answer', // answer | feedback
      timeLeft: 0,
      timeLimit: 0,
      endAt: null,
      qStartAt: 0,
      totalTime: 0,
      fiftyUsed: false,
      timeUsed: false
    };

    els.gameCategory.textContent = cat.icon + ' ' + cat.name;
    els.fiftyBtn.disabled = false;
    els.timeBtn.disabled = false;
    showScreen('game');
    renderQuestion();
  }

  function currentQuestion() {
    return game ? game.questions[game.index] : null;
  }

  function renderQuestion() {
    var q = currentQuestion();
    if (!q || !game) return;
    game.phase = 'answer';
    var diff = DIFFICULTIES[game.difficulty];
    game.timeLimit = diff.seconds;
    game.timeLeft = diff.seconds;
    game.endAt = Date.now() + game.timeLeft * 1000;
    game.qStartAt = Date.now();

    els.qProgress.textContent = (game.index + 1) + '/' + game.questions.length;
    els.progressFill.style.width = ((game.index) / game.questions.length * 100) + '%';
    els.scoreVal.textContent = game.score.toLocaleString('en-IN');
    els.streakVal.textContent = game.streak;
    els.streakChip.classList.toggle('hot', game.streak >= 3);
    els.qDifficulty.textContent = DIFF_LABELS[q.difficulty] + ' · ' + BASE_POINTS[q.difficulty] + ' pts';
    els.qPoints.textContent = 'worth up to ' + Math.round((BASE_POINTS[q.difficulty] + diff.seconds * 5 + 150) * diff.mult) + ' pts';
    els.questionText.textContent = q.text;
    els.feedbackText.textContent = '';
    els.feedbackText.className = 'feedback';

    var grid = els.optionsGrid;
    grid.innerHTML = '';
    q.options.forEach(function (opt, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn pop-in';
      btn.setAttribute('data-option-index', i);
      var key = document.createElement('span');
      key.className = 'key';
      key.textContent = String.fromCharCode(65 + i);
      var label = document.createElement('span');
      label.textContent = opt;
      btn.appendChild(key);
      btn.appendChild(label);
      btn.addEventListener('click', function () { answerQuestion(i); });
      grid.appendChild(btn);
    });

    updateTimerUI();
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(tickTimer, 100);
  }

  function updateTimerUI() {
    if (!game) return;
    var frac = game.timeLimit > 0 ? Math.max(0, game.timeLeft / game.timeLimit) : 0;
    els.timerFill.style.width = (frac * 100) + '%';
    els.timerFill.classList.toggle('low', game.timeLeft <= 5 && game.phase === 'answer');
    els.timerText.textContent = Math.max(0, Math.ceil(game.timeLeft)) + 's';
    els.timerText.classList.toggle('low', game.timeLeft <= 5 && game.phase === 'answer');
  }

  function tickTimer() {
    if (!game || game.phase !== 'answer') return;
    game.timeLeft = (game.endAt - Date.now()) / 1000;
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      updateTimerUI();
      answerQuestion(null); // timeout
      return;
    }
    updateTimerUI();
  }

  function answerQuestion(choiceIdx) {
    if (!game || game.phase !== 'answer') return;
    var q = currentQuestion();
    if (!q) return;
    game.phase = 'feedback';
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }

    var elapsed = Math.max(0, (Date.now() - game.qStartAt) / 1000);
    game.totalTime += elapsed;
    var isCorrect = choiceIdx === q.correctIndex;
    var gained = 0;

    var buttons = els.optionsGrid.querySelectorAll('.option-btn');
    buttons.forEach(function (btn, i) {
      btn.disabled = true;
      if (i === q.correctIndex) btn.classList.add('correct');
      else if (i === choiceIdx) btn.classList.add('wrong');
    });

    if (isCorrect) {
      game.streak += 1;
      game.bestStreak = Math.max(game.bestStreak, game.streak);
      game.correct += 1;
      var streakBonus = Math.min(game.streak * 25, 150);
      gained = Math.round((BASE_POINTS[q.difficulty] + Math.round(game.timeLeft) * 5 + streakBonus) *
        DIFFICULTIES[game.difficulty].mult);
      game.score += gained;
      els.feedbackText.textContent = 'Correct! +' + gained + ' pts' + (game.streak >= 2 ? ' 🔥 streak ×' + game.streak : '');
      els.feedbackText.classList.add('good');
      sfxCorrect();
    } else {
      game.streak = 0;
      els.feedbackText.textContent = choiceIdx === null
        ? 'Time up! The answer was: ' + q.options[q.correctIndex]
        : 'Wrong — correct answer: ' + q.options[q.correctIndex];
      els.feedbackText.classList.add('bad');
      sfxWrong();
    }

    els.scoreVal.textContent = game.score.toLocaleString('en-IN');
    els.streakVal.textContent = game.streak;
    els.streakChip.classList.toggle('hot', game.streak >= 3);
    els.progressFill.style.width = (((game.index + 1) / game.questions.length) * 100) + '%';

    game.answers.push({
      text: q.text,
      options: q.options.slice(),
      correctIndex: q.correctIndex,
      chosenIndex: choiceIdx,
      difficulty: q.difficulty,
      gained: gained
    });

    advanceTimeout = setTimeout(function () {
      game.index += 1;
      if (game.index >= game.questions.length) finishGame();
      else renderQuestion();
    }, 1400);
  }

  /* lifelines */
  els.fiftyBtn.addEventListener('click', function () {
    if (!game || game.phase !== 'answer' || game.fiftyUsed) return;
    var q = currentQuestion();
    var wrongs = [0, 1, 2, 3].filter(function (i) { return i !== q.correctIndex; });
    var hide = shuffle(wrongs).slice(0, 2);
    var buttons = els.optionsGrid.querySelectorAll('.option-btn');
    hide.forEach(function (i) {
      buttons[i].classList.add('eliminated');
      buttons[i].disabled = true;
    });
    game.fiftyUsed = true;
    els.fiftyBtn.disabled = true;
    showToast('50-50 used — two wrong options eliminated.');
    beep(660, 0, 0.1);
  });

  els.timeBtn.addEventListener('click', function () {
    if (!game || game.phase !== 'answer' || game.timeUsed) return;
    game.timeUsed = true;
    game.endAt += 10000;
    game.timeLimit += 10;
    game.timeLeft = (game.endAt - Date.now()) / 1000;
    els.timeBtn.disabled = true;
    updateTimerUI();
    showToast('+10 seconds added!');
    beep(880, 0, 0.1);
  });

  /* keyboard 1-4 */
  document.addEventListener('keydown', function (e) {
    if (!game || game.phase !== 'answer') return;
    if (!els.confirmModal.hidden) return;
    var map = { '1': 0, '2': 1, '3': 2, '4': 3 };
    if (e.key in map) {
      var btn = els.optionsGrid.querySelectorAll('.option-btn')[map[e.key]];
      if (btn && !btn.disabled && !btn.classList.contains('eliminated')) btn.click();
    }
  });

  /* pause on tab hide (fair timer) */
  document.addEventListener('visibilitychange', function () {
    if (!game || game.phase !== 'answer') return;
    if (document.hidden) {
      if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
      game.timeLeft = Math.max(0, (game.endAt - Date.now()) / 1000);
      game.pausedAt = Date.now();
    } else if (game.pausedAt) {
      var hiddenFor = Date.now() - game.pausedAt;
      game.endAt += hiddenFor;
      game.qStartAt += hiddenFor;
      game.pausedAt = null;
      timerInterval = setInterval(tickTimer, 100);
    }
  });

  /* quit */
  $('quitBtn').addEventListener('click', function () {
    if (!game) return;
    els.confirmModal.hidden = false;
  });
  $('confirmCancelBtn').addEventListener('click', function () { els.confirmModal.hidden = true; });
  els.confirmModal.addEventListener('click', function (e) { if (e.target === els.confirmModal) els.confirmModal.hidden = true; });
  $('confirmYesBtn').addEventListener('click', function () {
    stopTimers();
    game = null;
    els.confirmModal.hidden = true;
    renderCategories();
    renderLeaderboard();
    showScreen('home');
  });

  /* ---------------- finish / results ---------------- */

  function finishGame() {
    stopTimers();
    var total = game.questions.length || 1;
    var accuracy = Math.round((game.correct / total) * 100);
    var dateStr = new Date().toISOString().slice(0, 10);

    // persist best + leaderboard
    var prevBest = store.bestByCategory[game.categoryId] || 0;
    if (game.score > prevBest) store.bestByCategory[game.categoryId] = game.score;
    if (game.score > 0) {
      store.leaderboard.push({
        name: (store.name || '').trim() || 'Player',
        score: game.score,
        category: game.categoryName,
        difficulty: DIFFICULTIES[game.difficulty].label,
        date: dateStr
      });
      store.leaderboard.sort(function (a, b) { return b.score - a.score; });
      store.leaderboard = store.leaderboard.slice(0, 10);
    }
    saveStore();

    els.resCorrect.textContent = game.correct + '/' + total;
    els.resAccuracy.textContent = accuracy + '%';
    els.resStreak.textContent = game.bestStreak;
    els.resAvgTime.textContent = (Math.round((game.totalTime / total) * 10) / 10) + 's';
    els.pointsPop.textContent = game.score > prevBest && prevBest > 0 && game.score > 0 ? 'New personal best for this category!' : '';

    var title, emoji;
    if (accuracy >= 90) { title = 'Quiz Master!'; emoji = '🏆'; }
    else if (accuracy >= 70) { title = 'Sharp Thinker!'; emoji = '🧠'; }
    else if (accuracy >= 50) { title = 'Getting Warm!'; emoji = '🔥'; }
    else { title = 'Keep Practising!'; emoji = '💪'; }
    els.resultTitle.textContent = title;
    els.resultEmoji.textContent = emoji;

    // review list
    els.reviewList.innerHTML = '';
    game.answers.forEach(function (a, i) {
      var li = document.createElement('li');
      li.className = 'review-item ' + (a.chosenIndex === a.correctIndex ? 'right' : 'wrong');
      var qEl = document.createElement('div');
      qEl.className = 'review-q';
      qEl.textContent = (i + 1) + '. ' + a.text;
      var aEl = document.createElement('div');
      aEl.className = 'review-a';
      if (a.chosenIndex === null) {
        aEl.innerHTML = 'You ran out of time · Correct: <span class="good"></span>';
        aEl.querySelector('.good').textContent = a.options[a.correctIndex];
      } else if (a.chosenIndex === a.correctIndex) {
        aEl.innerHTML = 'Your answer: <span class="good"></span>' + (a.gained ? ' (+' + a.gained + ' pts)' : '');
        aEl.querySelector('.good').textContent = a.options[a.correctIndex];
      } else {
        aEl.innerHTML = 'Your answer: <span class="bad"></span> · Correct: <span class="good"></span>';
        aEl.querySelector('.bad').textContent = a.options[a.chosenIndex];
        aEl.querySelector('.good').textContent = a.options[a.correctIndex];
      }
      li.appendChild(qEl);
      li.appendChild(aEl);
      els.reviewList.appendChild(li);
    });

    showScreen('result');
    countUpScore(game.score);
    sfxFinish();
    if (accuracy >= 60) launchConfetti();
    game.finishedCategory = game.categoryId;
  }

  function countUpScore(target) {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      els.finalScore.textContent = target.toLocaleString('en-IN');
      return;
    }
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var t = Math.min(1, (ts - start) / 800);
      els.finalScore.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))).toLocaleString('en-IN');
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  $('playAgainBtn').addEventListener('click', function () {
    var cat = game ? (game.finishedCategory || game.categoryId) : null;
    if (cat) startGame(cat);
  });
  $('homeBtn').addEventListener('click', function () {
    renderCategories();
    renderLeaderboard();
    showScreen('home');
  });

  /* confetti */
  function launchConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var canvas = els.confettiCanvas;
    canvas.hidden = false;
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var colors = ['#f59e0b', '#f97316', '#8b5cf6', '#22c55e', '#38bdf8', '#ec4899'];
    var pieces = [];
    for (var i = 0; i < 160; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.4,
        w: 6 + Math.random() * 7,
        h: 9 + Math.random() * 8,
        vy: 2 + Math.random() * 3.2,
        vx: -1.4 + Math.random() * 2.8,
        rot: Math.random() * Math.PI,
        vr: -0.12 + Math.random() * 0.24,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    var start = performance.now();
    function frame(now) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (now - start < 2800) {
        confettiRaf = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.hidden = true;
      }
    }
    if (confettiRaf) cancelAnimationFrame(confettiRaf);
    confettiRaf = requestAnimationFrame(frame);
  }

  /* ---------------- init ---------------- */

  els.playerName.value = store.name || '';
  refreshSoundBtn();
  renderDifficultyButtons();
  renderCategories();
  renderLeaderboard();
  showScreen('home');

  /* Test/automation hook */
  window.QuizRush = {
    getState: function () {
      return {
        screen: !els.gameScreen.hidden ? 'game' : !els.resultScreen.hidden ? 'result' : 'home',
        category: game ? game.categoryId : null,
        index: game ? game.index : -1,
        score: game ? game.score : 0,
        streak: game ? game.streak : 0,
        phase: game ? game.phase : null,
        timeLeft: game ? game.timeLeft : null
      };
    },
    getCurrentQuestion: function () {
      var q = currentQuestion();
      return q ? { text: q.text, options: q.options.slice(), correctIndex: q.correctIndex, difficulty: q.difficulty } : null;
    }
  };
})();
