(function () {
  'use strict';

  const SOURCES = {
    source1: window.THEORY_SOURCE_1,
    source2: window.THEORY_SOURCE_2,
    outline: window.THEORY_OUTLINE,
    synthesis: window.THEORY_SYNTHESIS
  };

  const BASE_DECKS = [
    window.QUIZ_SET_1,
    window.QUIZ_SET_2,
    window.QUIZ_SET_3,
    window.QUIZ_SET_4,
    window.QUIZ_SET_5,
    window.QUIZ_SET_6,
    window.QUIZ_SET_7
  ];

  const STORAGE_KEY = 'nlkt_duck_quiz_state_v1';

  const state = {
    mode: 'theory',
    activeSource: 'source1',
    searchQuery: '',
    activeDeckId: 'set1',
    decks: [],
    currentIndex: {},
    answers: {}
  };

  // DOM references
  const tabTheory = document.getElementById('tabTheory');
  const tabQuiz = document.getElementById('tabQuiz');
  const viewTheory = document.getElementById('viewTheory');
  const viewQuiz = document.getElementById('viewQuiz');

  const theorySearch = document.getElementById('theorySearch');
  const theoryToc = document.getElementById('theoryToc');
  const theoryContent = document.getElementById('theoryContent');
  const sourceButtons = Array.from(document.querySelectorAll('.source-btn'));

  const deckSelector = document.getElementById('deckSelector');
  const quizStage = document.getElementById('quizStage');
  const questionGrid = document.getElementById('questionGrid');
  const statProgress = document.getElementById('statProgress');
  const progressFill = document.getElementById('progressFill');
  const statCorrect = document.getElementById('statCorrect');
  const statWrong = document.getElementById('statWrong');
  const statRate = document.getElementById('statRate');
  const btnResetDeck = document.getElementById('btnResetDeck');

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function buildMixedDeck() {
    const allQuestions = BASE_DECKS.flatMap((d) => d.questions);
    const sampled = shuffleArray(allQuestions).slice(0, 30);
    return {
      id: 'mixed',
      title: 'Đề trộn ngẫu nhiên',
      subtitle: '30 câu ngẫu nhiên tổng hợp từ kho 245 câu hỏi để luyện phản xạ toàn diện',
      questions: sampled
    };
  }

  function initDecks() {
    state.decks = [...BASE_DECKS, buildMixedDeck()];
    state.decks.forEach((d) => {
      if (state.currentIndex[d.id] === undefined) state.currentIndex[d.id] = 0;
      if (!state.answers[d.id]) state.answers[d.id] = {};
    });
  }

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.answers) state.answers = parsed.answers;
        if (parsed.currentIndex) state.currentIndex = parsed.currentIndex;
      }
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        answers: state.answers,
        currentIndex: state.currentIndex
      }));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHtml(html) {
    const div = document.createElement('div');
    div.innerHTML = html;
    return (div.textContent || div.innerText || '').toLowerCase();
  }

  // ===========================
  // MODE SWITCHING
  // ===========================
  function setMode(mode) {
    state.mode = mode;
    const isTheory = mode === 'theory';

    tabTheory.classList.toggle('is-active', isTheory);
    tabTheory.setAttribute('aria-selected', String(isTheory));
    tabQuiz.classList.toggle('is-active', !isTheory);
    tabQuiz.setAttribute('aria-selected', String(!isTheory));

    viewTheory.hidden = !isTheory;
    viewQuiz.hidden = isTheory;

    if (!isTheory) {
      renderQuizAll();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ===========================
  // THEORY RENDERING
  // ===========================
  function renderTheory() {
    const src = SOURCES[state.activeSource];
    if (!src) return;

    sourceButtons.forEach((btn) => {
      const active = btn.dataset.source === state.activeSource;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const query = state.searchQuery.trim().toLowerCase();
    const filteredChapters = src.chapters.filter((ch) => {
      if (!query) return true;
      const haystack = (ch.title + ' ' + stripHtml(ch.html)).toLowerCase();
      return haystack.includes(query);
    });

    // Render TOC
    theoryToc.innerHTML = filteredChapters
      .map((ch) => `<li><a class="toc-link" href="#${escapeHtml(ch.id)}">${escapeHtml(ch.title)}</a></li>`)
      .join('');

    // Render Content
    let html = `
      <div class="source-header">
        <h1>${escapeHtml(src.title)}</h1>
        <p class="source-meta">${escapeHtml(src.subtitle)}</p>
      </div>
    `;

    if (filteredChapters.length === 0) {
      html += `
        <div class="search-empty">
          <p>Không tìm thấy nội dung phù hợp với từ khóa "<strong>${escapeHtml(state.searchQuery)}</strong>" trong phần này. Hãy thử chuyển sang nguồn tài liệu khác hoặc xóa từ khóa tìm kiếm.</p>
        </div>
      `;
    } else {
      html += filteredChapters
        .map((ch) => `
          <section class="chapter-section" id="${escapeHtml(ch.id)}">
            <h2>${escapeHtml(ch.title)}</h2>
            ${ch.html}
          </section>
        `)
        .join('');
    }

    theoryContent.innerHTML = html;
  }

  // ===========================
  // QUIZ RENDERING
  // ===========================
  function getActiveDeck() {
    return state.decks.find((d) => d.id === state.activeDeckId) || state.decks[0];
  }

  function renderDeckSelector() {
    deckSelector.innerHTML = state.decks
      .map((d) => {
        const active = d.id === state.activeDeckId;
        const deckAns = state.answers[d.id] || {};
        const answeredCount = Object.keys(deckAns).length;
        return `
          <button type="button" class="deck-tab ${active ? 'is-active' : ''}" role="tab" aria-selected="${active}" data-deck="${escapeHtml(d.id)}">
            <span class="deck-tab-title">${escapeHtml(d.title)}</span>
            <span class="deck-tab-sub">${answeredCount}/${d.questions.length} câu đã làm</span>
          </button>
        `;
      })
      .join('');

    deckSelector.querySelectorAll('.deck-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeDeckId = btn.dataset.deck;
        renderQuizAll();
      });
    });
  }

  function renderQuizStatsAndGrid() {
    const deck = getActiveDeck();
    const deckAns = state.answers[deck.id] || {};
    const total = deck.questions.length;
    const currentIdx = state.currentIndex[deck.id] || 0;

    let correct = 0;
    let wrong = 0;

    deck.questions.forEach((q) => {
      const chosen = deckAns[q.id];
      if (!chosen) return;
      const opt = q.options.find((o) => o.key === chosen);
      if (opt && opt.isCorrect) correct++;
      else wrong++;
    });

    const answered = correct + wrong;
    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
    const acc = answered > 0 ? Math.round((correct / answered) * 100) : 0;

    statProgress.textContent = `${answered} / ${total}`;
    progressFill.style.width = `${pct}%`;
    statCorrect.textContent = String(correct);
    statWrong.textContent = String(wrong);
    statRate.textContent = `${acc}%`;

    questionGrid.innerHTML = deck.questions
      .map((q, idx) => {
        const chosen = deckAns[q.id];
        let cls = 'q-cell';
        if (idx === currentIdx) cls += ' is-current';
        if (chosen) {
          const opt = q.options.find((o) => o.key === chosen);
          cls += opt && opt.isCorrect ? ' is-correct' : ' is-wrong';
        }
        return `<button type="button" class="${cls}" data-qidx="${idx}" aria-label="Câu ${idx + 1}">${idx + 1}</button>`;
      })
      .join('');

    questionGrid.querySelectorAll('.q-cell').forEach((cell) => {
      cell.addEventListener('click', () => {
        state.currentIndex[deck.id] = Number(cell.dataset.qidx);
        saveState();
        renderQuizAll();
      });
    });
  }

  function renderQuizStage() {
    const deck = getActiveDeck();
    const idx = Math.min(Math.max(state.currentIndex[deck.id] || 0, 0), deck.questions.length - 1);
    state.currentIndex[deck.id] = idx;

    const q = deck.questions[idx];
    const deckAns = state.answers[deck.id] || {};
    const chosenKey = deckAns[q.id] || null;
    const isAnswered = chosenKey !== null;
    const correctOpt = q.options.find((o) => o.isCorrect);
    const chosenOpt = isAnswered ? q.options.find((o) => o.key === chosenKey) : null;

    const optionsHtml = q.options
      .map((opt) => {
        let cls = 'option-btn';
        if (isAnswered) {
          if (opt.isCorrect) cls += ' is-correct-choice';
          else if (opt.key === chosenKey) cls += ' is-wrong-choice';
          else cls += ' is-dimmed';
        }
        return `
          <button type="button" class="${cls}" data-key="${escapeHtml(opt.key)}" ${isAnswered ? 'disabled' : ''}>
            <span class="option-key">${escapeHtml(opt.key)}</span>
            <span>${escapeHtml(opt.text)}</span>
          </button>
        `;
      })
      .join('');

    let analysisHtml = '';
    if (isAnswered) {
      const isRight = chosenOpt && chosenOpt.isCorrect;
      const verdictText = isRight
        ? `Chính xác. Bạn đã chọn đáp án ${chosenKey}.`
        : `Chưa chính xác. Bạn đã chọn đáp án ${chosenKey}, nhưng đáp án đúng là ${correctOpt ? correctOpt.key : ''}.`;

      const compareItemsHtml = q.options
        .map((opt) => {
          const selectedByUser = opt.key === chosenKey;
          const itemCls = [
            'compare-item',
            opt.isCorrect ? 'is-true' : 'is-false',
            selectedByUser ? 'is-user-selected' : ''
          ].join(' ');
          const statusLabel = opt.isCorrect ? 'Đáp án đúng' : 'Đáp án sai';
          const userMarker = selectedByUser ? ' (Bạn đã chọn)' : '';

          return `
            <div class="${itemCls}">
              <div class="compare-item-head">
                <span class="compare-opt-label">Đáp án ${escapeHtml(opt.key)}: ${escapeHtml(opt.text)}</span>
                <span class="compare-status">${statusLabel}${userMarker}</span>
              </div>
              <p class="compare-why"><strong>Tại vì sao?</strong> ${opt.why}</p>
            </div>
          `;
        })
        .join('');

      analysisHtml = `
        <div class="analysis-panel">
          <div class="analysis-verdict ${isRight ? 'is-right' : 'is-wrong'}">${escapeHtml(verdictText)}</div>
          <h3 class="analysis-heading">So sánh Đúng / Sai và giải thích tất cả 4 đáp án</h3>
          <div class="compare-list">
            ${compareItemsHtml}
          </div>
          <div class="compare-conclusion">
            <strong>Kết luận tổng hợp:</strong> ${q.conclusion}
          </div>
        </div>
      `;
    }

    quizStage.innerHTML = `
      <div class="q-meta-bar">
        <span class="q-number">Câu ${idx + 1} / ${deck.questions.length}</span>
        <span>Chủ đề: ${escapeHtml(q.topic)}</span>
      </div>
      <h2 class="q-prompt">${escapeHtml(q.question)}</h2>
      <div class="options-list">
        ${optionsHtml}
      </div>
      ${analysisHtml}
      <div class="stage-nav">
        <button type="button" class="btn-secondary" id="btnPrevQ" ${idx === 0 ? 'disabled' : ''}>Câu trước</button>
        <button type="button" class="btn-primary" id="btnNextQ" ${idx === deck.questions.length - 1 ? 'disabled' : ''}>Câu tiếp theo</button>
      </div>
    `;

    if (!isAnswered) {
      quizStage.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!state.answers[deck.id]) state.answers[deck.id] = {};
          state.answers[deck.id][q.id] = btn.dataset.key;
          saveState();
          renderQuizAll();
        });
      });
    }

    const prevBtn = document.getElementById('btnPrevQ');
    const nextBtn = document.getElementById('btnNextQ');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (idx > 0) {
          state.currentIndex[deck.id] = idx - 1;
          saveState();
          renderQuizAll();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (idx < deck.questions.length - 1) {
          state.currentIndex[deck.id] = idx + 1;
          saveState();
          renderQuizAll();
        }
      });
    }
  }

  function renderQuizAll() {
    renderDeckSelector();
    renderQuizStage();
    renderQuizStatsAndGrid();
  }

  // ===========================
  // EVENTS & INIT
  // ===========================
  tabTheory.addEventListener('click', () => setMode('theory'));
  tabQuiz.addEventListener('click', () => setMode('quiz'));

  sourceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeSource = btn.dataset.source;
      renderTheory();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  theorySearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderTheory();
  });

  btnResetDeck.addEventListener('click', () => {
    const deck = getActiveDeck();
    if (deck.id === 'mixed') {
      const idx = state.decks.findIndex((d) => d.id === 'mixed');
      state.decks[idx] = buildMixedDeck();
    }
    state.answers[deck.id] = {};
    state.currentIndex[deck.id] = 0;
    saveState();
    renderQuizAll();
  });

  loadSavedState();
  initDecks();
  renderTheory();
})();
