/* =========================================================
   VLDC2 · Interactive Study App Controller
   Hoạt động 100% qua file:/// (không cần server, không dùng ES Module)
   ========================================================= */
(function () {
  'use strict';

  const STORAGE_KEY = 'vldc2_study_state_v1';
  const DATA = window.VLDC2_DATA || {};
  const DIAGRAMS = window.VLDC2_DIAGRAMS || {};

  const TABS = [
    { id: 'roadmap', label: 'Lộ trình', hash: '#lo-trinh', badge: () => `${(DATA.roadmap?.sessions || []).length} buổi` },
    { id: 'theory', label: 'Lý thuyết', hash: '#ly-thuyet', badge: () => '18 mục' },
    { id: 'problems', label: 'Bài tập', hash: '#bai-tap', badge: () => `${(DATA.problems?.types || []).length} dạng` },
    { id: 'glossary', label: 'Thuật ngữ & Flashcards', hash: '#thuat-ngu', badge: () => `${(DATA.glossary?.flashcards || []).length} thẻ` },
    { id: 'exams', label: 'Đề thi thử', hash: '#de-thi', badge: () => `${(DATA.exams || []).length} đề` },
    { id: 'docs', label: 'Tài liệu in A4', hash: '#tai-lieu', badge: () => 'A4' }
  ];

  const defaultState = () => ({
    theme: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    mode: 'standard',
    tab: 'roadmap',
    tasksDone: {},
    theoryDone: {},
    problemsDone: {},
    cramChecklist: {},
    flashKnown: {},
    examRubric: {},
    selectedTheory: 'duong-suc-dien',
    selectedProblemGroup: 'all',
    selectedExam: 'exam2',
    selectedCramPlan: 'p24',
    cramTab: 'plans',
    glossaryCat: 'all',
    fcDeck: 'all',
    fcOnlyUnknown: false,
    fcIndex: 0
  });

  let state = loadState();
  let fcOrder = [];
  let timerInterval = null;
  let timerSecondsLeft = 90 * 60;
  let timerRunning = false;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* ignore quota errors */
    }
    updateGlobalProgress();
  }

  function toast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('is-show'), 2400);
  }

  function pdfHref(file, page) {
    if (!file) return '#';
    const enc = encodeURIComponent(file).replace(/%20/g, '%20');
    return `../${enc}${page ? '#page=' + page : ''}`;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Simple safe inline markdown for **bold** and `code` inside data strings */
  function fmt(str) {
    return String(str ?? '')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<span class="k">$1</span>');
  }

  function renderMath(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        /* ignore katex render errors */
      }
    }
  }

  function computeProgress() {
    const allTasks = (DATA.roadmap?.sessions || []).flatMap(s => s.tasks || []);
    const allTheory = (DATA.theory?.topics || []).slice(0, 18);
    const allProbs = (DATA.problems?.types || []).flatMap(t => t.problems || []);
    const total = allTasks.length + allTheory.length + allProbs.length;
    if (!total) return 0;
    const done =
      allTasks.filter(t => state.tasksDone[t.id]).length +
      allTheory.filter(t => state.theoryDone[t.id]).length +
      allProbs.filter(p => state.problemsDone[p.id]).length;
    return Math.round((done / total) * 100);
  }

  function updateGlobalProgress() {
    const pct = computeProgress();
    const txt = $('#globalProgressText');
    const bar = $('#globalProgressBar');
    if (txt) txt.textContent = pct + '%';
    if (bar) bar.style.width = pct + '%';
  }

  function applyThemeAndMode() {
    document.documentElement.setAttribute('data-theme', state.theme || 'light');
    document.documentElement.setAttribute('data-mode', state.mode || 'standard');
    const icon = $('#themeIcon');
    if (icon) icon.textContent = state.theme === 'dark' ? '☀' : '☾';
    $$('[data-mode-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.modeBtn === state.mode ? 'true' : 'false');
    });
    const nav = $('#mainNav');
    const view = $('#view');
    const cram = $('#cramView');
    if (state.mode === 'cram') {
      if (nav) nav.hidden = true;
      if (view) view.hidden = true;
      if (cram) cram.hidden = false;
      renderCramView();
    } else {
      if (nav) nav.hidden = false;
      if (view) view.hidden = false;
      if (cram) cram.hidden = true;
      renderNav();
      renderCurrentTab();
    }
  }

  function renderNav() {
    const nav = $('#mainNav');
    if (!nav) return;
    nav.innerHTML = TABS.map(t => `
      <button type="button" class="tab ${state.tab === t.id ? 'is-active' : ''}" data-tab="${t.id}">
        <span>${esc(t.label)}</span>
        <span class="tab__badge">${esc(t.badge())}</span>
      </button>
    `).join('');
  }

  function navigateTo(opts) {
    if (state.mode === 'cram') {
      state.mode = 'standard';
    }
    if (opts.tab) state.tab = opts.tab;
    if (opts.tab === 'theory' && opts.id) state.selectedTheory = opts.id;
    if (opts.tab === 'exams' && opts.examId) state.selectedExam = opts.examId;
    if (opts.tab === 'problems' && opts.id) {
      state.selectedProblemGroup = 'all';
      setTimeout(() => {
        const card = document.getElementById('prob-type-' + opts.id);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
    saveState();
    applyThemeAndMode();
    if (opts.tab === 'docs' && opts.docId) {
      openDocModal(opts.docId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCurrentTab() {
    const container = $('#view');
    if (!container) return;
    switch (state.tab) {
      case 'roadmap': renderRoadmap(container); break;
      case 'theory': renderTheory(container); break;
      case 'problems': renderProblems(container); break;
      case 'glossary': renderGlossary(container); break;
      case 'exams': renderExams(container); break;
      case 'docs': renderDocs(container); break;
      default: renderRoadmap(container);
    }
    renderMath(container);
  }

  /* =========================================================
     TAB 1: ROADMAP
     ========================================================= */
  function renderRoadmap(container) {
    const rm = DATA.roadmap || { sessions: [], preparation: { papers: [], tools: [], rules: [] }, files: [] };
    const totalTasks = rm.sessions.reduce((acc, s) => acc + s.tasks.length, 0);
    const doneTasks = rm.sessions.reduce((acc, s) => acc + s.tasks.filter(t => state.tasksDone[t.id]).length, 0);
    const doneTheory = (DATA.theory?.topics || []).slice(0, 18).filter(t => state.theoryDone[t.id]).length;
    const totalProbs = (DATA.problems?.types || []).reduce((acc, tp) => acc + tp.problems.length, 0);
    const doneProbs = (DATA.problems?.types || []).reduce((acc, tp) => acc + tp.problems.filter(p => state.problemsDone[p.id]).length, 0);

    container.innerHTML = `
      <div class="view">
        <section class="hero">
          <div class="hero__copy">
            <span class="eyebrow">Tự luận đóng tài liệu · 90 phút</span>
            <h1>Kế hoạch ôn tập Vật lý Đại cương 2</h1>
            <p class="lead">Cấu trúc đề thi: <strong>3,0đ Lý thuyết</strong> (18 mục) + <strong>4,0đ Điện–Từ</strong> (9 dạng) + <strong>3,0đ Quang học</strong> (3 dạng). Bấm trực tiếp từng nút để mở đúng trang PDF gốc.</p>
            <div class="hero__tags">
              <span class="badge badge--quang">Ưu tiên 1: Quang 3đ</span>
              <span class="badge badge--veryhigh">Xương sống: Ch.9 &amp; Maxwell</span>
              <span class="badge badge--dien">Điện–Từ: 9 dạng</span>
              <span class="badge badge--out">Đã lọc bỏ 5 chương ngoài giới hạn</span>
            </div>
            <div class="row mt-2">
              <button type="button" class="btn btn--primary" data-jump-tab="theory">Vào 18 mục Lý thuyết</button>
              <button type="button" class="btn btn--amber" id="goCramHeroBtn">⚡ Bật chế độ Cấp tốc (24h–72h)</button>
            </div>
          </div>
          <div class="hero__stats">
            <div class="stat">
              <span class="stat__label">Checklist buổi học</span>
              <strong class="stat__value">${doneTasks}/${totalTasks}</strong>
            </div>
            <div class="stat">
              <span class="stat__label">Lý thuyết 18 mục</span>
              <strong class="stat__value">${doneTheory}/18</strong>
            </div>
            <div class="stat">
              <span class="stat__label">Bài tập mẫu</span>
              <strong class="stat__value">${doneProbs}/${totalProbs}</strong>
            </div>
            <div class="stat">
              <span class="stat__label">Tổng tiến độ</span>
              <strong class="stat__value">${computeProgress()}%</strong>
            </div>
          </div>
        </section>

        <section class="mt-3">
          <div class="section-head">
            <div>
              <h2>Lộ trình 12 buổi chi tiết</h2>
              <p class="muted small">Đánh dấu từng việc hoàn thành — tự động lưu vào trình duyệt.</p>
            </div>
            <div class="row">
              <button type="button" class="btn btn--sm btn--ghost" id="expandAllSessions">Mở tất cả</button>
              <button type="button" class="btn btn--sm btn--ghost" id="collapseAllSessions">Thu gọn</button>
            </div>
          </div>
          <div class="roadmap">
            ${rm.sessions.map((s, idx) => {
              const sDone = s.tasks.filter(t => state.tasksDone[t.id]).length;
              const isAllDone = sDone === s.tasks.length && s.tasks.length > 0;
              return `
                <article class="session ${idx === 0 ? 'is-open' : ''} ${isAllDone ? 'is-done' : ''}" data-session-id="${s.id}">
                  <button type="button" class="session__head" data-toggle-session>
                    <span class="session__num">${s.number}</span>
                    <div>
                      <div class="session__title">Buổi ${s.number}: ${esc(s.title)}</div>
                      <div class="session__meta">
                        <span>⏱ ${esc(s.duration)}</span>
                        <span>· ${sDone}/${s.tasks.length} việc</span>
                        ${(s.focus || []).map(f => `<span class="badge ${f.includes('Quang') ? 'badge--quang' : f.includes('Cực') ? 'badge--veryhigh' : 'badge--dien'}">${esc(f)}</span>`).join('')}
                      </div>
                    </div>
                    <span class="session__chev" aria-hidden="true">▾</span>
                  </button>
                  <div class="session__body">
                    <p class="small muted mt-1"><strong>Mục tiêu:</strong> ${esc(s.goal)}</p>
                    <ul class="task-list">
                      ${s.tasks.map(t => {
                        const checked = !!state.tasksDone[t.id];
                        return `
                          <li class="task ${checked ? 'is-done' : ''}">
                            <input type="checkbox" id="chk-${t.id}" data-task-chk="${t.id}" ${checked ? 'checked' : ''}>
                            <div class="task__body">
                              <label class="task__text" for="chk-${t.id}">${fmt(t.text)}</label>
                              ${(t.links && t.links.length) ? `
                                <div class="task__links">
                                  ${t.links.map(lk => {
                                    if (lk.file) {
                                      return `<a class="pdf-link" href="${pdfHref(lk.file, lk.page)}" target="_blank" rel="noopener">📄 ${esc(lk.label)}</a>`;
                                    }
                                    return `<button type="button" class="task__link" data-nav='${JSON.stringify(lk)}'>→ ${esc(lk.label)}</button>`;
                                  }).join('')}
                                </div>
                              ` : ''}
                            </div>
                          </li>
                        `;
                      }).join('')}
                    </ul>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>

        <section class="mt-3">
          <div class="section-head">
            <div>
              <h2>Chuẩn bị thêm tài liệu &amp; dụng cụ ôn thi hiệu quả</h2>
              <p class="muted small">Chuẩn bị gọn một lần, dùng xuyên suốt 12 buổi.</p>
            </div>
          </div>
          <div class="grid grid--2">
            ${rm.preparation.papers.map(p => `
              <div class="card card--soft">
                <div class="card__head">
                  <div class="card__icon">${esc(p.icon)}</div>
                  <div>
                    <h3>${esc(p.title)}</h3>
                    <p class="small muted">${esc(p.desc)}</p>
                  </div>
                </div>
                <div class="mt-1">
                  <button type="button" class="btn btn--sm btn--primary" data-open-doc="${p.docId}">Mở &amp; In khổ A4</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="grid grid--2 mt-2">
            <div class="card">
              <h3>Dụng cụ phòng thi</h3>
              <ul class="steps mt-1">
                ${rm.preparation.tools.map(t => `<li><strong>${esc(t.title)}:</strong> ${esc(t.desc)}</li>`).join('')}
              </ul>
            </div>
            <div class="card">
              <h3>5 nguyên tắc ôn tập ăn điểm cao</h3>
              <ul class="steps mt-1">
                ${rm.preparation.rules.map(rl => `<li>${esc(rl)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </section>

        <section class="mt-3">
          <div class="section-head">
            <div>
              <h2>Bảng phân loại toàn bộ 22 file PDF &amp; 2 file ZIP gốc</h2>
              <p class="muted small">Nhấp trực tiếp vào tên file để mở PDF tại đúng trang bắt đầu học.</p>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Tên tệp</th>
                  <th>Loại</th>
                  <th>Nội dung</th>
                  <th>Vai trò ôn tập</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                ${rm.files.map(f => {
                  const isOut = f.status.toLowerCase().includes('ngoài') || f.status.toLowerCase().includes('trùng');
                  return `
                    <tr>
                      <td>${f.link ? `<a class="pdf-link" href="${pdfHref(f.link.file, f.link.page)}" target="_blank" rel="noopener">${esc(f.name)}</a>` : `<strong>${esc(f.name)}</strong>`}</td>
                      <td>${esc(f.kind)}</td>
                      <td>${esc(f.chapters)}</td>
                      <td class="small">${esc(f.role)}</td>
                      <td><span class="badge ${isOut ? 'badge--out' : 'badge--dien'}">${esc(f.status)}</span></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  /* =========================================================
     TAB 2: THEORY
     ========================================================= */
  function renderTheory(container) {
    const topics = DATA.theory?.topics || [];
    const outOfScope = DATA.theory?.outOfScope || [];
    const current = topics.find(t => t.id === state.selectedTheory) || topics[0];

    container.innerHTML = `
      <div class="view">
        <div class="section-head">
          <div>
            <h2>Lý thuyết tự luận (18 mục giới hạn + 3 mục hỗ trợ Quang)</h2>
            <p class="muted small">Mỗi chuyên đề gồm: khung trình bày 4 ý ăn trọn điểm, giải thích trực quan, sơ đồ SVG và câu hỏi hay ra.</p>
          </div>
        </div>

        <div class="split">
          <aside class="list-panel">
            <div class="topic-list">
              ${topics.map(t => {
                const active = current && current.id === t.id;
                const done = !!state.theoryDone[t.id];
                return `
                  <button type="button" class="topic-item ${active ? 'is-active' : ''} ${done ? 'is-done' : ''}" data-select-theory="${t.id}">
                    <span class="topic-item__num">${t.num}</span>
                    <span class="topic-item__main">
                      <span class="topic-item__title">${esc(t.title)}</span>
                      <span class="topic-item__sub">${esc(t.section)} · ${esc(t.chapter)}</span>
                    </span>
                    <span class="topic-item__dot" title="${done ? 'Đã nắm' : 'Chưa xong'}">${done ? '✓' : ''}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </aside>

          <div class="detail-panel">
            ${current ? renderTheoryDetail(current) : ''}
          </div>
        </div>

        <section class="mt-3" id="ngoai-gioi-han">
          <div class="section-head">
            <div>
              <h2>Các chương NGOÀI GIỚI HẠN (Đánh dấu bỏ qua — Tóm tắt nhanh)</h2>
              <p class="muted small">Không cần học sâu các chương này; chỉ đọc lướt công thức nhận diện phòng câu hỏi liên hệ.</p>
            </div>
          </div>
          <div class="grid grid--2">
            ${outOfScope.map(o => `
              <article class="out-item">
                <div class="row row--between">
                  <h3>${esc(o.chapter)}</h3>
                  <span class="badge ${o.badge.includes('nền') ? 'badge--mid' : 'badge--out'}">${esc(o.badge)}</span>
                </div>
                <p class="small muted mt-1">${esc(o.summary)}</p>
                <div class="out-summary mt-1">
                  <ul class="steps">
                    ${o.points.map(pt => `<li>${fmt(pt)}</li>`).join('')}
                  </ul>
                </div>
                <div class="mt-1">
                  <a class="pdf-link" href="${pdfHref(o.file, o.page)}" target="_blank" rel="noopener">📄 ${esc(o.file)} (tr. ${o.page})</a>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderTheoryDetail(t) {
    const topics = DATA.theory?.topics || [];
    const idx = topics.findIndex(x => x.id === t.id);
    const prev = idx > 0 ? topics[idx - 1] : null;
    const next = idx >= 0 && idx < topics.length - 1 ? topics[idx + 1] : null;
    const done = !!state.theoryDone[t.id];
    const prioClass = t.priority === 'veryhigh' ? 'badge--veryhigh' : t.priority === 'high' ? 'badge--high' : 'badge--mid';
    return `
      <article class="detail-card">
        <div class="detail-head">
          <div>
            <div class="row">
              <span class="badge ${prioClass}">${esc(t.priorityLabel)}</span>
              <span class="badge badge--dien">${esc(t.chapter)} · Mục ${esc(t.section)}</span>
              ${t.enTitle ? `<span class="small muted">${esc(t.enTitle)}</span>` : ''}
            </div>
            <h2 class="mt-1">${t.num}. ${esc(t.title)}</h2>
            <p class="muted small">${esc(t.summary)}</p>
          </div>
          <div class="row">
            <a class="pdf-link" href="${pdfHref(t.pdf.file, t.pdf.page)}" target="_blank" rel="noopener">📄 Mở slide (${esc(t.pdf.range)})</a>
            <button type="button" class="btn btn--sm ${done ? 'btn--ghost' : 'btn--primary'}" data-toggle-theory-done="${t.id}">
              ${done ? '✓ Đã nắm vững' : 'Đánh dấu đã thuộc'}
            </button>
          </div>
        </div>

        <div class="easy-box mt-2">
          <strong>Hiểu nhanh bản chất:</strong> ${esc(t.easy)}
        </div>

        ${t.diagram && DIAGRAMS[t.diagram] ? `
          <figure class="diagram-card mt-2">
            ${DIAGRAMS[t.diagram]}
          </figure>
        ` : ''}

        <div class="subblock mt-2">
          <h3>Khung trình bày tự luận ăn trọn điểm</h3>
          <ul class="frame-list mt-1">
            ${t.frame.map(item => `<li>${fmt(item)}</li>`).join('')}
          </ul>
        </div>

        ${t.formulas && t.formulas.length ? `
          <div class="subblock mt-2">
            <h3>Biểu thức cốt lõi</h3>
            <div class="formula-list mt-1">
              ${t.formulas.map(f => `
                <div class="formula-row">
                  <div class="formula-box">${f.tex}</div>
                  <div class="formula-note">${esc(f.note)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${t.qa && t.qa.length ? `
          <div class="subblock mt-2">
            <h3>Câu hỏi tự luận hay gặp</h3>
            <div class="qa-list mt-1">
              ${t.qa.map(item => `
                <details class="qa-item">
                  <summary>${esc(item.q)}</summary>
                  <div class="qa-answer">${fmt(item.a)}</div>
                </details>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="theory-pager">
          ${prev ? `<button type="button" class="btn btn--sm btn--ghost" data-select-theory="${prev.id}">← ${prev.num}. ${esc(prev.title)}</button>` : '<span></span>'}
          ${next ? `<button type="button" class="btn btn--sm btn--primary" data-select-theory="${next.id}">${next.num}. ${esc(next.title)} →</button>` : '<span></span>'}
        </div>
      </article>
    `;
  }

  /* =========================================================
     TAB 3: PROBLEMS
     ========================================================= */
  function renderProblems(container) {
    const types = DATA.problems?.types || [];
    const group = state.selectedProblemGroup || 'all';
    const filtered = group === 'all' ? types : types.filter(t => t.group === group);

    container.innerHTML = `
      <div class="view">
        <div class="section-head">
          <div>
            <h2>Ngân hàng 12 dạng bài tập trọng tâm</h2>
            <p class="muted small">9 dạng Điện–Từ (4,0đ) + 3 dạng Quang học (3,0đ). Toàn bộ đáp số đã được kiểm chứng số học.</p>
          </div>
          <div class="chips">
            <button type="button" class="chip ${group === 'all' ? 'is-active' : ''}" data-prob-group="all">Tất cả (12)</button>
            <button type="button" class="chip ${group === 'quang' ? 'is-active' : ''}" data-prob-group="quang">Quang học · 3đ (3)</button>
            <button type="button" class="chip ${group === 'dien' ? 'is-active' : ''}" data-prob-group="dien">Điện &amp; Từ · 4đ (9)</button>
            <button type="button" class="btn btn--sm btn--ghost" id="toggleAllSolutions">Mở hết lời giải</button>
          </div>
        </div>

        <div class="quick-jump mb-2" aria-label="Nhảy nhanh tới dạng bài">
          ${filtered.map(tp => `
            <button type="button" class="quick-jump__btn ${tp.group === 'quang' ? 'quick-jump__btn--quang' : ''}" data-scroll-to="prob-type-${tp.id}">
              ${tp.num}. ${esc(tp.title.replace(/\(.*?\)/g, '').trim())}
            </button>
          `).join('')}
        </div>

        <div class="stack">
          ${filtered.map(tp => `
            <section class="problem-type" id="prob-type-${tp.id}">
              <div class="type-head">
                <span class="type-num">${tp.num}</span>
                <div class="type-head__main">
                  <div class="type-title-row">
                    <h3>${esc(tp.title)}</h3>
                    <span class="badge ${tp.group === 'quang' ? 'badge--quang' : 'badge--dien'}">${esc(tp.section)}</span>
                  </div>
                  <div class="meta-links">
                    <a class="pdf-link" href="${pdfHref(tp.theoryPdf.file, tp.theoryPdf.page)}" target="_blank" rel="noopener">📘 ${esc(tp.theoryPdf.label)}</a>
                    <a class="pdf-link" href="${pdfHref(tp.pdf.file, tp.pdf.page)}" target="_blank" rel="noopener">📝 ${esc(tp.pdf.label)}</a>
                  </div>
                </div>
              </div>

              <div class="type-body">
                <div class="method-grid">
                  <div class="method-box">
                    <h4>Phương pháp giải chuẩn</h4>
                    <ol class="steps mt-1">
                      ${tp.method.map(m => `<li>${fmt(m)}</li>`).join('')}
                    </ol>
                  </div>
                  <div class="trap-box">
                    <h4>⚠ Bẫy hay mất điểm</h4>
                    <p class="small mt-1">${fmt(tp.traps)}</p>
                  </div>
                </div>

                <div class="problem-list mt-2">
                  ${tp.problems.map(p => {
                    const done = !!state.problemsDone[p.id];
                    return `
                      <article class="problem-card ${done ? 'is-done' : ''}">
                        <div class="problem-head">
                          <label class="prob-check">
                            <input type="checkbox" data-prob-chk="${p.id}" ${done ? 'checked' : ''}>
                            <strong>${esc(p.title)}</strong>
                          </label>
                          <div class="row">
                            <span class="problem-source">${esc(p.source)}</span>
                            <span class="badge badge--mid">${esc(p.difficulty)}</span>
                          </div>
                        </div>
                        <div class="problem-body">
                          <p class="problem-statement">${fmt(p.statement)}</p>
                          ${p.hints && p.hints.length ? p.hints.map((h, i) => `
                            <details class="hint mt-1">
                              <summary>💡 Gợi ý bước ${i + 1}</summary>
                              <div class="details-body">${fmt(h)}</div>
                            </details>
                          `).join('') : ''}
                          <details class="solution mt-1">
                            <summary>✓ Xem lời giải chi tiết &amp; đáp số</summary>
                            <div class="details-body">
                              <ol class="solution-steps">
                                ${p.steps.map(st => `<li>${fmt(st)}</li>`).join('')}
                              </ol>
                              <div class="answer-line mt-1"><strong>Đáp số:</strong> ${fmt(p.answer)}</div>
                            </div>
                          </details>
                        </div>
                      </article>
                    `;
                  }).join('')}
                </div>
              </div>
            </section>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* =========================================================
     TAB 4: GLOSSARY & FLASHCARDS
     ========================================================= */
  function getFilteredCards() {
    let cards = DATA.glossary?.flashcards || [];
    if (state.fcDeck !== 'all') {
      if (state.fcDeck === 'cram') {
        cards = cards.filter(c => c.cram);
      } else {
        cards = cards.filter(c => c.deck === state.fcDeck);
      }
    }
    if (state.fcOnlyUnknown) {
      cards = cards.filter(c => !state.flashKnown[c.id]);
    }
    return cards;
  }

  function renderGlossary(container) {
    const terms = DATA.glossary?.terms || [];
    const cats = ['all', ...Array.from(new Set(terms.map(t => t.cat)))];
    const activeCat = state.glossaryCat || 'all';
    const filteredTerms = activeCat === 'all' ? terms : terms.filter(t => t.cat === activeCat);

    const cards = getFilteredCards();
    if (!fcOrder.length || fcOrder.length !== cards.length || !cards.some(c => c.id === fcOrder[0])) {
      fcOrder = cards.map(c => c.id);
    }
    const orderedCards = fcOrder.map(id => cards.find(c => c.id === id)).filter(Boolean);
    const totalAll = (DATA.glossary?.flashcards || []).length;
    const knownAll = (DATA.glossary?.flashcards || []).filter(c => state.flashKnown[c.id]).length;
    const idx = orderedCards.length ? Math.min(state.fcIndex, orderedCards.length - 1) : 0;
    const card = orderedCards[idx];

    container.innerHTML = `
      <div class="view">
        <section>
          <div class="section-head">
            <div>
              <h2>Flashcards tương tác (${knownAll}/${totalAll} thẻ đã thuộc)</h2>
              <p class="muted small">Bấm vào thẻ để lật xem đáp án. Dùng nút lọc để chỉ ôn lại những thẻ chưa nhớ.</p>
            </div>
          </div>

          <div class="flashcard-layout">
            <div class="fc-controls">
              <div class="fc-filter-list">
                <button type="button" class="fc-filter ${state.fcDeck === 'all' ? 'is-active' : ''}" data-fc-deck="all">Tất cả thẻ (${totalAll})</button>
                <button type="button" class="fc-filter ${state.fcDeck === 'theory' ? 'is-active' : ''}" data-fc-deck="theory">Lý thuyết 18 mục</button>
                <button type="button" class="fc-filter ${state.fcDeck === 'formula' ? 'is-active' : ''}" data-fc-deck="formula">Công thức cốt lõi</button>
                <button type="button" class="fc-filter ${state.fcDeck === 'cram' ? 'is-active' : ''}" data-fc-deck="cram">⚡ Trọng tâm (Cram)</button>
              </div>
              <label class="checklist-item mt-2">
                <input type="checkbox" id="fcOnlyUnknownChk" ${state.fcOnlyUnknown ? 'checked' : ''}>
                <span class="small">Chỉ ôn thẻ chưa thuộc</span>
              </label>
              <div class="row mt-2">
                <button type="button" class="btn btn--sm btn--ghost" id="fcShuffleBtn">Xáo trộn</button>
                <button type="button" class="btn btn--sm btn--ghost" id="fcResetBtn">Đặt lại</button>
              </div>
              <div class="fc-progress mt-2">
                <div class="progress-track"><span style="width:${totalAll ? Math.round(knownAll / totalAll * 100) : 0}%"></span></div>
                <p class="tiny muted mt-1">${knownAll} đã thuộc · ${totalAll - knownAll} cần ôn</p>
              </div>
            </div>

            <div class="fc-stage-wrap">
              ${card ? `
                <div class="flashcard-stage">
                  <div class="flashcard" id="activeFlashcard" data-fc-id="${card.id}" tabindex="0" role="button" aria-label="Lật thẻ flashcard">
                    <div class="flashcard__face flashcard__front">
                      <span class="flashcard__deck">${card.cram ? '⚡ TRỌNG TÂM' : esc(card.deck.toUpperCase())}</span>
                      <div class="flashcard__front-text">${fmt(card.front)}</div>
                      <span class="flashcard__hint">Nhấn vào thẻ để xem đáp án ↻</span>
                    </div>
                    <div class="flashcard__face flashcard__back">
                      <span class="flashcard__back-label">Đáp án</span>
                      <div class="flashcard__back-text">${fmt(card.back)}</div>
                    </div>
                  </div>
                </div>
                <div class="fc-stage-bar">
                  <button type="button" class="btn btn--sm btn--ghost" id="fcPrevBtn">← Trước</button>
                  <span class="small muted">Thẻ ${idx + 1} / ${orderedCards.length}</span>
                  <button type="button" class="btn btn--sm btn--ghost" id="fcNextBtn">Sau →</button>
                </div>
                <div class="row mt-2" style="justify-content:center;">
                  <button type="button" class="btn btn--sm ${state.flashKnown[card.id] ? 'btn--ghost' : 'btn--danger'}" data-fc-mark="unknown" data-id="${card.id}">Cần ôn lại</button>
                  <button type="button" class="btn btn--sm btn--primary" data-fc-mark="known" data-id="${card.id}">✓ Đã thuộc</button>
                </div>
              ` : `
                <div class="fc-empty">
                  <p>🎉 Bạn đã thuộc hết toàn bộ thẻ trong bộ lọc này!</p>
                  <button type="button" class="btn btn--sm btn--primary mt-1" id="fcShowAllBtn">Hiện lại tất cả</button>
                </div>
              `}
            </div>
          </div>
        </section>

        <section class="mt-3">
          <div class="section-head">
            <div>
              <h2>Từ điển thuật ngữ Anh–Việt (${filteredTerms.length}/${terms.length})</h2>
              <p class="muted small">Khớp hệ ký hiệu và thuật ngữ gốc trong giáo trình Sears &amp; Zemansky.</p>
            </div>
            <input type="search" class="search" id="glossarySearch" placeholder="Tìm thuật ngữ (vd: Gauss, Huygens, flux)...">
          </div>

          <div class="chips mb-2">
            ${cats.map(c => `<button type="button" class="chip ${activeCat === c ? 'is-active' : ''}" data-glossary-cat="${esc(c)}">${c === 'all' ? 'Tất cả' : esc(c)}</button>`).join('')}
          </div>

          <div class="glossary-grid mt-2" id="glossaryGrid">
            ${filteredTerms.map(t => `
              <article class="term-card" data-term-text="${esc((t.vi + ' ' + t.en + ' ' + t.sym + ' ' + t.def).toLowerCase())}">
                <div class="term-card__top">
                  <div>
                    <div class="term-card__vi">${esc(t.vi)}</div>
                    <div class="term-card__en">${esc(t.en)}</div>
                  </div>
                  <span class="badge badge--dien">${esc(t.cat)}</span>
                </div>
                <div class="term-card__meta mt-1">
                  ${t.sym && t.sym !== '—' ? `<span class="k">${esc(t.sym)}</span>` : ''}
                  ${t.unit && t.unit !== '—' ? `<span class="tiny muted">Đơn vị: ${esc(t.unit)}</span>` : ''}
                </div>
                <p class="term-card__def mt-1">${esc(t.def)}</p>
              </article>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  }

  /* =========================================================
     TAB 5: EXAMS
     ========================================================= */
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderExams(container) {
    const exams = DATA.exams || [];
    const active = exams.find(e => e.id === state.selectedExam) || exams[0];
    const score = calcExamScore(active);

    container.innerHTML = `
      <div class="view">
        <div class="section-head">
          <div>
            <h2>Bộ 3 Đề thi thử tự luận (90 phút · 10,0 điểm)</h2>
            <p class="muted small">Cấu trúc chuẩn: 3,0đ Lý thuyết + 4,0đ Bài tập Điện–Từ + 3,0đ Bài tập Quang học.</p>
          </div>
        </div>

        <div class="exam-grid">
          ${exams.map(e => {
            const sc = calcExamScore(e);
            return `
              <button type="button" class="exam-card ${e.featured ? 'exam-card--featured' : ''} ${active && active.id === e.id ? 'is-active' : ''}" data-select-exam="${e.id}">
                <div class="row row--between">
                  <span class="badge ${e.level === 'Chuẩn thi' ? 'badge--veryhigh' : e.level === 'Phân loại' ? 'badge--quang' : 'badge--dien'}">${esc(e.level)}</span>
                  <span class="exam-card__score">${sc.toFixed(2)}/10</span>
                </div>
                <h3 class="mt-1">${esc(e.title)}</h3>
                <p class="small muted mt-1">${esc(e.desc)}</p>
                <div class="exam-card__meta mt-1">⏱ ${e.duration} phút · ${e.sections.reduce((a, s) => a + s.questions.length, 0)} câu</div>
              </button>
            `;
          }).join('')}
        </div>

        ${active ? `
          <div class="exam-timer-bar mt-3">
            <div class="row">
              <span class="timer-dot ${timerRunning ? 'is-urgent' : ''}"></span>
              <span class="exam-timer" id="examTimerDisplay">${formatTime(timerSecondsLeft)}</span>
              <button type="button" class="btn btn--sm btn--primary" id="timerToggleBtn">${timerRunning ? 'Tạm dừng' : 'Bắt đầu bấm giờ'}</button>
              <button type="button" class="btn btn--sm btn--ghost" id="timerResetBtn">Đặt lại 90:00</button>
            </div>
            <div class="score-box">
              Điểm tự chấm: <strong class="score" id="activeExamScore">${score.toFixed(2)}</strong> / 10,00đ
            </div>
          </div>

          <article class="exam-paper mt-2">
            <h2>${esc(active.title)}</h2>
            <p class="small muted">Làm ra giấy nháp trước, sau đó mở từng đáp án &amp; tích vào các ý biểu điểm bạn đã làm đúng.</p>

            ${active.sections.map(sec => `
              <section class="exam-section mt-3">
                <div class="exam-section__head">
                  <h3>${esc(sec.title)}</h3>
                  <span class="badge badge--dien">${esc(sec.points)}</span>
                </div>
                ${sec.questions.map(q => `
                  <div class="exam-question mt-2">
                    <div class="exam-question__head">
                      <h4>${esc(q.title)}</h4>
                    </div>
                    <p class="exam-question__text mt-1">${fmt(q.text)}</p>
                    <details class="solution mt-1">
                      <summary>Mở đáp án mẫu &amp; tự chấm biểu điểm</summary>
                      <div class="details-body">
                        <div class="model-answer">${fmt(q.answer)}</div>
                        <div class="rubric mt-1">
                          ${q.rubric.map(rb => {
                            const checked = !!state.examRubric[rb.id];
                            return `
                              <label class="rubric-item">
                                <input type="checkbox" data-rubric-chk="${rb.id}" ${checked ? 'checked' : ''}>
                                <span>${fmt(rb.text)}</span>
                                <span class="rubric-item__pts">+${rb.pts.toFixed(2)}đ</span>
                              </label>
                            `;
                          }).join('')}
                        </div>
                      </div>
                    </details>
                  </div>
                `).join('')}
              </section>
            `).join('')}
          </article>
        ` : ''}
      </div>
    `;
  }

  function calcExamScore(exam) {
    if (!exam) return 0;
    let sum = 0;
    exam.sections.forEach(sec => sec.questions.forEach(q => q.rubric.forEach(rb => {
      if (state.examRubric[rb.id]) sum += rb.pts;
    })));
    return sum;
  }

  /* =========================================================
     TAB 6: PRINTABLE A4 DOCS
     ========================================================= */
  function renderDocs(container) {
    container.innerHTML = `
      <div class="view">
        <div class="section-head">
          <div>
            <h2>Tài liệu bổ trợ in khổ A4</h2>
            <p class="muted small">Bấm xem trước hoặc In / Lưu PDF — bố cục tự tối ưu giấy trắng chữ đen sắc nét.</p>
          </div>
        </div>
        <div class="doc-grid">
          <article class="doc-card">
            <h3>∑ Tờ công thức tóm tắt A4</h3>
            <p class="small muted mt-1">Đầy đủ 7 nhóm công thức trong giới hạn thi + mục riêng nhận diện nhanh các chương ngoài giới hạn.</p>
            <div class="row mt-2">
              <button type="button" class="btn btn--primary btn--sm" data-open-doc="formula">Xem &amp; In A4</button>
            </div>
          </article>
          <article class="doc-card">
            <h3>✎ Khung trả lời 18 câu lý thuyết</h3>
            <p class="small muted mt-1">Mỗi câu cô đọng thành 4 ý chuẩn ngôn ngữ tự luận: Định nghĩa → Biểu thức → Ý nghĩa → Ứng dụng.</p>
            <div class="row mt-2">
              <button type="button" class="btn btn--primary btn--sm" data-open-doc="frames">Xem &amp; In A4</button>
            </div>
          </article>
          <article class="doc-card">
            <h3>⚙ Bảng hằng số, đơn vị SI &amp; quy ước dấu</h3>
            <p class="small muted mt-1">Gom gọn 12 hằng số vật lý, 17 đơn vị SI, 14 quy ước dấu sống còn và mẹo bấm máy tính Casio.</p>
            <div class="row mt-2">
              <button type="button" class="btn btn--primary btn--sm" data-open-doc="constants">Xem &amp; In A4</button>
            </div>
          </article>
        </div>
      </div>
    `;
  }

  function buildDocHtml(docId) {
    const ref = DATA.reference || {};
    if (docId === 'formula') {
      return `
        <div class="doc-a4">
          <h2>TỜ CÔNG THỨC TÓM TẮT VLDC2 (KHỔ A4)</h2>
          <p class="doc-meta">Cấu trúc thi: 3đ Lý thuyết + 4đ Điện–Từ + 3đ Quang học</p>
          ${(ref.formulaCategories || []).map(cat => `
            <div class="mt-2">
              <h3>${esc(cat.title)}</h3>
              ${cat.formulas.map(f => `
                <div class="doc-formula">
                  <div>${f.tex}</div>
                  <div class="doc-note">${esc(f.note)}</div>
                </div>
              `).join('')}
            </div>
          `).join('')}
          <div class="mt-2">
            <h3>Nhận diện nhanh — Các chương NGOÀI GIỚI HẠN</h3>
            ${(ref.outOfScopeFormulas || []).map(f => `
              <div class="doc-formula">
                <div>${f.tex}</div>
                <div class="doc-note">${esc(f.note)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
    if (docId === 'frames') {
      const topics = (DATA.theory?.topics || []).slice(0, 18);
      return `
        <div class="doc-a4">
          <h2>BỘ KHUNG TRẢ LỜI 18 CÂU LÝ THUYẾT VLDC2</h2>
          <p class="doc-meta">Dùng để tự viết lại 1 lần bằng tay &amp; dò nhanh trước khi vào phòng thi.</p>
          ${topics.map(t => `
            <div class="doc-item mt-2">
              <h3>${t.num}. ${esc(t.title)} (${esc(t.chapter)} · ${esc(t.section)})</h3>
              <ul class="steps">
                ${t.frame.map(it => `<li>${fmt(it)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;
    }
    return `
      <div class="doc-a4">
        <h2>BẢNG HẰNG SỐ, ĐƠN VỊ SI, QUY ƯỚC DẤU &amp; MẸO CASIO</h2>
        <p class="doc-meta">Tài liệu rà soát nhanh cạnh bàn học.</p>
        <div class="doc-two-col mt-2">
          <div>
            <h3>Hằng số vật lý</h3>
            <table class="data-table">
              <thead><tr><th>Ký hiệu</th><th>Giá trị</th><th>Đơn vị</th></tr></thead>
              <tbody>
                ${(ref.constants || []).map(c => `<tr><td><strong>${esc(c.symbol)}</strong></td><td>${esc(c.value)}</td><td>${esc(c.unit)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div>
            <h3>Đơn vị SI &amp; đổi nhanh</h3>
            <table class="data-table">
              <thead><tr><th>Đại lượng</th><th>Đơn vị</th><th>Lưu ý</th></tr></thead>
              <tbody>
                ${(ref.units || []).map(u => `<tr><td>${esc(u.quantity)}</td><td>${esc(u.unit)}</td><td class="tiny">${esc(u.note)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="mt-2">
          <h3>14 Quy ước dấu sống còn</h3>
          <ul class="steps">
            ${(ref.signRules || []).map(sr => `<li><strong>${esc(sr.title)}:</strong> ${esc(sr.rule)}</li>`).join('')}
          </ul>
        </div>
        <div class="mt-2">
          <h3>Mẹo bấm máy Casio fx-570 / 580 VN X</h3>
          <ul class="steps">
            ${((ref.calculatorTips || [])[0]?.items || []).map(it => `<li>${esc(it)}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  function openDocModal(docId) {
    const titles = {
      formula: 'Tờ công thức tóm tắt A4',
      frames: 'Khung trả lời 18 câu lý thuyết',
      constants: 'Bảng hằng số, đơn vị SI & quy ước dấu'
    };
    const html = buildDocHtml(docId);
    const modal = $('#modal');
    const body = $('#modalBody');
    const printArea = $('#printArea');
    $('#modalTitle').textContent = titles[docId] || 'Tài liệu A4';
    body.innerHTML = html;
    if (printArea) printArea.innerHTML = html;
    modal.hidden = false;
    renderMath(body);
    if (printArea) renderMath(printArea);
  }

  function closeModal() {
    const modal = $('#modal');
    if (modal) modal.hidden = true;
  }

  /* =========================================================
     CRAM MODE (Tách biệt hoàn toàn)
     ========================================================= */
  function renderCramView() {
    const el = $('#cramView');
    if (!el) return;
    const cram = DATA.cram || { plans: [], topTheory: [], coreFormulas: [], traps: [], checklist: [] };
    const plan = cram.plans.find(p => p.id === state.selectedCramPlan) || cram.plans[0];
    const doneChk = cram.checklist.filter(c => state.cramChecklist[c.id]).length;
    const cTab = state.cramTab || 'plans';
    const show = id => cTab === 'all' || cTab === id;

    el.innerHTML = `
      <div class="cram-shell">
        <section class="cram-banner">
          <div class="cram-banner__top">
            <div>
              <span class="cram-kicker">⚡ CHẾ ĐỘ CẤP TỐC / TRỌNG TÂM · ${state.theme === 'dark' ? 'NỀN TỐI' : 'NỀN SÁNG'}</span>
              <h1 class="mt-1">Không gian sinh tồn phòng thi VLDC2</h1>
              <p class="lead">Tập trung 100% vào phần điểm/thời gian cao nhất: <strong>3đ Quang + Cụm Chương 9/Maxwell + 5 dạng Điện–Từ dễ ăn điểm</strong>.</p>
            </div>
            <div class="row">
              <button type="button" class="btn btn--sm cram-banner__exit" id="cramThemeToggleBtn">${state.theme === 'dark' ? '☀ Chuyển nền sáng' : '☾ Chuyển nền tối'}</button>
              <button type="button" class="btn btn--sm cram-banner__exit" id="exitCramBtn">← Ôn toàn diện</button>
            </div>
          </div>
        </section>

        <nav class="cram-subnav" aria-label="Điều hướng nhanh chế độ cấp tốc">
          <button type="button" class="cram-pill ${cTab === 'plans' ? 'is-active' : ''}" data-cram-tab="plans">⏱ Lộ trình 24h–72h</button>
          <button type="button" class="cram-pill ${cTab === 'formulas' ? 'is-active' : ''}" data-cram-tab="formulas">∑ Công thức 7đ</button>
          <button type="button" class="cram-pill ${cTab === 'theory' ? 'is-active' : ''}" data-cram-tab="theory">✎ Top 8 Lý thuyết</button>
          <button type="button" class="cram-pill ${cTab === 'traps' ? 'is-active' : ''}" data-cram-tab="traps">⚠ 12 Bẫy hay sai</button>
          <button type="button" class="cram-pill ${cTab === 'checklist' ? 'is-active' : ''}" data-cram-tab="checklist">✓ Checklist (${doneChk}/${cram.checklist.length})</button>
          <button type="button" class="cram-pill ${cTab === 'all' ? 'is-active' : ''}" data-cram-tab="all">Xem tất cả</button>
        </nav>

        ${show('plans') ? `
          <section class="mt-2">
            <div class="section-head">
              <div><h2>Chọn gói sinh tồn theo thời gian còn lại</h2></div>
            </div>
            <div class="cram-plan-grid">
              ${cram.plans.map(p => `
                <button type="button" class="cram-plan-card ${plan && plan.id === p.id ? 'is-active' : ''}" data-cram-plan="${p.id}">
                  <span class="plan-target">${esc(p.target)}</span>
                  <strong>${esc(p.title)}</strong>
                  <small>${esc(p.desc)}</small>
                </button>
              `).join('')}
            </div>
            ${plan ? `
              <div class="stack-sm mt-2">
                ${plan.blocks.map(b => `
                  <div class="cram-block">
                    <div class="cram-block__head">
                      <span class="cram-block__time">${esc(b.time)}</span>
                      <h3>${esc(b.title)}</h3>
                    </div>
                    <p>${fmt(b.detail)}</p>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </section>
        ` : ''}

        ${show('formulas') ? `
          <section class="mt-2">
            <h2>Công thức xương sống 7 điểm bài tập</h2>
            <div class="cram-formula-strip mt-2">
              ${cram.coreFormulas.map(f => `
                <div class="cram-formula">
                  <div class="tiny muted">${esc(f.label)}</div>
                  <div class="mt-1">${f.tex}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${show('theory') ? `
          <section class="mt-2">
            <h2>Khung mẫu Top 8 câu lý thuyết xác suất cao nhất</h2>
            <div class="cram-grid-2 mt-2">
              ${cram.topTheory.map(t => `
                <article class="cram-theory-card">
                  <h3>${esc(t.title)}</h3>
                  <ul class="steps mt-1">
                    ${t.points.map(pt => `<li>${fmt(pt)}</li>`).join('')}
                  </ul>
                </article>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${show('traps') ? `
          <section class="mt-2">
            <h2>Top 12 bẫy chết người trong phòng thi</h2>
            <div class="trap-grid mt-2">
              ${cram.traps.map(tr => `
                <article class="trap-card">
                  <span class="trap-card__num">#${tr.num}</span>
                  <h4>${esc(tr.title)}</h4>
                  <p class="trap-fix">${esc(tr.fix)}</p>
                </article>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${show('checklist') ? `
          <section class="mt-2">
            <div class="card card--danger">
              <div class="row row--between">
                <h3>Checklist 2 giờ trước khi vào phòng thi</h3>
                <span class="badge badge--cram">${doneChk}/${cram.checklist.length} hoàn thành</span>
              </div>
              <div class="checklist mt-2">
                ${cram.checklist.map(c => {
                  const isDone = !!state.cramChecklist[c.id];
                  return `
                    <label class="checklist-item ${isDone ? 'is-done' : ''}">
                      <input type="checkbox" data-cram-chk="${c.id}" ${isDone ? 'checked' : ''}>
                      <span>${esc(c.text)}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>
          </section>
        ` : ''}
      </div>
    `;
    renderMath(el);
  }

  /* =========================================================
     EVENT DELEGATION
     ========================================================= */
  document.addEventListener('click', e => {
    const modeBtn = e.target.closest('[data-mode-btn]');
    if (modeBtn) {
      state.mode = modeBtn.dataset.modeBtn;
      saveState();
      applyThemeAndMode();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (e.target.closest('#goCramHeroBtn')) {
      state.mode = 'cram';
      saveState();
      applyThemeAndMode();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (e.target.closest('#exitCramBtn')) {
      state.mode = 'standard';
      saveState();
      applyThemeAndMode();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (e.target.closest('#cramThemeToggleBtn')) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyThemeAndMode();
      return;
    }

    const cramTabBtn = e.target.closest('[data-cram-tab]');
    if (cramTabBtn) {
      state.cramTab = cramTabBtn.dataset.cramTab;
      saveState();
      renderCramView();
      return;
    }

    if (e.target.closest('#expandAllSessions')) {
      $$('.session').forEach(s => s.classList.add('is-open'));
      return;
    }

    if (e.target.closest('#collapseAllSessions')) {
      $$('.session').forEach(s => s.classList.remove('is-open'));
      return;
    }

    if (e.target.closest('#toggleAllSolutions')) {
      const sols = $$('#view details.solution');
      const allOpen = sols.length && sols.every(d => d.open);
      sols.forEach(d => { d.open = !allOpen; });
      const btn = $('#toggleAllSolutions');
      if (btn) btn.textContent = allOpen ? 'Mở hết lời giải' : 'Thu gọn lời giải';
      return;
    }

    const scrollBtn = e.target.closest('[data-scroll-to]');
    if (scrollBtn) {
      const target = document.getElementById(scrollBtn.dataset.scrollTo);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (e.target.closest('#backTopBtn')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) {
      state.tab = tabBtn.dataset.tab;
      saveState();
      renderNav();
      renderCurrentTab();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const jumpBtn = e.target.closest('[data-jump-tab]');
    if (jumpBtn) {
      navigateTo({ tab: jumpBtn.dataset.jumpTab });
      return;
    }

    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      try { navigateTo(JSON.parse(navBtn.dataset.nav)); } catch (err) {}
      return;
    }

    const sesBtn = e.target.closest('[data-toggle-session]');
    if (sesBtn) {
      sesBtn.closest('.session').classList.toggle('is-open');
      return;
    }

    const thSel = e.target.closest('[data-select-theory]');
    if (thSel) {
      state.selectedTheory = thSel.dataset.selectTheory;
      saveState();
      renderTheory($('#view'));
      renderMath($('#view'));
      const panel = $('.detail-panel');
      if (panel && window.innerWidth <= 1040) {
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    const thDone = e.target.closest('[data-toggle-theory-done]');
    if (thDone) {
      const id = thDone.dataset.toggleTheoryDone;
      state.theoryDone[id] = !state.theoryDone[id];
      saveState();
      renderTheory($('#view'));
      renderMath($('#view'));
      toast(state.theoryDone[id] ? 'Đã đánh dấu nắm vững!' : 'Đã bỏ đánh dấu.');
      return;
    }

    const pgBtn = e.target.closest('[data-prob-group]');
    if (pgBtn) {
      state.selectedProblemGroup = pgBtn.dataset.probGroup;
      saveState();
      renderProblems($('#view'));
      renderMath($('#view'));
      return;
    }

    const fcDeck = e.target.closest('[data-fc-deck]');
    if (fcDeck) {
      state.fcDeck = fcDeck.dataset.fcDeck;
      state.fcIndex = 0;
      fcOrder = [];
      saveState();
      renderGlossary($('#view'));
      renderMath($('#view'));
      return;
    }

    if (e.target.closest('#activeFlashcard')) {
      $('#activeFlashcard').classList.toggle('is-flipped');
      return;
    }

    if (e.target.closest('#fcPrevBtn')) {
      const n = getFilteredCards().length;
      if (n) state.fcIndex = (state.fcIndex - 1 + n) % n;
      renderGlossary($('#view'));
      renderMath($('#view'));
      return;
    }

    if (e.target.closest('#fcNextBtn')) {
      const n = getFilteredCards().length;
      if (n) state.fcIndex = (state.fcIndex + 1) % n;
      renderGlossary($('#view'));
      renderMath($('#view'));
      return;
    }

    if (e.target.closest('#fcShuffleBtn')) {
      const arr = getFilteredCards().map(c => c.id);
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      fcOrder = arr;
      state.fcIndex = 0;
      renderGlossary($('#view'));
      renderMath($('#view'));
      toast('Đã xáo trộn thứ tự thẻ.');
      return;
    }

    if (e.target.closest('#fcResetBtn')) {
      state.flashKnown = {};
      state.fcIndex = 0;
      fcOrder = [];
      saveState();
      renderGlossary($('#view'));
      renderMath($('#view'));
      toast('Đã đặt lại tiến độ flashcards.');
      return;
    }

    if (e.target.closest('#fcShowAllBtn')) {
      state.fcOnlyUnknown = false;
      state.fcIndex = 0;
      fcOrder = [];
      saveState();
      renderGlossary($('#view'));
      renderMath($('#view'));
      return;
    }

    const fcMark = e.target.closest('[data-fc-mark]');
    if (fcMark) {
      const id = fcMark.dataset.id;
      if (fcMark.dataset.fcMark === 'known') {
        state.flashKnown[id] = true;
      } else {
        delete state.flashKnown[id];
      }
      const n = getFilteredCards().length;
      if (n) state.fcIndex = (state.fcIndex + 1) % n;
      saveState();
      renderGlossary($('#view'));
      renderMath($('#view'));
      return;
    }

    const gCat = e.target.closest('[data-glossary-cat]');
    if (gCat) {
      state.glossaryCat = gCat.dataset.glossaryCat;
      renderGlossary($('#view'));
      renderMath($('#view'));
      return;
    }

    const examSel = e.target.closest('[data-select-exam]');
    if (examSel) {
      state.selectedExam = examSel.dataset.selectExam;
      saveState();
      renderExams($('#view'));
      renderMath($('#view'));
      return;
    }

    if (e.target.closest('#timerToggleBtn')) {
      timerRunning = !timerRunning;
      const btn = $('#timerToggleBtn');
      if (btn) btn.textContent = timerRunning ? 'Tạm dừng' : 'Tiếp tục';
      if (timerRunning) {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
          if (timerSecondsLeft > 0) {
            timerSecondsLeft--;
            const disp = $('#examTimerDisplay');
            if (disp) disp.textContent = formatTime(timerSecondsLeft);
          } else {
            timerRunning = false;
            clearInterval(timerInterval);
            toast('Hết giờ 90 phút! Hãy dừng bút và chấm điểm.');
          }
        }, 1000);
      } else {
        clearInterval(timerInterval);
      }
      return;
    }

    if (e.target.closest('#timerResetBtn')) {
      timerRunning = false;
      clearInterval(timerInterval);
      timerSecondsLeft = 90 * 60;
      const disp = $('#examTimerDisplay');
      const btn = $('#timerToggleBtn');
      if (disp) disp.textContent = formatTime(timerSecondsLeft);
      if (btn) btn.textContent = 'Bắt đầu bấm giờ';
      return;
    }

    const cramPlan = e.target.closest('[data-cram-plan]');
    if (cramPlan) {
      state.selectedCramPlan = cramPlan.dataset.cramPlan;
      saveState();
      renderCramView();
      return;
    }

    const openDoc = e.target.closest('[data-open-doc]');
    if (openDoc) {
      openDocModal(openDoc.dataset.openDoc);
      return;
    }

    if (e.target.closest('[data-close-modal]')) {
      closeModal();
      return;
    }

    if (e.target.closest('#modalPrintBtn')) {
      window.print();
      return;
    }
  });

  document.addEventListener('change', e => {
    const taskChk = e.target.closest('[data-task-chk]');
    if (taskChk) {
      state.tasksDone[taskChk.dataset.taskChk] = taskChk.checked;
      saveState();
      const li = taskChk.closest('.task');
      if (li) li.classList.toggle('is-done', taskChk.checked);
      return;
    }

    const probChk = e.target.closest('[data-prob-chk]');
    if (probChk) {
      state.problemsDone[probChk.dataset.probChk] = probChk.checked;
      saveState();
      const card = probChk.closest('.problem-card');
      if (card) card.classList.toggle('is-done', probChk.checked);
      return;
    }

    const cramChk = e.target.closest('[data-cram-chk]');
    if (cramChk) {
      state.cramChecklist[cramChk.dataset.cramChk] = cramChk.checked;
      saveState();
      renderCramView();
      return;
    }

    const rubChk = e.target.closest('[data-rubric-chk]');
    if (rubChk) {
      state.examRubric[rubChk.dataset.rubricChk] = rubChk.checked;
      saveState();
      const active = (DATA.exams || []).find(ex => ex.id === state.selectedExam);
      const sc = $('#activeExamScore');
      if (sc) sc.textContent = calcExamScore(active).toFixed(2);
      return;
    }

    if (e.target.id === 'fcOnlyUnknownChk') {
      state.fcOnlyUnknown = e.target.checked;
      state.fcIndex = 0;
      fcOrder = [];
      saveState();
      renderGlossary($('#view'));
      renderMath($('#view'));
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'glossarySearch') {
      const q = e.target.value.trim().toLowerCase();
      $$('#glossaryGrid .term-card').forEach(card => {
        card.hidden = q ? !card.dataset.termText.includes(q) : false;
      });
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  window.addEventListener('scroll', () => {
    const btn = $('#backTopBtn');
    if (btn) btn.classList.toggle('is-show', window.scrollY > 360);
  }, { passive: true });

  /* Header controls: Theme, Export, Import */
  $('#themeBtn')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyThemeAndMode();
  });

  $('#exportBtn')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'vldc2_tien_do_on_tap.json';
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Đã xuất tệp sao lưu tiến độ JSON!');
  });

  $('#importBtn')?.addEventListener('click', () => $('#importFile')?.click());
  $('#importFile')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        state = Object.assign(defaultState(), parsed);
        saveState();
        applyThemeAndMode();
        toast('Đã khôi phục tiến độ thành công!');
      } catch (err) {
        toast('Tệp JSON không hợp lệ.');
      }
    };
    reader.readAsText(file);
  });

  /* Boot */
  function init() {
    updateGlobalProgress();
    applyThemeAndMode();
    /* Wait briefly for deferred KaTeX auto-render if CDN loads slightly after app.js */
    let tries = 0;
    const waitKatex = setInterval(() => {
      tries++;
      if (typeof window.renderMathInElement === 'function') {
        clearInterval(waitKatex);
        renderMath(document.body);
      } else if (tries > 25) {
        clearInterval(waitKatex);
        if (window.__katexFailed) toast('Không tải được KaTeX CDN — kiểm tra kết nối mạng để công thức đẹp hơn.');
      }
    }, 150);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
