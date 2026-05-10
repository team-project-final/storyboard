(function () {
  'use strict';

  const BOARDS = [
    { value: 'all-web',         label: '전체 (Web)',                                file: 'boards/all-web.html' },
    { value: 'all-mobile',      label: '전체 (Mobile)',                             file: 'boards/all-mobile.html' },
    { value: 'lead',            label: '팀장 — Gateway / 인프라',                  file: 'boards/lead.html' },
    { value: 'platform',        label: '@platform-owner — auth/billing/noti/audit',file: 'boards/platform.html' },
    { value: 'engagement',      label: '@engagement-owner — community/game',       file: 'boards/engagement.html' },
    { value: 'knowledge-1',     label: '@knowledge-owner-1 — note',                file: 'boards/knowledge-1.html' },
    { value: 'knowledge-2',     label: '@knowledge-owner-2 — graph/chunking',      file: 'boards/knowledge-2.html' },
    { value: 'learning-card',   label: '@learning-card-owner — card/srs',          file: 'boards/learning-card.html' },
    { value: 'learning-ai',     label: '@learning-ai-owner — ai (FastAPI)',        file: 'boards/learning-ai.html' },
  ];

  const ROLES = ['ALL', 'ROLE_USER', 'ROLE_ADMIN', 'ROLE_GUEST'];

  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return Array.from(document.querySelectorAll(sel)); }

  function parseHash() {
    const m = location.hash.match(/board=([\w-]+)(?:.*role=([\w_]+))?(?:.*slide=([\w-]+))?/);
    return {
      board: (m && m[1]) || 'all-web',
      role:  (m && m[2]) || 'ALL',
      slide: (m && m[3]) || null,
    };
  }
  function writeHash(state) {
    const parts = [`board=${state.board}`];
    if (state.role && state.role !== 'ALL') parts.push(`role=${state.role}`);
    if (state.slide) parts.push(`slide=${state.slide}`);
    history.replaceState(null, '', '#' + parts.join('&'));
  }

  let state = parseHash();

  function loadBoard(boardValue) {
    const cfg = BOARDS.find(b => b.value === boardValue) || BOARDS[0];
    state.board = cfg.value;
    const fragment = state.role && state.role !== 'ALL' ? `#role=${state.role}` : '';
    const slide = state.slide ? (fragment ? `&slide=${state.slide}` : `#slide=${state.slide}`) : '';
    $('#stage-iframe').src = cfg.file + fragment + slide;
    $('#board-select').value = cfg.value;
    writeHash(state);
  }

  function setRole(role) {
    state.role = role;
    $$('.shell-role-btn').forEach(b => b.classList.toggle('active', b.dataset.role === role));
    const iframe = $('#stage-iframe');
    iframe.contentWindow?.postMessage({ type: 'role', value: role }, '*');
    writeHash(state);
  }

  function applyState(role) {
    const stored = sessionStorage.getItem(`sb_${role}`);
    return stored;
  }

  function init() {
    // Populate dropdown
    const sel = $('#board-select');
    sel.innerHTML = BOARDS.map(b => `<option value="${b.value}">${b.label}</option>`).join('');
    sel.value = state.board;
    sel.addEventListener('change', () => loadBoard(sel.value));

    // Role filter buttons
    ROLES.forEach(role => {
      const btn = document.createElement('button');
      btn.className = 'shell-role-btn' + (role === state.role ? ' active' : '');
      btn.dataset.role = role;
      btn.textContent = role === 'ALL' ? '전체' : role.replace('ROLE_', '');
      btn.addEventListener('click', () => setRole(role));
      $('.shell-role-filter').appendChild(btn);
    });

    // Nav buttons
    $('#nav-prev').addEventListener('click', () => {
      $('#stage-iframe').contentWindow?.postMessage({ type: 'navigate', delta: -1 }, '*');
    });
    $('#nav-next').addEventListener('click', () => {
      $('#stage-iframe').contentWindow?.postMessage({ type: 'navigate', delta: +1 }, '*');
    });

    // Help
    $('#shell-help-btn').addEventListener('click', () => $('#helpOverlay')?.classList.toggle('active'));
    $('#helpOverlay')?.addEventListener('click', e => {
      if (e.target.id === 'helpOverlay') $('#helpOverlay').classList.remove('active');
    });

    // Receive messages from iframe
    window.addEventListener('message', e => {
      const d = e.data || {};
      if (d.type === 'slideChange') {
        $('#counterCurrent').textContent = String(d.payload.index + 1);
        if (d.payload.id) state.slide = d.payload.id;
        writeHash(state);
      }
      if (d.type === 'state') {
        sessionStorage.setItem(`sb_${d.payload.key}`, d.payload.value);
      }
      if (d.type === 'roleChange') {
        // 보드(목차)에서 변경된 역할을 셸 UI에 반영 (postMessage 재전송 안 함, 무한 루프 방지)
        state.role = d.payload;
        $$('.shell-role-btn').forEach(b => b.classList.toggle('active', b.dataset.role === d.payload));
        writeHash(state);
      }
    });

    // Hashchange (manual URL edit)
    window.addEventListener('hashchange', () => {
      const ns = parseHash();
      if (ns.board !== state.board) { state = ns; loadBoard(state.board); setRole(state.role); }
    });

    // Initial load
    loadBoard(state.board);
    setRole(state.role);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
