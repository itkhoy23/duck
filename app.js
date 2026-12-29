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
    window.QUIZ_SET_7,
    window.QUIZ_SET_8,
    window.QUIZ_SET_9,
    window.QUIZ_SET_10,
    window.QUIZ_SET_11
  ];

  // Chọn lọc từ ngân hàng 445 câu dựa trên đề thi thực tế Nguyên lý kế toán (HUIT, UEH, NEU, HVTC)
  const LIKELY_EXAM_IDS = [
    's8-q1', 's8-q10', 's8-q11', 's8-q12', 's8-q13', 's8-q14', 's8-q16', 's8-q17', 's8-q21', 's8-q23',
    's1-q1', 's1-q2', 's1-q3', 's1-q5', 's1-q6',
    's9-q1', 's9-q2', 's9-q3', 's9-q4', 's9-q5', 's9-q9', 's9-q10', 's9-q13', 's9-q14', 's9-q22',
    's10-q1', 's10-q2', 's10-q3', 's10-q4', 's10-q5', 's10-q11', 's10-q14', 's10-q16', 's10-q24', 's10-q36',
    's11-q1', 's11-q3', 's11-q6', 's11-q8', 's11-q25'
  ];

  // 25 câu siêu trọng tâm giúp người ôn cấp tốc nhớ nhanh xương sống cả môn học
  const CRAM_EXAM_IDS = [
    's8-q1', 's8-q10', 's8-q11', 's8-q13', 's8-q17', 's8-q21',
    's9-q1', 's9-q7', 's9-q9', 's9-q10', 's9-q13', 's9-q21', 's9-q46',
    's10-q1', 's10-q3', 's10-q10', 's10-q12', 's10-q13', 's10-q16', 's10-q24',
    's11-q1', 's11-q6', 's11-q8', 's11-q13', 's11-q25'
  ];

  const FEATURED_DECK_IDS = new Set(['likely', 'cram']);

  const STORAGE_KEY = 'nlkt_duck_quiz_state_v2';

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

  const featuredDecks = document.getElementById('featuredDecks');
  const deckSelector = document.getElementById('deckSelector');
  const btnBackToTop = document.getElementById('btnBackToTop');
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

  function buildCuratedDeck(id, title, subtitle, ids, badge, variant) {
    const allQuestions = BASE_DECKS.flatMap((d) => d.questions);
    const byId = new Map(allQuestions.map((q) => [q.id, q]));
    const questions = ids.map((qid) => byId.get(qid)).filter(Boolean);
    return { id, title, subtitle, badge, variant, questions };
  }

  function buildMixedDeck() {
    const allQuestions = BASE_DECKS.flatMap((d) => d.questions);
    const sampled = shuffleArray(allQuestions).slice(0, 30);
    return {
      id: 'mixed',
      title: 'Đề trộn ngẫu nhiên',
      subtitle: '30 câu ngẫu nhiên tổng hợp từ kho 445 câu hỏi để luyện phản xạ toàn diện',
      questions: sampled
    };
  }

  function initDecks() {
    const likelyDeck = buildCuratedDeck(
      'likely',
      'Đề có khả năng',
      '40 câu tuyển chọn sát các dạng hay xuất hiện trong đề thi thực tế Nguyên lý kế toán (HUIT, UEH, NEU, HVTC).',
      LIKELY_EXAM_IDS,
      'Sát đề thi thực tế',
      'is-likely'
    );
    const cramDeck = buildCuratedDeck(
      'cram',
      'Đề ôn cấp tốc',
      '25 câu siêu trọng tâm bao phủ nguyên tắc, công thức, quy tắc Nợ/Có và các bẫy hay sai nhất để nhớ nhanh.',
      CRAM_EXAM_IDS,
      'Ôn nhanh trọng tâm',
      'is-cram'
    );
    state.decks = [likelyDeck, cramDeck, ...BASE_DECKS, buildMixedDeck()];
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
    setupTheoryScrollSpy();
  }

  let theoryObserver = null;
  function setupTheoryScrollSpy() {
    if (theoryObserver) {
      theoryObserver.disconnect();
      theoryObserver = null;
    }
    const sections = Array.from(theoryContent.querySelectorAll('.chapter-section'));
    const tocLinks = Array.from(theoryToc.querySelectorAll('.toc-link'));
    if (sections.length === 0 || tocLinks.length === 0 || !('IntersectionObserver' in window)) return;

    const setActiveLink = (id) => {
      tocLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
      });
    };

    setActiveLink(sections[0].id);

    theoryObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveLink(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => theoryObserver.observe(sec));
  }

  // ===========================
  // QUIZ RENDERING
  // ===========================
  function getActiveDeck() {
    return state.decks.find((d) => d.id === state.activeDeckId) || state.decks[0];
  }

  function renderDeckSelector() {
    const featured = state.decks.filter((d) => FEATURED_DECK_IDS.has(d.id));
    const regular = state.decks.filter((d) => !FEATURED_DECK_IDS.has(d.id));

    if (featuredDecks) {
      featuredDecks.innerHTML = featured
        .map((d) => {
          const active = d.id === state.activeDeckId;
          const deckAns = state.answers[d.id] || {};
          const answeredCount = Object.keys(deckAns).length;
          return `
            <button type="button" class="featured-card ${d.variant || ''} ${active ? 'is-active' : ''}" role="tab" aria-selected="${active}" data-deck="${escapeHtml(d.id)}">
              <span class="featured-badge">${escapeHtml(d.badge || '')}</span>
              <span class="featured-title">${escapeHtml(d.title)}</span>
              <span class="featured-desc">${escapeHtml(d.subtitle)}</span>
              <span class="featured-meta">${answeredCount}/${d.questions.length} câu đã làm</span>
            </button>
          `;
        })
        .join('');

      featuredDecks.querySelectorAll('.featured-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeDeckId = btn.dataset.deck;
          renderQuizAll();
        });
      });
    }

    deckSelector.innerHTML = regular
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
      <p class="shortcut-hint">Phím tắt: nhấn <kbd>1</kbd>–<kbd>4</kbd> để chọn đáp án A–D, <kbd>←</kbd> / <kbd>→</kbd> để chuyển câu.</p>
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

  // Keyboard shortcuts: 1-4 => A-D, ArrowLeft/ArrowRight => Prev/Next
  document.addEventListener('keydown', (e) => {
    if (state.mode !== 'quiz') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;

    const keyMap = { '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
    const deck = getActiveDeck();
    if (!deck || !deck.questions.length) return;
    const idx = state.currentIndex[deck.id] || 0;
    const q = deck.questions[idx];

    if (keyMap[e.key]) {
      const deckAns = state.answers[deck.id] || {};
      if (deckAns[q.id]) return;
      const targetKey = keyMap[e.key];
      const hasOpt = q.options.some((o) => o.key === targetKey);
      if (hasOpt) {
        e.preventDefault();
        if (!state.answers[deck.id]) state.answers[deck.id] = {};
        state.answers[deck.id][q.id] = targetKey;
        saveState();
        renderQuizAll();
      }
    } else if (e.key === 'ArrowRight' && idx < deck.questions.length - 1) {
      e.preventDefault();
      state.currentIndex[deck.id] = idx + 1;
      saveState();
      renderQuizAll();
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      state.currentIndex[deck.id] = idx - 1;
      saveState();
      renderQuizAll();
    }
  });

  // Back to top button visibility & click
  if (btnBackToTop) {
    const updateBackToTop = () => {
      btnBackToTop.hidden = window.scrollY < 280;
    };
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
    btnBackToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  loadSavedState();
  initDecks();
  renderTheory();
})();
