(function () {
  'use strict';

  let slides = [];
  let currentIndex = 0;
  let currentRole = 'ALL';
  let isAnimating = false;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  // 1. 뷰포트 스케일링
  function fitSlides() {
    const stage = $('.presentation');
    if (!stage) return;
    const sx = stage.clientWidth / 960;
    const sy = stage.clientHeight / 540;
    const scale = Math.min(sx, sy);
    document.documentElement.style.setProperty('--slide-scale', String(scale));
  }

  // 2. 역할 필터
  const TOC_ROLES = [
    { value: 'ALL', label: '전체' },
    { value: 'ROLE_USER', label: 'USER' },
    { value: 'ROLE_ADMIN', label: 'ADMIN' },
    { value: 'ROLE_GUEST', label: 'GUEST' }
  ];
  function applyRoleFilter(role) {
    currentRole = role;
    slides = $$('.slide').filter(s => {
      const r = s.dataset.role || 'ALL';
      return role === 'ALL' || r === 'ALL' || r === role;
    });
    if (currentIndex >= slides.length) currentIndex = Math.max(0, slides.length - 1);
    showSlide(currentIndex, true);
    updateCounter();
    notifyParent('roleChange', role);
    // TOC가 열려있으면 역할 버튼 active 상태 + 슬라이드 목록 다시 렌더링
    const sb = $('#toc-sidebar');
    if (sb && sb.classList.contains('active')) renderTOC();
  }

  // 3. 슬라이드 전환
  function showSlide(index, immediate) {
    if (isAnimating && !immediate) return;
    if (index < 0 || index >= slides.length) return;
    isAnimating = true;
    $$('.slide').forEach(s => s.classList.remove('active'));
    slides[index].classList.add('active');
    currentIndex = index;
    updateCounter();
    notifyParent('slideChange', { index, id: slides[index].dataset.id, set: slides[index].dataset.set });
    syncHash();
    setTimeout(() => { isAnimating = false; }, 300);
  }

  function next() { if (currentIndex < slides.length - 1) showSlide(currentIndex + 1); }
  function prev() { if (currentIndex > 0) showSlide(currentIndex - 1); }

  // 4. 세트 이동
  function nextSet() {
    const cur = slides[currentIndex]?.dataset.set;
    for (let i = currentIndex + 1; i < slides.length; i++) {
      if (slides[i].dataset.set !== cur) return showSlide(i);
    }
  }
  function prevSet() {
    const cur = slides[currentIndex]?.dataset.set;
    for (let i = currentIndex - 1; i >= 0; i--) {
      if (slides[i].dataset.set !== cur) {
        const target = slides[i].dataset.set;
        for (let j = i; j >= 0; j--) {
          if (slides[j].dataset.set !== target) return showSlide(j + 1);
        }
        return showSlide(0);
      }
    }
  }

  // 5. URL hash 동기화
  function syncHash() {
    const slide = slides[currentIndex];
    if (!slide) return;
    const id = slide.dataset.id || String(currentIndex);
    history.replaceState(null, '', `#role=${currentRole}&slide=${id}`);
  }
  function readHash() {
    const m = location.hash.match(/role=([\w_]+)&slide=([\w-]+)/);
    if (!m) return;
    currentRole = m[1];
    const targetId = m[2];
    applyRoleFilter(currentRole);
    const idx = slides.findIndex(s => s.dataset.id === targetId);
    if (idx >= 0) showSlide(idx, true);
  }

  // 6. 카운터 갱신
  function updateCounter() {
    const cur = $('#counterCurrent');
    const tot = $('#counterTotal');
    if (cur) cur.textContent = String(currentIndex + 1);
    if (tot) tot.textContent = String(slides.length);
  }

  // 7. 키보드 네비게이션
  function onKeydown(e) {
    if (e.target.matches('input, textarea, select')) return;
    switch (e.key) {
      case 'ArrowRight': case ' ': case 'PageDown': e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); showSlide(0); break;
      case 'End': e.preventDefault(); showSlide(slides.length - 1); break;
      case 'Tab': e.preventDefault(); e.shiftKey ? prevSet() : nextSet(); break;
      case 't': case 'T': toggleTOC(); break;
      case 'f': case 'F': toggleFullscreen(); break;
      case '?': toggleHelp(); break;
      case 'Escape': closeOverlays(); break;
    }
  }
  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  }

  // 8. TOC
  function toggleTOC() {
    const ov = $('#toc-overlay'); const sb = $('#toc-sidebar');
    if (!ov || !sb) return;
    const open = !sb.classList.contains('active');
    ov.classList.toggle('active', open);
    sb.classList.toggle('active', open);
    if (open) renderTOC();
  }
  function renderTOC() {
    const sidebar = $('#toc-sidebar');
    const list = $('#toc-list');
    if (!sidebar || !list) return;

    // 역할 필터 버튼 그룹 (한 번만 생성, list 앞에 삽입)
    let roleBar = sidebar.querySelector('.toc-roles');
    if (!roleBar) {
      roleBar = document.createElement('div');
      roleBar.className = 'toc-roles';
      TOC_ROLES.forEach(r => {
        const btn = document.createElement('button');
        btn.className = 'toc-role-btn';
        btn.dataset.role = r.value;
        btn.textContent = r.label;
        btn.addEventListener('click', () => applyRoleFilter(r.value));
        roleBar.appendChild(btn);
      });
      list.parentNode.insertBefore(roleBar, list);
    }
    roleBar.querySelectorAll('.toc-role-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.role === currentRole);
    });

    // 슬라이드 목록 (필터된 slides 사용)
    list.innerHTML = '';
    slides.forEach((s, i) => {
      const li = document.createElement('li');
      const id = s.dataset.id || '';
      const title = s.querySelector('.header-title, h1, h2')?.textContent?.trim() || `슬라이드 ${i + 1}`;
      li.textContent = `${id} — ${title}`;
      if (i === currentIndex) li.classList.add('active');
      li.addEventListener('click', () => { showSlide(i); toggleTOC(); });
      list.appendChild(li);
    });
  }

  // 9. 도움말
  function toggleHelp() {
    const h = $('#helpOverlay');
    if (h) h.classList.toggle('active');
  }
  function closeOverlays() {
    $('#toc-overlay')?.classList.remove('active');
    $('#toc-sidebar')?.classList.remove('active');
    $('#helpOverlay')?.classList.remove('active');
    $$('.sim-modal-backdrop.active').forEach(m => m.classList.remove('active'));
  }

  // 10. 터치 스와이프
  let touchStartX = 0;
  function onTouchStart(e) { touchStartX = e.touches[0].clientX; }
  function onTouchEnd(e) {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); }
  }

  // 11. 인터랙티브 액션 핸들러
  function handleAction(action) {
    if (!action) return;
    // Support chained actions: "state:auth=loggedin,goto:dash-01,toast:success:환영합니다"
    action.split(',').forEach(a => runSingleAction(a.trim()));
  }

  function runSingleAction(action) {
    if (!action) return;
    const [type, ...rest] = action.split(':');
    const arg = rest.join(':');
    switch (type) {
      case 'goto': {
        const idx = slides.findIndex(s => s.dataset.id === arg);
        if (idx >= 0) showSlide(idx);
        break;
      }
      case 'modal': {
        const m = document.getElementById(arg);
        if (m) m.classList.add('active');
        break;
      }
      case 'toast': {
        const [variant, ...msg] = arg.split(':');
        showToast(variant, msg.join(':'));
        break;
      }
      case 'state': {
        const [k, v] = arg.split('=');
        notifyParent('state', { key: k, value: v });
        break;
      }
      case 'close-modal': {
        $$('.sim-modal-backdrop.active').forEach(m => m.classList.remove('active'));
        break;
      }
      case 'reveal': {
        const front = document.getElementById('flashcard-front');
        const back = document.getElementById('flashcard-back');
        const aFront = document.getElementById('rev-actions-front');
        const aBack = document.getElementById('rev-actions-back');
        if (front) front.style.display = 'none';
        if (back) back.style.display = 'block';
        if (aFront) aFront.style.display = 'none';
        if (aBack) aBack.style.display = 'flex';
        break;
      }
      case 'rate': {
        const progEl = document.getElementById('rev-progress');
        if (!progEl) break;
        const cur = parseInt(progEl.textContent, 10);
        if (cur >= 12) {
          handleAction('state:reviewProgress=complete,goto:card-06');
        } else {
          progEl.textContent = String(cur + 1);
          const front = document.getElementById('flashcard-front');
          const back = document.getElementById('flashcard-back');
          const aFront = document.getElementById('rev-actions-front');
          const aBack = document.getElementById('rev-actions-back');
          if (front) front.style.display = 'grid';
          if (back) back.style.display = 'none';
          if (aFront) aFront.style.display = 'block';
          if (aBack) aBack.style.display = 'none';
        }
        break;
      }
      case 'ai-generate': {
        showToast('info', 'AI가 카드를 만들고 있어요...');
        setTimeout(() => {
          const preview = document.getElementById('ai-preview');
          if (preview) preview.style.display = 'block';
        }, 1500);
        break;
      }
    }
  }

  function showToast(variant, message) {
    let toast = $('#sim-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'sim-toast';
      toast.className = 'sim-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = `sim-toast active ${variant || 'info'}`;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('active'), 2400);
  }

  // postMessage to parent shell
  function notifyParent(type, payload) {
    if (window.parent === window) return;
    try { window.parent.postMessage({ type, payload }, '*'); } catch (e) { /* ignore */ }
  }

  // 12. 부모 셸로부터 명령 수신
  function onMessageFromParent(e) {
    const d = e.data || {};
    if (d.type === 'navigate' && typeof d.delta === 'number') {
      d.delta > 0 ? next() : prev();
    }
    if (d.type === 'role') applyRoleFilter(d.value);
    if (d.type === 'goto') {
      const idx = slides.findIndex(s => s.dataset.id === d.value);
      if (idx >= 0) showSlide(idx);
    }
  }

  // ---- 초기화 ----
  function init() {
    slides = $$('.slide');
    fitSlides();
    applyRoleFilter('ALL');
    if (location.hash) readHash();
    else showSlide(0, true);

    window.addEventListener('resize', fitSlides);
    window.addEventListener('keydown', onKeydown);
    window.addEventListener('hashchange', readHash);
    window.addEventListener('message', onMessageFromParent);

    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });

    document.addEventListener('click', e => {
      const el = e.target.closest('[data-action]');
      if (el) {
        e.preventDefault();
        handleAction(el.dataset.action);
      }
    });

    // 도움말 외부 클릭 닫기
    $('#helpOverlay')?.addEventListener('click', e => {
      if (e.target.id === 'helpOverlay') closeOverlays();
    });
    $('#toc-overlay')?.addEventListener('click', closeOverlays);
    $$('.sim-modal-backdrop').forEach(m => {
      m.addEventListener('click', e => { if (e.target === m) m.classList.remove('active'); });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // 외부 노출 (디버깅)
  window.SBEngine = { showSlide, applyRoleFilter, next, prev, handleAction, runSingleAction };
})();
