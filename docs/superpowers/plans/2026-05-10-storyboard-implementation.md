# Synapse Storyboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Synapse 프로젝트의 55개 화면을 9개 시점(전체 Web/Mobile + 7명 담당자)으로 드롭다운 전환할 수 있는 인터랙티브 스토리보드를 만들고 GitHub Pages(`team-project-final.github.io/storyboard/`)에 자동 배포한다.

**Architecture:** `index.html` 메인 셸이 헤더 드롭다운으로 9개 `boards/*.html`을 iframe에 로드한다. 메인 셸은 GitHub Dark + Warm Amber 액센트, 목업 내부는 Warm Intellectual(Fraunces/Plus Jakarta Sans/Geist Mono)로 디자인 토큰을 분리한다. 5개 핵심 플로우(F1~F5)만 `.sim-*` 컴포넌트로 인터랙티브, 나머지는 정적 `.mock-*`. postMessage로 자식↔부모 상태(로그인/Pro 플랜) 동기화.

**Tech Stack:** Vanilla HTML/CSS/JavaScript (외부 라이브러리 0개), Google Fonts CDN (Fraunces/Plus Jakarta Sans/Inter/Noto Sans KR), GitHub Actions (`actions/configure-pages@v5` + `actions/upload-pages-artifact@v3` + `actions/deploy-pages@v4`).

**Spec Reference:** `docs/superpowers/specs/2026-05-10-storyboard-design.md`

**Source Documents:**
- `D:\workspace\final-project-syn\documents.wiki\06_화면_기능_정의서.md` — 55개 화면 ASCII 목업 + 기능 명세
- `D:\workspace\final-project-syn\documents.wiki\05_화면_흐름_시퀀스_다이어그램.md` — 12개 시퀀스 (5.1~5.12)
- `D:\workspace\final-project-syn\documents.wiki\17_스케줄.md` — 7명 담당자 매핑
- `D:\workspace\final-project-syn\syn\DESIGN.md` — Warm Intellectual 디자인 시스템

**Working Directory:** `D:\workspace\final-project-syn\storyboard\`

---

## File Structure (생성 예정)

```
storyboard/
├── index.html
├── README.md
├── .gitignore
├── assets/
│   ├── tokens.css
│   ├── shell.css
│   ├── shell.js
│   ├── storyboard-base.css
│   └── storyboard-engine.js
├── boards/
│   ├── all-web.html
│   ├── all-mobile.html
│   ├── lead.html
│   ├── platform.html
│   ├── engagement.html
│   ├── knowledge-1.html
│   ├── knowledge-2.html
│   ├── learning-card.html
│   └── learning-ai.html
├── docs/
│   └── superpowers/
│       ├── specs/2026-05-10-storyboard-design.md  (이미 존재)
│       └── plans/2026-05-10-storyboard-implementation.md  (이 파일)
└── .github/
    └── workflows/
        └── deploy.yml
```

---

## Task 1: Project Initialization (M0)

**Files:**
- Create: `D:\workspace\final-project-syn\storyboard\.gitignore`
- Create: `D:\workspace\final-project-syn\storyboard\README.md`
- Init: `D:\workspace\final-project-syn\storyboard\` git repository

### Step 1.1: Create `.gitignore`

- [ ] **Create `.gitignore`**

```
.DS_Store
Thumbs.db
.vscode/
.idea/
*.swp
*.swo
node_modules/
```

### Step 1.2: Create `README.md`

- [ ] **Create `README.md`** with the following content:

```markdown
# Synapse Storyboard

> 통합 학습-지식 그래프 SaaS Synapse의 화면 설계 스토리보드 v1.0
> **배포 URL**: https://team-project-final.github.io/storyboard/

## 개요

`documents.wiki`의 화면/요구사항 문서와 `syn/DESIGN.md`를 기반으로 작성된 9개 시점의 인터랙티브 스토리보드입니다. 헤더 드롭다운으로 전체 Web/Mobile 뷰와 7명 담당자별 뷰를 전환합니다.

## 9개 보드

| 드롭다운 옵션 | 담당 | 화면 수 |
|---|---|---|
| 전체 (Web) | 통합뷰 | ~51 |
| 전체 (Mobile) | 통합뷰 | ~33 |
| 팀장 | Gateway / 인프라 | ~8 (시퀀스/아키텍처) |
| @platform-owner | auth + billing + notification + audit | 18 |
| @engagement-owner | community + gamification | 15 |
| @knowledge-owner-1 | note | 8 |
| @knowledge-owner-2 | graph + chunking | 4 |
| @learning-card-owner | card + srs | 8 |
| @learning-ai-owner | ai (FastAPI) | 2 |

## 키보드 단축키

| 키 | 기능 |
|---|---|
| ←  → | 이전/다음 슬라이드 |
| Tab / Shift+Tab | 다음/이전 화면 세트 |
| T | 목차 사이드바 |
| F | 풀스크린 |
| ? | 도움말 |
| Escape | 풀스크린/목차/모달 닫기 |

## 인터랙티브 플로우 (F1~F5)

작동하는 핵심 5개 흐름 — 좌측 하단 🎮 배지로 표시됩니다.

- **F1** 로그인 → 대시보드 진입 (AUTH-001 → DASH-001)
- **F2** 대시보드 → 복습 세션 → 결과 (DASH-001 → CARD-005 → CARD-006)
- **F3** 노트 에디터 → AI 카드 생성 → 저장 (NOTE-002 → CARD-004 → CARD-001)
- **F4** 통합 검색 → 결과 → 노트 상세 (SEARCH-001 → NOTE-003)
- **F5** Pro 구독 (BILLING-001 → 결제 모달 → DASH-001 Pro 활성화)

## 로컬 실행

```bash
cd storyboard
python -m http.server 5500
# 브라우저: http://localhost:5500/
```

또는 VS Code Live Server 확장 사용.

## 배포

`main` 브랜치 push 시 GitHub Actions로 자동 배포됩니다.

### 1회 설정 (관리자)

1. GitHub repo → **Settings → Pages**
2. **Source: GitHub Actions** 선택
3. **Settings → Actions → General → Workflow permissions**: "Read and write permissions"

## 라이선스

Synapse 프로젝트 내부 자료.
```

### Step 1.3: Initialize git and first commit

- [ ] **Run git init and connect remote**

```bash
cd D:\workspace\final-project-syn\storyboard
git init -b main
git remote add origin https://github.com/team-project-final/storyboard.git
git add .gitignore README.md docs/
git commit -m "chore: initial storyboard structure with spec and plan"
```

**Verification:** `git log --oneline` shows 1 commit. `git remote -v` shows origin pointing to team-project-final/storyboard.git.

> 원격 push는 Task 9에서 모든 산출물이 준비된 후 수행. 지금은 push 금지.

---

## Task 2: Foundation Skeleton (M1)

**Files:**
- Create: `D:\workspace\final-project-syn\storyboard\assets\tokens.css`
- Create: `D:\workspace\final-project-syn\storyboard\assets\shell.css`
- Create: `D:\workspace\final-project-syn\storyboard\assets\storyboard-base.css`
- Create: `D:\workspace\final-project-syn\storyboard\assets\storyboard-engine.js`
- Create: `D:\workspace\final-project-syn\storyboard\assets\shell.js`
- Create: `D:\workspace\final-project-syn\storyboard\index.html`
- Create: `D:\workspace\final-project-syn\storyboard\boards\all-web.html` (sample only — title + 1 mock screen)

### Step 2.1: Create `assets/tokens.css`

- [ ] **Create `assets/tokens.css`** with the complete token definitions from spec §4.1:

```css
:root {
  /* ---- 셸 토큰 (GitHub Dark) ---- */
  --shell-bg: #0d1117;
  --shell-surface: #161b22;
  --shell-border: #21262d;
  --shell-border-strong: #30363d;
  --shell-text: #c9d1d9;
  --shell-text-dim: #8b949e;
  --shell-text-bright: #f0f6fc;
  --shell-link: #58a6ff;
  --shell-accent: #D97706;
  --shell-accent-soft: #FEF3C7;
  --shell-font-sans: "Inter", "Noto Sans KR", system-ui, sans-serif;
  --shell-font-mono: "Geist Mono", "Fira Code", "Consolas", monospace;

  /* ---- 목업 토큰 (Warm Intellectual) ---- */
  --mock-bg: #FAFAF9;
  --mock-surface: #FFFFFF;
  --mock-surface-muted: #F5F5F4;
  --mock-border: #E7E5E4;
  --mock-border-strong: #D6D3D1;
  --mock-text: #1C1917;
  --mock-text-muted: #57534E;
  --mock-text-faint: #A8A29E;
  --mock-primary: #D97706;
  --mock-primary-hover: #B45309;
  --mock-primary-light: #FEF3C7;
  --mock-secondary: #0D9488;
  --mock-success: #16A34A;
  --mock-warning: #F59E0B;
  --mock-error: #DC2626;
  --mock-info: #0EA5E9;
  --mock-font-display: "Fraunces", Georgia, serif;
  --mock-font-body: "Plus Jakarta Sans", system-ui, sans-serif;
  --mock-font-mono: "Geist Mono", monospace;
  --mock-radius-sm: 4px;
  --mock-radius-md: 8px;
  --mock-radius-lg: 12px;

  /* ---- 역할 토큰 ---- */
  --role-color: #8b949e;
  --role-bg: #21262d;
  --role-text: #c9d1d9;

  /* ---- 슬라이드 캔버스 ---- */
  --slide-width: 960px;
  --slide-height: 540px;
}

[data-role="ROLE_GUEST"]  { --role-color:#A8A29E; --role-bg:#1C1917; --role-text:#E7E5E4; }
[data-role="ROLE_USER"]   { --role-color:#D97706; --role-bg:#451A03; --role-text:#FEF3C7; }
[data-role="ROLE_ADMIN"]  { --role-color:#0D9488; --role-bg:#042F2E; --role-text:#A7F3D0; }
```

### Step 2.2: Create `assets/shell.css`

- [ ] **Create `assets/shell.css`** for the main shell layout:

```css
*,*::before,*::after { box-sizing: border-box; }
html, body { margin:0; padding:0; height:100%; }
body {
  background: var(--shell-bg);
  color: var(--shell-text);
  font-family: var(--shell-font-sans);
  font-size: 14px;
  line-height: 1.5;
  overflow: hidden;
}

.shell {
  display: grid;
  grid-template-rows: 56px 32px 1fr;
  height: 100vh;
}

/* 1행: 헤더 */
.shell-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 20px;
  background: var(--shell-surface);
  border-bottom: 1px solid var(--shell-border);
}
.shell-logo {
  font-family: "Fraunces", Georgia, serif;
  font-size: 20px;
  font-weight: 600;
  color: var(--shell-accent);
}
.shell-title {
  color: var(--shell-text-dim);
  font-size: 13px;
}
.shell-board-select {
  margin-left: auto;
  background: var(--shell-bg);
  color: var(--shell-text-bright);
  border: 1px solid var(--shell-border-strong);
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 13px;
  cursor: pointer;
  min-width: 220px;
}
.shell-board-select:focus {
  outline: none;
  border-color: var(--shell-accent);
  box-shadow: 0 0 0 2px var(--shell-accent-soft);
}
.shell-help-btn {
  background: transparent;
  color: var(--shell-text-dim);
  border: 1px solid var(--shell-border-strong);
  border-radius: 6px;
  width: 32px; height: 32px;
  cursor: pointer;
}
.shell-help-btn:hover { color: var(--shell-text-bright); border-color: var(--shell-accent); }

/* 2행: 보조 바 */
.shell-subbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 20px;
  background: var(--shell-bg);
  border-bottom: 1px solid var(--shell-border);
  font-size: 12px;
  color: var(--shell-text-dim);
}
.shell-role-filter { display: flex; gap: 4px; }
.shell-role-btn {
  background: transparent;
  color: var(--shell-text-dim);
  border: 1px solid var(--shell-border);
  border-radius: 4px;
  padding: 2px 10px;
  font-size: 11px;
  cursor: pointer;
}
.shell-role-btn.active {
  color: var(--shell-text-bright);
  background: var(--shell-border);
  border-color: var(--shell-accent);
}
.shell-counter { margin-left: auto; font-family: var(--shell-font-mono); }
.shell-nav-btn {
  background: transparent;
  color: var(--shell-text-dim);
  border: 1px solid var(--shell-border);
  border-radius: 4px;
  width: 24px; height: 22px;
  cursor: pointer;
  font-size: 12px;
}
.shell-nav-btn:hover { color: var(--shell-accent); border-color: var(--shell-accent); }

/* 3행: iframe */
.shell-stage {
  position: relative;
  background: var(--shell-bg);
}
.shell-stage iframe {
  width: 100%;
  height: 100%;
  border: 0;
  background: var(--shell-bg);
}

/* 도움말 오버레이 */
.help-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.7);
  display: none;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.help-overlay.active { display: flex; }
.help-card {
  background: var(--shell-surface);
  border: 1px solid var(--shell-border-strong);
  border-radius: 12px;
  padding: 24px 32px;
  max-width: 440px;
}
.help-card h2 { margin: 0 0 16px; font-size: 16px; color: var(--shell-text-bright); }
.help-card kbd {
  background: var(--shell-bg);
  border: 1px solid var(--shell-border-strong);
  border-bottom-width: 2px;
  border-radius: 4px;
  padding: 1px 6px;
  font-family: var(--shell-font-mono);
  font-size: 11px;
  color: var(--shell-text-bright);
}
```

### Step 2.3: Create `assets/storyboard-base.css`

- [ ] **Create `assets/storyboard-base.css`** with full slide canvas + mock components:

```css
/* ---- 보드 캔버스 (web-storyboard 스킬 표준) ---- */
*,*::before,*::after { box-sizing: border-box; }
html, body { margin:0; padding:0; height:100%; overflow: hidden; background: var(--shell-bg); }
body { font-family: var(--shell-font-sans); color: var(--shell-text); }

.presentation {
  width: 100vw; height: 100vh;
  display: grid; place-items: center;
}
.slides {
  width: var(--slide-width);
  height: var(--slide-height);
  display: grid;
  transform: scale(var(--slide-scale, 1));
  transform-origin: center center;
  position: relative;
}
.slide {
  grid-area: 1 / 1;
  width: var(--slide-width);
  height: var(--slide-height);
  background: var(--shell-bg);
  color: var(--shell-text);
  opacity: 0;
  transition: opacity 250ms ease-in-out;
  pointer-events: none;
}
.slide.active { opacity: 1; pointer-events: auto; }

/* ---- 타이틀 슬라이드 ---- */
.title-slide {
  display: flex; flex-direction: column; justify-content: center; align-items: center;
  padding: 48px;
  background: linear-gradient(180deg, var(--shell-bg) 0%, var(--shell-surface) 100%);
}
.title-slide h1 {
  font-family: "Fraunces", Georgia, serif;
  font-size: 48px;
  color: var(--shell-text-bright);
  margin: 0 0 12px;
}
.title-slide .subtitle { color: var(--shell-accent); font-size: 18px; margin-bottom: 32px; }
.title-slide .meta-info { color: var(--shell-text-dim); font-size: 12px; margin-top: 24px; }
.tag {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 11px;
  margin-right: 6px;
}
.tag-blue { background: #0c2d6b; color: #bfdbfe; }
.tag-green { background: #042F2E; color: #A7F3D0; }
.tag-amber { background: #451A03; color: #FEF3C7; }

/* ---- 정보 슬라이드 ---- */
.info-slide { padding: 32px; }
.info-slide h2 { margin: 0 0 16px; font-size: 22px; color: var(--shell-text-bright); }
.info-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}
.info-table th, .info-table td {
  border: 1px solid var(--shell-border);
  padding: 6px 10px;
  text-align: left;
}
.info-table th { background: var(--shell-surface); color: var(--shell-text-bright); }
.role-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; }

/* ---- 스토리보드 슬라이드 (3행 그리드) ---- */
.sb-slide {
  display: grid;
  grid-template-rows: 44px 32px 1fr;
}
.slide-header {
  background: var(--role-bg);
  color: var(--role-text);
  padding: 0 16px;
  display: flex; align-items: center; justify-content: space-between;
  border-bottom: 2px solid var(--role-color);
}
.header-title { font-weight: 600; font-size: 13px; }
.header-screen-id { font-family: var(--shell-font-mono); font-size: 12px; opacity: 0.8; }

.slide-badges {
  background: var(--shell-surface);
  border-bottom: 1px solid var(--shell-border);
  padding: 4px 12px;
  display: flex; align-items: center; gap: 6px;
  flex-wrap: wrap;
}
.badge {
  display: inline-flex; align-items: center; gap: 4px;
  background: var(--shell-bg);
  border: 1px solid var(--shell-border);
  border-radius: 4px;
  padding: 2px 8px;
  font-size: 10px;
}
.method-label { font-family: var(--shell-font-mono); font-weight: 700; font-size: 9px; }
.method-get    { color: #61affe; }
.method-post   { color: #49cc90; }
.method-put    { color: #fca130; }
.method-delete { color: #f93e3e; }
.method-patch  { color: #50e3c2; }
.badge-template { color: var(--shell-link); font-family: var(--shell-font-mono); }
.badge-access { color: var(--role-text); }

.slide-main {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 1px;
  background: var(--shell-border);
  overflow: hidden;
}
.slide-mockup {
  background: var(--shell-bg);
  padding: 12px;
  overflow: auto;
}
.slide-panel {
  background: var(--shell-surface);
  padding: 8px;
  overflow: auto;
}

/* ---- 4섹션 패널 ---- */
.panel-section {
  border-bottom: 1px solid var(--shell-border);
}
.panel-section:last-child { border-bottom: none; }
.panel-section-header {
  cursor: pointer;
  padding: 6px 8px;
  font-size: 11px;
  font-weight: 600;
  color: var(--shell-text-bright);
  list-style: none;
}
.panel-section-header::-webkit-details-marker { display: none; }
.panel-section-header::before {
  content: "▶";
  display: inline-block;
  margin-right: 4px;
  transition: transform 200ms;
  font-size: 8px;
}
.panel-section[open] .panel-section-header::before { transform: rotate(90deg); }
.panel-section-body { padding: 4px 8px 10px; }
.action-table, .error-table, .valid-table {
  width: 100%; border-collapse: collapse; font-size: 9px;
}
.action-table th, .action-table td,
.error-table th, .error-table td,
.valid-table th, .valid-table td {
  border: 1px solid var(--shell-border);
  padding: 3px 5px;
  text-align: left;
}
.action-table th, .error-table th, .valid-table th {
  background: var(--shell-bg);
  color: var(--shell-text-bright);
}
.status-badge {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 3px;
  font-family: var(--shell-font-mono);
  font-size: 9px;
}
.status-2xx { background: #042F2E; color: #A7F3D0; }
.status-4xx { background: #451A03; color: #FDE68A; }
.status-5xx { background: #4C0519; color: #FECACA; }
.rule-tag {
  display: inline-block;
  background: var(--shell-bg);
  border: 1px solid var(--shell-border);
  border-radius: 3px;
  padding: 0 4px;
  font-family: var(--shell-font-mono);
  font-size: 9px;
}
.vm-tree { list-style: none; padding-left: 12px; margin: 0; font-size: 9px; font-family: var(--shell-font-mono); }
.vm-tree ul { list-style: none; padding-left: 16px; }
.vm-key { color: var(--shell-text-bright); }
.vm-type { color: var(--shell-accent); margin-left: 6px; }
.perm-row { display: flex; gap: 6px; align-items: center; font-size: 10px; padding: 2px 0; }
.perm-badge {
  background: var(--role-bg);
  color: var(--role-text);
  border: 1px solid var(--role-color);
  border-radius: 3px;
  padding: 1px 6px;
  font-family: var(--shell-font-mono);
  font-size: 9px;
}

/* ---- 목업 컴포넌트 (Warm Intellectual) ---- */
.mock-browser {
  background: var(--mock-surface);
  border: 1px solid var(--mock-border-strong);
  border-radius: var(--mock-radius-md);
  overflow: hidden;
  font-family: var(--mock-font-body);
  font-size: 9px;
  color: var(--mock-text);
}
.mock-browser-bar {
  background: var(--mock-surface-muted);
  border-bottom: 1px solid var(--mock-border);
  padding: 4px 8px;
  display: flex; align-items: center; gap: 6px;
}
.mock-browser-dots { display: flex; gap: 3px; }
.mock-browser-dots span {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--mock-border-strong);
}
.mock-browser-url {
  background: var(--mock-bg);
  border: 1px solid var(--mock-border);
  border-radius: 4px;
  padding: 2px 6px;
  font-family: var(--mock-font-mono);
  font-size: 8px;
  color: var(--mock-text-muted);
  flex: 1;
}
.mock-browser-body {
  background: var(--mock-bg);
  padding: 10px;
  min-height: 380px;
}

.mock-navbar {
  display: flex; align-items: center; gap: 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--mock-border);
  margin-bottom: 8px;
}
.mock-navbar-brand {
  font-family: var(--mock-font-display);
  font-weight: 600;
  color: var(--mock-primary);
  font-size: 11px;
}
.mock-navbar a {
  color: var(--mock-text-muted);
  text-decoration: none;
  font-size: 9px;
}

.mock-table {
  width: 100%; border-collapse: collapse; font-size: 8px;
}
.mock-table th, .mock-table td {
  border: 1px solid var(--mock-border);
  padding: 3px 5px;
  text-align: left;
  color: var(--mock-text);
}
.mock-table th { background: var(--mock-surface-muted); color: var(--mock-text); font-weight: 600; }

.mock-pagination {
  display: flex; gap: 3px; margin-top: 6px;
  font-family: var(--mock-font-mono);
  font-size: 8px;
}
.mock-pagination span {
  width: 16px; height: 16px;
  display: grid; place-items: center;
  border: 1px solid var(--mock-border);
  border-radius: 3px;
  color: var(--mock-text-muted);
}
.mock-pagination .active {
  background: var(--mock-primary); color: #fff; border-color: var(--mock-primary);
}

.mock-form-group { margin-bottom: 6px; }
.mock-form-label {
  display: block; font-size: 8px; color: var(--mock-text-muted); margin-bottom: 2px;
}
.mock-form-input, .mock-form-select, .mock-form-textarea {
  width: 100%;
  background: var(--mock-surface);
  border: 1px solid var(--mock-border-strong);
  border-radius: var(--mock-radius-sm);
  padding: 3px 6px;
  font-size: 9px;
  font-family: var(--mock-font-body);
  color: var(--mock-text);
}
.mock-form-textarea { min-height: 40px; resize: none; }

.mock-btn {
  display: inline-block;
  padding: 3px 10px;
  border: 1px solid var(--mock-border-strong);
  background: var(--mock-surface);
  color: var(--mock-text);
  border-radius: var(--mock-radius-md);
  font-size: 9px;
  font-family: var(--mock-font-body);
  font-weight: 500;
  cursor: pointer;
}
.mock-btn-primary { background: var(--mock-primary); color: #fff; border-color: var(--mock-primary); }
.mock-btn-outline { background: transparent; color: var(--mock-primary); border-color: var(--mock-primary); }
.mock-btn-danger  { background: var(--mock-error); color: #fff; border-color: var(--mock-error); }

.mock-card {
  background: var(--mock-surface);
  border: 1px solid var(--mock-border);
  border-radius: var(--mock-radius-md);
  padding: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}
.mock-card-title { font-family: var(--mock-font-display); font-weight: 600; margin: 0 0 4px; font-size: 11px; }
.mock-card-text { font-size: 9px; color: var(--mock-text-muted); margin: 0; }

.mock-search-bar {
  display: flex; gap: 4px;
  background: var(--mock-surface);
  border: 1px solid var(--mock-border-strong);
  border-radius: var(--mock-radius-md);
  padding: 3px 6px;
}
.mock-search-bar input { flex: 1; border: 0; background: transparent; outline: none; font-size: 9px; }

.mock-status {
  display: inline-block;
  padding: 1px 6px;
  border-radius: 9999px;
  font-size: 8px;
  font-weight: 500;
}
.mock-status-todo  { background: var(--mock-border); color: var(--mock-text-muted); }
.mock-status-doing { background: var(--mock-info); color: #fff; }
.mock-status-done  { background: var(--mock-success); color: #fff; }

.mock-annotation {
  display: inline-grid; place-items: center;
  width: 14px; height: 14px;
  border-radius: 50%;
  background: var(--mock-primary); color: #fff;
  font-size: 8px; font-weight: 700;
  font-family: var(--mock-font-mono);
}

.mock-mobile-frame {
  width: 240px; height: 420px;
  background: var(--mock-text);
  border-radius: 24px;
  padding: 28px 8px 28px;
  margin: auto;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  position: relative;
}
.mock-mobile-frame::before {
  content: "";
  position: absolute;
  top: 8px; left: 50%;
  transform: translateX(-50%);
  width: 60px; height: 6px;
  background: var(--mock-text-faint);
  border-radius: 3px;
}
.mock-mobile-screen {
  background: var(--mock-bg);
  border-radius: 12px;
  height: 100%;
  overflow: hidden;
  padding: 8px;
  font-family: var(--mock-font-body);
  font-size: 8px;
  color: var(--mock-text);
}

/* ---- Synapse 도메인 컴포넌트 ---- */
.mock-xp-bar {
  background: var(--mock-border);
  height: 8px;
  border-radius: 9999px;
  overflow: hidden;
  margin: 4px 0;
}
.mock-xp-bar-fill {
  background: var(--mock-primary);
  height: 100%;
  transition: width 300ms ease-out;
}
.mock-level-badge {
  display: inline-grid; place-items: center;
  width: 32px; height: 32px;
  border-radius: 50%;
  background: var(--mock-surface-muted);
  border: 1px solid var(--mock-border-strong);
  font-family: var(--mock-font-display);
  font-weight: 600;
  color: var(--mock-primary);
  font-size: 14px;
}
.mock-streak {
  display: inline-flex; align-items: center; gap: 3px;
  font-family: var(--mock-font-display);
  font-size: 12px;
  color: var(--mock-text);
  font-weight: 500;
}
.mock-badge-icon {
  width: 28px; height: 28px;
  border-radius: 50%;
  background: var(--mock-text);
  display: inline-grid; place-items: center;
  color: var(--mock-bg);
  font-size: 10px;
}
.mock-badge-icon.locked { background: var(--mock-border-strong); opacity: 0.4; }
.mock-wikilink {
  display: inline-block;
  background: var(--mock-primary-light);
  color: var(--mock-primary-hover);
  padding: 0 4px;
  border-radius: 3px;
  font-size: 9px;
  font-weight: 500;
}
.mock-notification-item {
  display: flex; gap: 6px; align-items: flex-start;
  padding: 4px 6px;
  border-radius: var(--mock-radius-sm);
}
.mock-notification-item.unread { background: var(--mock-primary-light); }
.mock-notification-item .dot {
  width: 6px; height: 6px;
  background: var(--mock-primary);
  border-radius: 50%;
  margin-top: 4px;
  flex-shrink: 0;
}

.mock-flashcard {
  background: var(--mock-surface);
  border: 1px solid var(--mock-border);
  border-radius: var(--mock-radius-lg);
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  padding: 24px;
  text-align: center;
  font-family: var(--mock-font-display);
  font-size: 14px;
  color: var(--mock-text);
  min-height: 120px;
  display: grid; place-items: center;
}

/* ---- 인터랙티브 (sim-*) ---- */
.sim-clickable { cursor: pointer; }
.sim-clickable:hover { outline: 2px dashed var(--mock-primary); outline-offset: 2px; }
.sim-invalid { border-color: var(--mock-error) !important; box-shadow: 0 0 0 2px rgba(220,38,38,0.2); }
.sim-mode-badge {
  position: absolute;
  bottom: 8px; left: 8px;
  background: var(--mock-primary);
  color: #fff;
  padding: 2px 8px;
  border-radius: 9999px;
  font-size: 9px;
  font-family: var(--shell-font-mono);
  z-index: 10;
}

.sim-toast {
  position: fixed;
  top: 16px; left: 50%;
  transform: translateX(-50%) translateY(-200%);
  background: var(--shell-surface);
  color: var(--shell-text-bright);
  border: 1px solid var(--shell-border-strong);
  border-radius: 8px;
  padding: 10px 16px;
  font-size: 12px;
  z-index: 2000;
  transition: transform 250ms ease-out;
  box-shadow: 0 8px 24px rgba(0,0,0,0.4);
}
.sim-toast.active { transform: translateX(-50%) translateY(0); }
.sim-toast.success { border-color: var(--mock-success); }
.sim-toast.error   { border-color: var(--mock-error); }
.sim-toast.info    { border-color: var(--mock-info); }

.sim-modal-backdrop {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.6);
  display: none;
  align-items: center; justify-content: center;
  z-index: 1500;
}
.sim-modal-backdrop.active { display: flex; }
.sim-modal {
  background: var(--mock-surface);
  border-radius: var(--mock-radius-lg);
  padding: 24px;
  max-width: 360px;
  width: 90%;
  font-family: var(--mock-font-body);
  color: var(--mock-text);
}

/* ---- TOC 사이드바 ---- */
.toc-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.5);
  display: none; z-index: 800;
}
.toc-overlay.active { display: block; }
.toc-sidebar {
  position: fixed;
  top: 0; left: 0;
  width: 320px; height: 100%;
  background: var(--shell-surface);
  border-right: 1px solid var(--shell-border-strong);
  transform: translateX(-100%);
  transition: transform 200ms ease-out;
  z-index: 900;
  padding: 16px;
  overflow-y: auto;
}
.toc-sidebar.active { transform: translateX(0); }
.toc-title { font-weight: 600; color: var(--shell-text-bright); margin-bottom: 12px; font-size: 13px; }
.toc-sidebar ul { list-style: none; padding: 0; margin: 0; }
.toc-sidebar li {
  padding: 4px 8px;
  cursor: pointer;
  border-radius: 4px;
  font-size: 12px;
  color: var(--shell-text-dim);
}
.toc-sidebar li:hover { background: var(--shell-bg); color: var(--shell-text-bright); }
.toc-sidebar li.active { background: var(--shell-bg); color: var(--shell-accent); }
```

### Step 2.4: Create `assets/storyboard-engine.js`

- [ ] **Create `assets/storyboard-engine.js`** with the IIFE engine:

```javascript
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
    const scale = Math.min(sx, sy, 1);
    document.documentElement.style.setProperty('--slide-scale', String(scale));
  }

  // 2. 역할 필터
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
    const list = $('#toc-list');
    if (!list) return;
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
  window.SBEngine = { showSlide, applyRoleFilter, next, prev, handleAction };
})();
```

### Step 2.5: Create `assets/shell.js`

- [ ] **Create `assets/shell.js`** with the shell controller:

```javascript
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
        // role from iframe ignored — shell is source of truth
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
```

### Step 2.6: Create `index.html`

- [ ] **Create `index.html`**:

```html
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Synapse Storyboard</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/tokens.css">
<link rel="stylesheet" href="assets/shell.css">
</head>
<body>
<div class="shell">
  <header class="shell-header">
    <div class="shell-logo">Synapse</div>
    <div class="shell-title">Storyboard v1.0</div>
    <select id="board-select" class="shell-board-select" aria-label="스토리보드 선택"></select>
    <button id="shell-help-btn" class="shell-help-btn" aria-label="도움말">?</button>
  </header>
  <div class="shell-subbar">
    <div class="shell-role-filter"></div>
    <div class="shell-counter">화면 <span id="counterCurrent">1</span> / <span id="counterTotal">-</span></div>
    <button id="nav-prev" class="shell-nav-btn" aria-label="이전">◀</button>
    <button id="nav-next" class="shell-nav-btn" aria-label="다음">▶</button>
  </div>
  <main class="shell-stage">
    <iframe id="stage-iframe" title="스토리보드 캔버스" src="boards/all-web.html"></iframe>
  </main>
</div>

<div id="helpOverlay" class="help-overlay">
  <div class="help-card">
    <h2>키보드 단축키</h2>
    <p><kbd>←</kbd> <kbd>→</kbd> 이전/다음 슬라이드</p>
    <p><kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> 다음/이전 화면 세트</p>
    <p><kbd>T</kbd> 목차 사이드바</p>
    <p><kbd>F</kbd> 풀스크린</p>
    <p><kbd>?</kbd> 이 도움말</p>
    <p><kbd>Esc</kbd> 모달/도움말 닫기</p>
  </div>
</div>

<script src="assets/shell.js"></script>
</body>
</html>
```

### Step 2.7: Create sample board `boards/all-web.html`

- [ ] **Create `boards/all-web.html`** with title slide + 1 sample mock screen for verification:

```html
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Synapse 전체 (Web) — Storyboard</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/tokens.css">
<link rel="stylesheet" href="../assets/storyboard-base.css">
</head>
<body>
<div class="presentation">
  <div class="slides">

    <section class="slide title-slide active" data-role="ALL" data-id="00" data-set="intro">
      <h1>Synapse Storyboard</h1>
      <p class="subtitle">전체 (Web) — v1.0</p>
      <div>
        <span class="tag tag-amber">Spring Boot 4</span>
        <span class="tag tag-blue">Flutter Web</span>
        <span class="tag tag-green">FastAPI</span>
      </div>
      <div class="meta-info">2026-05-10 · 통합 학습-지식 그래프 SaaS</div>
    </section>

    <section class="slide sb-slide" data-role="ROLE_USER" data-id="DASH-01" data-set="dash">
      <header class="slide-header">
        <span class="header-title">Synapse | ROLE_USER</span>
        <span class="header-screen-id">SCR-W-DASH-001 · 메인 대시보드</span>
      </header>
      <div class="slide-badges">
        <span class="badge badge-method"><span class="method-label method-get">GET</span> /reviews/queue</span>
        <span class="badge badge-template">dash/index</span>
        <span class="badge badge-access">🔐 ROLE_USER</span>
      </div>
      <div class="slide-main">
        <div class="slide-mockup">
          <div class="mock-browser">
            <div class="mock-browser-bar">
              <div class="mock-browser-dots"><span></span><span></span><span></span></div>
              <div class="mock-browser-url">/dashboard</div>
            </div>
            <div class="mock-browser-body">
              <div class="mock-navbar">
                <div class="mock-navbar-brand">Synapse</div>
                <a href="#">대시보드</a><a href="#">노트</a><a href="#">카드</a><a href="#">그래프</a>
              </div>
              <div class="mock-card" style="margin-bottom:6px;">
                <h3 class="mock-card-title">📚 오늘의 복습</h3>
                <p class="mock-card-text">복습 카드 25장 (대기 15 · 학습 5 · 새 5)</p>
                <button class="mock-btn mock-btn-primary" style="margin-top:4px;">▶ 복습 시작하기</button>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                <div class="mock-card">
                  <h3 class="mock-card-title">학습 통계</h3>
                  <p class="mock-card-text">이번 주 150장 · 정확도 85%</p>
                </div>
                <div class="mock-card">
                  <h3 class="mock-card-title"><span class="mock-streak">🔥 7일</span></h3>
                  <p class="mock-card-text">연속 학습 중</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <aside class="slide-panel">
          <details class="panel-section" name="panel-dash01" open>
            <summary class="panel-section-header">🎯 액션 정의</summary>
            <div class="panel-section-body">
              <table class="action-table">
                <thead><tr><th>액션</th><th>API</th><th>결과</th></tr></thead>
                <tbody>
                  <tr><td>복습 시작</td><td><span class="method-label method-get">GET</span> <code>/reviews/queue</code></td><td>복습 화면 이동</td></tr>
                  <tr><td>새 노트</td><td><span class="method-label method-post">POST</span> <code>/notes</code></td><td>에디터 진입</td></tr>
                </tbody>
              </table>
            </div>
          </details>
          <details class="panel-section" name="panel-dash01">
            <summary class="panel-section-header">🚨 오류 처리</summary>
            <div class="panel-section-body">
              <table class="error-table">
                <thead><tr><th>코드</th><th>상황</th><th>처리</th></tr></thead>
                <tbody>
                  <tr><td><span class="status-badge status-4xx">401</span></td><td>토큰 만료</td><td>로그인 화면</td></tr>
                  <tr><td><span class="status-badge status-5xx">503</span></td><td>API 다운</td><td>재시도 안내</td></tr>
                </tbody>
              </table>
            </div>
          </details>
          <details class="panel-section" name="panel-dash01">
            <summary class="panel-section-header">📦 View Model</summary>
            <div class="panel-section-body">
              <ul class="vm-tree">
                <li class="vm-node"><span class="vm-key">dueCount</span><span class="vm-type">: int</span></li>
                <li class="vm-node"><span class="vm-key">accuracy</span><span class="vm-type">: float</span></li>
                <li class="vm-node"><span class="vm-key">streakDays</span><span class="vm-type">: int</span></li>
              </ul>
            </div>
          </details>
          <details class="panel-section" name="panel-dash01">
            <summary class="panel-section-header">🔐 유효성 / 권한</summary>
            <div class="panel-section-body">
              <div class="perm-row"><span class="perm-badge">JWT</span> 인증 필수</div>
              <div class="perm-row"><span class="perm-badge">ROLE_USER</span> 이상</div>
            </div>
          </details>
        </aside>
      </div>
    </section>

  </div>

  <div id="toc-overlay" class="toc-overlay"></div>
  <nav id="toc-sidebar" class="toc-sidebar">
    <div class="toc-title">목차</div>
    <ul id="toc-list"></ul>
  </nav>
</div>

<script src="../assets/storyboard-engine.js"></script>
</body>
</html>
```

### Step 2.8: Run local server and verify M1

- [ ] **Start local HTTP server**

```bash
cd D:\workspace\final-project-syn\storyboard
python -m http.server 5500
```

- [ ] **Open `http://localhost:5500/` in browser and verify:**
  - Page loads without console errors (F12 console)
  - Header shows "Synapse Storyboard v1.0" with dropdown showing 9 options
  - Iframe loads `boards/all-web.html`
  - Title slide visible (Synapse Storyboard 전체 (Web))
  - Press `→` once → DASH-001 slide displays with mock browser, mockup, and 4-section panel
  - Press `←` returns to title
  - Counter shows "화면 1 / 2" then "2 / 2"
  - Press `?` → help overlay; press `Esc` → closes
  - Resize browser window → slide scales smoothly

### Step 2.9: Commit M1

- [ ] **Commit**

```bash
git add index.html assets/ boards/all-web.html
git commit -m "feat(M1): foundation skeleton — shell + tokens + engine + sample board"
```

---

## Task 3: 9 Boards Skeleton (M2)

**Files:**
- Create: `boards/all-mobile.html`
- Create: `boards/lead.html`
- Create: `boards/platform.html`
- Create: `boards/engagement.html`
- Create: `boards/knowledge-1.html`
- Create: `boards/knowledge-2.html`
- Create: `boards/learning-card.html`
- Create: `boards/learning-ai.html`

각 보드 파일은 `boards/all-web.html`과 동일한 head/structure를 가지며, 내용물은 다음 두 슬라이드만 우선 작성:
1. 타이틀 슬라이드 (보드명 + 담당자 + 주제)
2. 인벤토리 정보 슬라이드 (보드에 포함될 화면 목록 표 — spec §3.3 매핑 사용)

### Step 3.1: Create board template helper

각 보드는 다음 공통 구조를 사용한다 (HTML head + 닫는 script + TOC overlay 동일).

**HEAD 템플릿** (모든 보드 동일):

```html
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{보드명} — Synapse Storyboard</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/tokens.css">
<link rel="stylesheet" href="../assets/storyboard-base.css">
</head>
<body>
<div class="presentation">
  <div class="slides">
  <!-- 슬라이드 본문 -->
  </div>
  <div id="toc-overlay" class="toc-overlay"></div>
  <nav id="toc-sidebar" class="toc-sidebar">
    <div class="toc-title">목차</div>
    <ul id="toc-list"></ul>
  </nav>
</div>
<script src="../assets/storyboard-engine.js"></script>
</body>
</html>
```

### Step 3.2: Create `boards/all-mobile.html`

- [ ] Use the HEAD template above (`{보드명}` = `전체 (Mobile)`).

- [ ] **Slide 1 — Title:**

```html
<section class="slide title-slide active" data-role="ALL" data-id="00" data-set="intro">
  <h1>Synapse Storyboard</h1>
  <p class="subtitle">전체 (Mobile) — v1.0</p>
  <div>
    <span class="tag tag-amber">Flutter iOS/Android</span>
    <span class="tag tag-blue">Mobile-first</span>
  </div>
  <div class="meta-info">화면 정의서의 Mobile 지원 화면 ~33개</div>
</section>
```

- [ ] **Slide 2 — Inventory:**

```html
<section class="slide info-slide" data-role="ALL" data-id="00-INV" data-set="intro">
  <h2>모바일 화면 인벤토리</h2>
  <table class="info-table">
    <thead><tr><th>영역</th><th>화면 수</th><th>화면 ID 범위</th></tr></thead>
    <tbody>
      <tr><td>AUTH</td><td>5</td><td>SCR-W-AUTH-001~005 (모두 W/M)</td></tr>
      <tr><td>DASH</td><td>2</td><td>SCR-W-DASH-001, 003</td></tr>
      <tr><td>NOTE</td><td>4</td><td>NOTE-001/003/005 + SCR-M-NOTE-002</td></tr>
      <tr><td>CARD</td><td>5</td><td>CARD-001/003/004/005/006</td></tr>
      <tr><td>GRAPH</td><td>1</td><td>GRAPH-002 (노트 이웃)</td></tr>
      <tr><td>SEARCH</td><td>2</td><td>SEARCH-001/002</td></tr>
      <tr><td>BILLING</td><td>1</td><td>BILLING-002</td></tr>
      <tr><td>SETTINGS</td><td>2</td><td>SETTINGS-001/003</td></tr>
      <tr><td>COMM</td><td>7</td><td>COMM-001~007</td></tr>
      <tr><td>GAME</td><td>4</td><td>GAME-001~004</td></tr>
      <tr><td>NOTI</td><td>2</td><td>NOTI-001/002</td></tr>
      <tr><td>ADMIN</td><td>0</td><td>(Admin은 Web 전용)</td></tr>
    </tbody>
  </table>
</section>
```

### Step 3.3: Create `boards/lead.html`

- [ ] Use HEAD template (`{보드명}` = `팀장 — Gateway/인프라`).

- [ ] **Slide 1 — Title:**

```html
<section class="slide title-slide active" data-role="ALL" data-id="00" data-set="intro">
  <h1>팀장 — Gateway / 인프라</h1>
  <p class="subtitle">시스템 아키텍처 + Schema Registry + ArgoCD</p>
  <div>
    <span class="tag tag-amber">Spring Cloud Gateway 5</span>
    <span class="tag tag-blue">Kafka + Avro</span>
    <span class="tag tag-green">EKS + ArgoCD</span>
  </div>
  <div class="meta-info">17_스케줄.md §3 팀장 분담 기준</div>
</section>
```

- [ ] **Slide 2 — Inventory:**

```html
<section class="slide info-slide" data-role="ALL" data-id="00-INV" data-set="intro">
  <h2>팀장 책임 모듈</h2>
  <table class="info-table">
    <thead><tr><th>영역</th><th>책임</th><th>주차</th></tr></thead>
    <tbody>
      <tr><td>인프라</td><td>EKS / RDS / MSK / Schema Registry / Redis / OpenSearch / ArgoCD / Istio</td><td>W1</td></tr>
      <tr><td>Gateway</td><td>4-서비스 라우팅 / JWT / Rate Limit / Tenant 헤더</td><td>W2</td></tr>
      <tr><td>Kafka</td><td>토픽 설계 + Schema Registry 호환성 강제 (BACKWARD/BACKWARD_TRANSITIVE)</td><td>W2</td></tr>
      <tr><td>CI/CD</td><td>GitHub Actions mirror.yml + ci.yml + deploy.yml + ArgoCD ApplicationSet</td><td>W1~W4</td></tr>
      <tr><td>코드 리뷰</td><td>모든 PR @team-lead 승인</td><td>W3~W4</td></tr>
    </tbody>
  </table>
</section>
```

### Step 3.4: Create `boards/platform.html`

- [ ] Use HEAD template (`{보드명}` = `@platform-owner — auth/billing/noti/audit`).

- [ ] **Slide 1 — Title:**

```html
<section class="slide title-slide active" data-role="ALL" data-id="00" data-set="intro">
  <h1>@platform-owner</h1>
  <p class="subtitle">synapse-platform-svc — auth + billing + notification + audit</p>
  <div>
    <span class="tag tag-amber">OAuth 2.0 + MFA</span>
    <span class="tag tag-blue">Stripe + Webhook</span>
    <span class="tag tag-green">FCM + AWS SES</span>
  </div>
  <div class="meta-info">담당 화면 18개 + 시퀀스 3건</div>
</section>
```

- [ ] **Slide 2 — Inventory:**

```html
<section class="slide info-slide" data-role="ALL" data-id="00-INV" data-set="intro">
  <h2>담당 화면 인벤토리 (18개)</h2>
  <table class="info-table">
    <thead><tr><th>영역</th><th>화면 ID</th><th>설명</th></tr></thead>
    <tbody>
      <tr><td>AUTH</td><td>SCR-W-AUTH-001~005</td><td>로그인/회원가입/MFA/비밀번호재설정/OAuth동의</td></tr>
      <tr><td>BILLING</td><td>SCR-W-BILLING-001~003</td><td>플랜 비교/사용량 현황/결제 이력</td></tr>
      <tr><td>NOTI</td><td>SCR-W-NOTI-001/002</td><td>알림 센터/알림 설정</td></tr>
      <tr><td>SETTINGS</td><td>SCR-W-SETTINGS-002/003/004</td><td>보안/알림 설정/데이터 관리</td></tr>
      <tr><td>ADMIN</td><td>SCR-A-ADMIN-001~005</td><td>관리자 대시보드/테넌트/사용자/감사로그/시스템설정</td></tr>
    </tbody>
  </table>
</section>
```

### Step 3.5: Create `boards/engagement.html`

- [ ] Use HEAD template (`{보드명}` = `@engagement-owner — community/game`).

- [ ] **Slide 1 — Title:**

```html
<section class="slide title-slide active" data-role="ALL" data-id="00" data-set="intro">
  <h1>@engagement-owner</h1>
  <p class="subtitle">synapse-engagement-svc — community + gamification</p>
  <div>
    <span class="tag tag-amber">스터디 그룹 + 덱 공유</span>
    <span class="tag tag-blue">XP/레벨/배지/리더보드</span>
    <span class="tag tag-green">신고 + 모더레이션</span>
  </div>
  <div class="meta-info">담당 화면 15개 + 시퀀스 3건</div>
</section>
```

- [ ] **Slide 2 — Inventory:**

```html
<section class="slide info-slide" data-role="ALL" data-id="00-INV" data-set="intro">
  <h2>담당 화면 인벤토리 (15개)</h2>
  <table class="info-table">
    <thead><tr><th>영역</th><th>화면 ID</th><th>설명</th></tr></thead>
    <tbody>
      <tr><td>COMM</td><td>SCR-W-COMM-001~007</td><td>그룹 목록/상세/생성·편집/공유 덱·노트 탐색·상세/신고 모달</td></tr>
      <tr><td>GAME</td><td>SCR-W-GAME-001~004</td><td>프로필/배지 갤러리/리더보드/레벨업 모달</td></tr>
      <tr><td>ADMIN</td><td>SCR-A-ADMIN-006~009</td><td>신고/콘텐츠 모더레이션/그룹 관리/게이미피케이션 설정</td></tr>
    </tbody>
  </table>
</section>
```

### Step 3.6: Create `boards/knowledge-1.html`

- [ ] Use HEAD template (`{보드명}` = `@knowledge-owner-1 — note`).

- [ ] **Slide 1 — Title:**

```html
<section class="slide title-slide active" data-role="ALL" data-id="00" data-set="intro">
  <h1>@knowledge-owner-1</h1>
  <p class="subtitle">synapse-knowledge-svc — note module</p>
  <div>
    <span class="tag tag-amber">Markdown + 위키링크</span>
    <span class="tag tag-blue">백링크 + 태그</span>
    <span class="tag tag-green">버전 이력</span>
  </div>
  <div class="meta-info">담당 화면 8개 + 시퀀스 1건</div>
</section>
```

- [ ] **Slide 2 — Inventory:**

```html
<section class="slide info-slide" data-role="ALL" data-id="00-INV" data-set="intro">
  <h2>담당 화면 인벤토리 (8개)</h2>
  <table class="info-table">
    <thead><tr><th>영역</th><th>화면 ID</th><th>설명</th></tr></thead>
    <tbody>
      <tr><td>NOTE</td><td>SCR-W-NOTE-001~005 + SCR-M-NOTE-002</td><td>목록/에디터/모바일 에디터/상세/버전 이력/태그 관리</td></tr>
      <tr><td>DASH</td><td>SCR-W-DASH-001</td><td>메인 대시보드 (노트 진입점)</td></tr>
      <tr><td>SETTINGS</td><td>SCR-W-SETTINGS-001</td><td>프로필 설정 (이름/아바타/언어)</td></tr>
    </tbody>
  </table>
</section>
```

### Step 3.7: Create `boards/knowledge-2.html`

- [ ] Use HEAD template (`{보드명}` = `@knowledge-owner-2 — graph/chunking`).

- [ ] **Slide 1 — Title:**

```html
<section class="slide title-slide active" data-role="ALL" data-id="00" data-set="intro">
  <h1>@knowledge-owner-2</h1>
  <p class="subtitle">synapse-knowledge-svc — graph + chunking module</p>
  <div>
    <span class="tag tag-amber">D3.js 그래프</span>
    <span class="tag tag-blue">청킹 + Embedding</span>
    <span class="tag tag-green">BM25 + RRF</span>
  </div>
  <div class="meta-info">담당 화면 4개 + 시퀀스 1건</div>
</section>
```

- [ ] **Slide 2 — Inventory:**

```html
<section class="slide info-slide" data-role="ALL" data-id="00-INV" data-set="intro">
  <h2>담당 화면 인벤토리 (4개)</h2>
  <table class="info-table">
    <thead><tr><th>영역</th><th>화면 ID</th><th>설명</th></tr></thead>
    <tbody>
      <tr><td>GRAPH</td><td>SCR-W-GRAPH-001~003</td><td>전체 그래프/노트 이웃/클러스터 뷰</td></tr>
      <tr><td>SEARCH</td><td>SCR-W-SEARCH-001</td><td>통합 검색 (키워드 + 시맨틱 하이브리드)</td></tr>
    </tbody>
  </table>
</section>
```

### Step 3.8: Create `boards/learning-card.html`

- [ ] Use HEAD template (`{보드명}` = `@learning-card-owner — card/srs`).

- [ ] **Slide 1 — Title:**

```html
<section class="slide title-slide active" data-role="ALL" data-id="00" data-set="intro">
  <h1>@learning-card-owner</h1>
  <p class="subtitle">synapse-learning-card — card + srs (Java)</p>
  <div>
    <span class="tag tag-amber">SM-2 알고리즘</span>
    <span class="tag tag-blue">덱/카드 CRUD</span>
    <span class="tag tag-green">card.reviewed Kafka</span>
  </div>
  <div class="meta-info">담당 화면 8개 + 시퀀스 1건</div>
</section>
```

- [ ] **Slide 2 — Inventory:**

```html
<section class="slide info-slide" data-role="ALL" data-id="00-INV" data-set="intro">
  <h2>담당 화면 인벤토리 (8개)</h2>
  <table class="info-table">
    <thead><tr><th>영역</th><th>화면 ID</th><th>설명</th></tr></thead>
    <tbody>
      <tr><td>CARD</td><td>SCR-W-CARD-001/002/003/005/006</td><td>덱 목록/카드 목록/카드 생성·편집/복습 화면/세션 결과</td></tr>
      <tr><td>DASH</td><td>SCR-W-DASH-002/003</td><td>학습 히트맵/통계 상세</td></tr>
      <tr><td>SETTINGS</td><td>SCR-W-SETTINGS-005</td><td>테넌트 관리</td></tr>
    </tbody>
  </table>
</section>
```

### Step 3.9: Create `boards/learning-ai.html`

- [ ] Use HEAD template (`{보드명}` = `@learning-ai-owner — ai`).

- [ ] **Slide 1 — Title:**

```html
<section class="slide title-slide active" data-role="ALL" data-id="00" data-set="intro">
  <h1>@learning-ai-owner</h1>
  <p class="subtitle">synapse-learning-ai — Python / FastAPI</p>
  <div>
    <span class="tag tag-amber">Anthropic Claude</span>
    <span class="tag tag-blue">OpenAI Embeddings</span>
    <span class="tag tag-green">Semantic Cache</span>
  </div>
  <div class="meta-info">담당 화면 2개 + 시퀀스 1건</div>
</section>
```

- [ ] **Slide 2 — Inventory:**

```html
<section class="slide info-slide" data-role="ALL" data-id="00-INV" data-set="intro">
  <h2>담당 화면 인벤토리 (2개)</h2>
  <table class="info-table">
    <thead><tr><th>영역</th><th>화면 ID</th><th>설명</th></tr></thead>
    <tbody>
      <tr><td>CARD</td><td>SCR-W-CARD-004</td><td>AI 카드 자동 생성</td></tr>
      <tr><td>SEARCH</td><td>SCR-W-SEARCH-002</td><td>AI Q&A (RAG)</td></tr>
    </tbody>
  </table>
</section>
```

### Step 3.10: Verify M2

- [ ] **Reload `http://localhost:5500/`**
- [ ] **Iterate through all 9 dropdown options** — each loads its iframe without console error
- [ ] **Each board shows title slide + inventory slide** (use `→` to advance)
- [ ] **URL hash updates** — e.g., selecting "platform" then advancing 1 slide produces `#board=platform&slide=00-INV` (or similar)
- [ ] **Refresh the page with `#board=platform&slide=00-INV`** — opens platform board on inventory slide

### Step 3.11: Commit M2

- [ ] **Commit**

```bash
git add boards/
git commit -m "feat(M2): 9 boards skeleton — title + inventory for each"
```

---

## Task 4: Static Screens — Wave 1 (M3: AUTH/DASH/NOTE)

화면 14개를 `boards/all-web.html`, `boards/all-mobile.html`, `boards/platform.html`, `boards/knowledge-1.html`에 추가한다. 각 화면은 spec §3.4 명명 규칙(`auth-01`, `note-01-F` 등) 사용.

**Files:**
- Modify: `boards/all-web.html` — add 14 screens (AUTH 5 + DASH 3 + NOTE 6)
- Modify: `boards/all-mobile.html` — add 11 screens (AUTH 5 + DASH 2 + NOTE 4)
- Modify: `boards/platform.html` — add 5 AUTH screens
- Modify: `boards/knowledge-1.html` — add 6 NOTE + 1 DASH + 1 SETTINGS-001

### Step 4.1: Author AUTH-001 (로그인) reference markup

- [ ] **Reference markup** for `SCR-W-AUTH-001` (로그인). 다른 보드에 같은 마크업을 복붙해서 재사용 가능. `data-set="auth"`, `data-id="auth-01"`, `data-role="ROLE_GUEST"`. NOTE-002에서 인터랙티브 모드를 위해 `<input>` 태그 사용. (인터랙티브 액션은 Task 7에서 추가):

```html
<section class="slide sb-slide" data-role="ROLE_GUEST" data-id="auth-01" data-set="auth">
  <header class="slide-header">
    <span class="header-title">Synapse | ROLE_GUEST</span>
    <span class="header-screen-id">SCR-W-AUTH-001 · 로그인</span>
  </header>
  <div class="slide-badges">
    <span class="badge badge-method"><span class="method-label method-post">POST</span> /auth/login</span>
    <span class="badge badge-template">auth/login</span>
    <span class="badge badge-access">🌐 Public</span>
  </div>
  <div class="slide-main">
    <div class="slide-mockup">
      <div class="mock-browser">
        <div class="mock-browser-bar"><div class="mock-browser-dots"><span></span><span></span><span></span></div><div class="mock-browser-url">/login</div></div>
        <div class="mock-browser-body" style="display:flex;justify-content:center;align-items:center;min-height:340px;">
          <div class="mock-card" style="width:240px;">
            <h3 class="mock-card-title" style="text-align:center;">Synapse 로그인</h3>
            <div class="mock-form-group"><label class="mock-form-label">이메일</label><input class="mock-form-input" type="email" placeholder="you@example.com"></div>
            <div class="mock-form-group"><label class="mock-form-label">비밀번호</label><input class="mock-form-input" type="password" placeholder="••••••••"></div>
            <button class="mock-btn mock-btn-primary" style="width:100%;margin-top:6px;">로그인</button>
            <div style="text-align:center;color:var(--mock-text-faint);font-size:8px;margin:6px 0;">또는</div>
            <button class="mock-btn mock-btn-outline" style="width:100%;margin-bottom:4px;">GitHub로 계속</button>
            <button class="mock-btn mock-btn-outline" style="width:100%;">Google로 계속</button>
          </div>
        </div>
      </div>
    </div>
    <aside class="slide-panel">
      <details class="panel-section" name="panel-auth01" open>
        <summary class="panel-section-header">🎯 액션 정의</summary>
        <div class="panel-section-body">
          <table class="action-table">
            <thead><tr><th>액션</th><th>API</th><th>결과</th></tr></thead>
            <tbody>
              <tr><td>이메일 로그인</td><td><span class="method-label method-post">POST</span> <code>/auth/login</code></td><td>JWT 발급 → 대시보드</td></tr>
              <tr><td>OAuth (GitHub)</td><td><span class="method-label method-post">POST</span> <code>/auth/oauth/github</code></td><td>리다이렉트 URL 반환</td></tr>
              <tr><td>OAuth (Google)</td><td><span class="method-label method-post">POST</span> <code>/auth/oauth/google</code></td><td>리다이렉트 URL 반환</td></tr>
            </tbody>
          </table>
        </div>
      </details>
      <details class="panel-section" name="panel-auth01">
        <summary class="panel-section-header">🚨 오류 처리</summary>
        <div class="panel-section-body">
          <table class="error-table">
            <thead><tr><th>코드</th><th>상황</th><th>처리</th></tr></thead>
            <tbody>
              <tr><td><span class="status-badge status-4xx">400</span></td><td>이메일 형식 오류</td><td>인라인 에러 표시</td></tr>
              <tr><td><span class="status-badge status-4xx">401</span></td><td>비밀번호 불일치</td><td>"로그인 정보가 일치하지 않습니다"</td></tr>
              <tr><td><span class="status-badge status-4xx">429</span></td><td>5회/분 초과</td><td>Rate Limit 안내</td></tr>
            </tbody>
          </table>
        </div>
      </details>
      <details class="panel-section" name="panel-auth01">
        <summary class="panel-section-header">📦 View Model</summary>
        <div class="panel-section-body">
          <ul class="vm-tree">
            <li class="vm-node"><span class="vm-key">email</span><span class="vm-type">: string</span></li>
            <li class="vm-node"><span class="vm-key">password</span><span class="vm-type">: string</span></li>
            <li class="vm-node"><span class="vm-key">remember</span><span class="vm-type">: boolean</span></li>
          </ul>
        </div>
      </details>
      <details class="panel-section" name="panel-auth01">
        <summary class="panel-section-header">🔐 유효성 / 권한</summary>
        <div class="panel-section-body">
          <table class="valid-table">
            <thead><tr><th>필드</th><th>규칙</th><th>오류 메시지</th></tr></thead>
            <tbody>
              <tr><td>email</td><td><span class="rule-tag">required</span><span class="rule-tag">email</span></td><td>유효한 이메일을 입력하세요</td></tr>
              <tr><td>password</td><td><span class="rule-tag">required</span><span class="rule-tag">min:8</span></td><td>비밀번호는 8자 이상</td></tr>
            </tbody>
          </table>
          <div class="perm-row"><span class="perm-badge">PUBLIC</span> 비로그인 접근 가능</div>
        </div>
      </details>
    </aside>
  </div>
</section>
```

### Step 4.2: Author AUTH-002~005, DASH-001~003, NOTE-001~005 + M-NOTE-002

- [ ] **Author 13 additional screens** following the AUTH-001 pattern. Use the ASCII mockups in `documents.wiki/06_화면_기능_정의서.md` as the source of truth, converting them to `.mock-*` components:

| 화면 ID | data-id | data-set | data-role | 정의서 참조 섹션 / 핵심 마크업 메모 |
|---|---|---|---|---|
| SCR-W-AUTH-002 회원가입 | `auth-02-F` | `auth` | `ROLE_GUEST` | 이메일/비밀번호/이름 + GitHub/Google 버튼 |
| SCR-W-AUTH-003 MFA 검증 | `auth-03` | `auth` | `ROLE_GUEST` | 6자리 TOTP 입력 + 복구 코드 링크 |
| SCR-W-AUTH-004 비밀번호 재설정 | `auth-04-F` | `auth` | `ROLE_GUEST` | 이메일 입력 → 발송 안내 |
| SCR-W-AUTH-005 OAuth 동의 | `auth-05` | `auth` | `ROLE_GUEST` | "Synapse가 다음 권한을 요청합니다" + Allow/Deny |
| SCR-W-DASH-001 메인 대시보드 | `dash-01` | `dash` | `ROLE_USER` | 정의서 §6.3 ASCII 그대로. (참고: Task 2.7에서 이미 마크업 작성됨 — 그대로 사용) |
| SCR-W-DASH-002 학습 히트맵 | `dash-02` | `dash` | `ROLE_USER` | GitHub 잔디 스타일 1년 히트맵 (52주 × 7일 div 그리드) |
| SCR-W-DASH-003 통계 상세 | `dash-03` | `dash` | `ROLE_USER` | 막대/라인 차트 (CSS만으로 SVG 없이 div 높이 표현) |
| SCR-W-NOTE-001 노트 목록 | `note-01` | `note` | `ROLE_USER` | mock-search-bar + mock-table (5행) + mock-pagination |
| SCR-W-NOTE-002 노트 에디터 | `note-01-F` | `note` | `ROLE_USER` | 정의서 §6.3 ASCII 그대로. 좌측 60% 에디터 textarea + 우측 40% 백링크 패널. .mock-wikilink 사용 |
| SCR-M-NOTE-002 모바일 에디터 | `note-01-FM` | `note` | `ROLE_USER` | mock-mobile-frame 안에 simplified 에디터 |
| SCR-W-NOTE-003 노트 상세 | `note-01-D` | `note` | `ROLE_USER` | 마크다운 렌더링 미리보기 + 백링크 섹션 |
| SCR-W-NOTE-004 버전 이력 | `note-01-V` | `note` | `ROLE_USER` | 좌 버전 목록 + 우 diff 뷰 (라인별 +/- 색상) |
| SCR-W-NOTE-005 태그 관리 | `note-tag` | `note` | `ROLE_USER` | 태그 CRUD 테이블 + 태그별 노트 수 |

각 화면의 4섹션 패널(액션/오류/VM/유효성)은 정의서 "기능 상세" 표의 API와 요구사항 정의서 §2.1~2.2의 인수 조건을 매핑한다. 각 panel-section의 `name="panel-{data-id}"`로 고유하게 설정.

> **반복 작업 가속화 팁**: AUTH-001 마크업을 복사 → `data-id`/`data-set`/`data-role` 변경 → 4섹션 패널의 `name` 속성 변경 → 마크업 본문만 정의서에 맞춰 교체.

### Step 4.3: Insert screens into `boards/all-web.html`

- [ ] **Append all 14 screens** to `boards/all-web.html` between the existing slides and the `</div>` closing `.slides`.

순서: 타이틀(00) → 인벤토리(00-INV — 추가 필요) → AUTH-001~005 → DASH-001~003 → NOTE-001~005 + M-NOTE-002.

- [ ] **Add inventory slide** to `all-web.html` (after title):

```html
<section class="slide info-slide" data-role="ALL" data-id="00-INV" data-set="intro">
  <h2>전체 (Web) 화면 인벤토리</h2>
  <table class="info-table">
    <thead><tr><th>영역</th><th>화면 수</th><th>화면 ID 범위</th></tr></thead>
    <tbody>
      <tr><td>AUTH</td><td>5</td><td>SCR-W-AUTH-001~005</td></tr>
      <tr><td>DASH</td><td>3</td><td>SCR-W-DASH-001~003</td></tr>
      <tr><td>NOTE</td><td>6</td><td>SCR-W-NOTE-001~005 + SCR-M-NOTE-002</td></tr>
      <tr><td>CARD</td><td>6</td><td>SCR-W-CARD-001~006</td></tr>
      <tr><td>GRAPH</td><td>3</td><td>SCR-W-GRAPH-001~003</td></tr>
      <tr><td>SEARCH</td><td>2</td><td>SCR-W-SEARCH-001/002</td></tr>
      <tr><td>BILLING</td><td>3</td><td>SCR-W-BILLING-001~003</td></tr>
      <tr><td>SETTINGS</td><td>5</td><td>SCR-W-SETTINGS-001~005</td></tr>
      <tr><td>COMM</td><td>7</td><td>SCR-W-COMM-001~007</td></tr>
      <tr><td>GAME</td><td>4</td><td>SCR-W-GAME-001~004</td></tr>
      <tr><td>NOTI</td><td>2</td><td>SCR-W-NOTI-001/002</td></tr>
      <tr><td>ADMIN</td><td>9</td><td>SCR-A-ADMIN-001~009</td></tr>
    </tbody>
  </table>
</section>
```

> Task 2.7에서 이미 작성한 DASH-001 슬라이드는 그대로 두고, AUTH 5개 → DASH-001(기존) → DASH-002, 003 → NOTE 6개 순서로 배치. 기존 DASH-001 슬라이드의 `data-id`를 `dash-01`로, `data-set`을 `dash`로 통일.

### Step 4.4: Insert screens into `boards/all-mobile.html`

- [ ] Add the 11 mobile-supported screens (per spec §3.3) wrapped in `.mock-mobile-frame` where applicable. AUTH-001~005 (5) + DASH-001/003 (2) + NOTE-001/003/005 + M-NOTE-002 (4) = 11.

### Step 4.5: Insert AUTH screens into `boards/platform.html`

- [ ] Copy AUTH-001~005 markup blocks to `platform.html` after the inventory slide.

### Step 4.6: Insert NOTE + DASH-001 + SETTINGS-001 into `boards/knowledge-1.html`

- [ ] Copy NOTE-001~005 + M-NOTE-002 + DASH-001 markup blocks to `knowledge-1.html`.
- [ ] Author SETTINGS-001 (프로필 설정) — 이름/아바타/언어/타임존 폼.

### Step 4.7: Verify M3

- [ ] **Reload `http://localhost:5500/`**
- [ ] Switch to "전체 (Web)" → arrow through 16 slides (title + inventory + 14 screens). All render without overflow.
- [ ] Switch to "platform" → AUTH-001~005 visible.
- [ ] Switch to "knowledge-1" → NOTE-001~005 + M-NOTE-002 + DASH-001 + SETTINGS-001 visible.
- [ ] Press `T` → TOC shows all slide titles.
- [ ] Click any TOC item → navigates correctly.
- [ ] Role filter `ROLE_GUEST` → only AUTH screens shown.

### Step 4.8: Commit M3

- [ ] **Commit**

```bash
git add boards/
git commit -m "feat(M3): static screens wave 1 — AUTH/DASH/NOTE (14 screens)"
```

---

## Task 5: Static Screens — Wave 2 (M4: CARD/GRAPH/SEARCH/BILLING)

14 screens added to multiple boards.

**Files:**
- Modify: `boards/all-web.html` — add 14 screens
- Modify: `boards/all-mobile.html` — add 9 screens (CARD-001/003/004/005/006 + GRAPH-002 + SEARCH-001/002 + BILLING-002)
- Modify: `boards/learning-card.html` — add CARD-001/002/003/005/006 + DASH-002/003 + SETTINGS-005
- Modify: `boards/knowledge-2.html` — add GRAPH-001~003 + SEARCH-001
- Modify: `boards/learning-ai.html` — add CARD-004 + SEARCH-002
- Modify: `boards/platform.html` — add BILLING-001~003

### Step 5.1: Author 14 screen markups

각 화면은 정의서 ASCII 목업을 `.mock-*` 컴포넌트로 변환한다. 다음 매핑 표 사용:

| 화면 ID | data-id | data-set | data-role | 핵심 마크업 메모 |
|---|---|---|---|---|
| CARD-001 덱 목록 | `card-deck-01` | `card-deck` | `ROLE_USER` | grid 2열, mock-card 안에 진행도(mock-xp-bar) + 덱명 + 카드 수 |
| CARD-002 카드 목록 | `card-list-01` | `card` | `ROLE_USER` | mock-table 5행 (앞면/뒷면/덱/난이도/다음 복습일) |
| CARD-003 카드 생성·편집 | `card-01-F` | `card` | `ROLE_USER` | 좌 앞면 textarea / 우 뒷면 textarea + 덱 select + 타입 (Basic/Cloze) 라디오 |
| CARD-004 AI 카드 생성 | `card-04` | `card-ai` | `ROLE_USER` | 노트 선택 + 수량 슬라이더 1~20 + 생성 버튼 + 미리보기 5장 |
| CARD-005 복습 화면 | `card-05` | `card-review` | `ROLE_USER` | 정의서 §6.3 ASCII 그대로 — mock-flashcard + 진행도 + 4개 난이도 버튼 |
| CARD-006 세션 결과 | `card-06` | `card-review` | `ROLE_USER` | 정확도 % + 시간 + 다음 복습 예정 + 파티클 자리표시자 (정적은 빈 div) |
| GRAPH-001 그래프 뷰 | `graph-01` | `graph` | `ROLE_USER` | 정의서 §6.3 ASCII 그대로 — div+SVG로 노드/엣지 표현 |
| GRAPH-002 노트 이웃 | `graph-02` | `graph` | `ROLE_USER` | 중심 노드 + 1-hop 6개 노드 |
| GRAPH-003 클러스터 뷰 | `graph-03` | `graph` | `ROLE_USER` | 색상별 클러스터 그룹화 |
| SEARCH-001 통합 검색 | `search-01` | `search` | `ROLE_USER` | mock-search-bar + 모드 토글 (키워드/시맨틱/하이브리드) + 결과 5개 |
| SEARCH-002 AI Q&A | `search-02` | `search` | `ROLE_USER` | 챗 인터페이스 (질문 + 스트리밍 응답 + 인용 노트 카드) |
| BILLING-001 플랜 비교 | `billing-01` | `billing` | `ROLE_USER` | 3열 카드 (Free/Pro/Team) — 가격, 기능 리스트, "구독" 버튼 |
| BILLING-002 사용량 현황 | `billing-02` | `billing` | `ROLE_USER` | 카테고리별 mock-xp-bar (노트/카드/AI/저장공간) |
| BILLING-003 결제 이력 | `billing-03` | `billing` | `ROLE_USER` | mock-table (날짜/금액/상태/PDF) |

각 화면은 4섹션 패널(액션/오류/VM/유효성) 포함, 화면 정의서의 "기능 상세" 표를 액션 정의로 사용.

### Step 5.2: Insert into appropriate boards

- [ ] Insert CARD-001~006, GRAPH-001~003, SEARCH-001/002, BILLING-001~003 into `boards/all-web.html` (in that order).
- [ ] Mobile-supported subset (9개) into `boards/all-mobile.html`.
- [ ] CARD-001/002/003/005/006 + DASH-002/003 + SETTINGS-005 into `boards/learning-card.html`.
- [ ] GRAPH-001~003 + SEARCH-001 into `boards/knowledge-2.html`.
- [ ] CARD-004 + SEARCH-002 into `boards/learning-ai.html`.
- [ ] BILLING-001~003 into `boards/platform.html` (after AUTH).
- [ ] DASH-002/003 markup also into `learning-card.html` (statistics views).
- [ ] SETTINGS-005 (테넌트 관리) into `learning-card.html`.

### Step 5.3: Verify M4

- [ ] Reload, iterate through "전체 (Web)" — should now have ~30 slides, no console errors, no overflow.
- [ ] Switch to "learning-card" → 8 screens visible.
- [ ] Switch to "knowledge-2" → 4 screens.
- [ ] Switch to "learning-ai" → 2 screens.
- [ ] Tab key cycles between sets (`auth → dash → card-deck → card → card-ai → card-review → graph → search → billing`).

### Step 5.4: Commit M4

```bash
git add boards/
git commit -m "feat(M4): static screens wave 2 — CARD/GRAPH/SEARCH/BILLING (14 screens)"
```

---

## Task 6: Static Screens — Wave 3 (M5: SETTINGS/COMM/GAME/NOTI/ADMIN)

27 screens added.

**Files:**
- Modify: `boards/all-web.html` — add 27 screens (SETTINGS 5 + COMM 7 + GAME 4 + NOTI 2 + ADMIN 9)
- Modify: `boards/all-mobile.html` — add 13 screens (SETTINGS-001/003 + COMM 7 + GAME 4)
- Modify: `boards/engagement.html` — add COMM 7 + GAME 4 + ADMIN-006~009
- Modify: `boards/platform.html` — add NOTI-001/002 + SETTINGS-002/003/004 + ADMIN-001~005

### Step 6.1: Author 27 screen markups

| 화면 ID | data-id | data-set | data-role | 핵심 마크업 메모 |
|---|---|---|---|---|
| SETTINGS-001 프로필 | `settings-profile` | `settings` | `ROLE_USER` | (M3에서 이미 작성 — knowledge-1) |
| SETTINGS-002 보안 | `settings-security` | `settings` | `ROLE_USER` | MFA 토글 + 연결된 계정(GitHub/Google) + 비밀번호 변경 |
| SETTINGS-003 알림 | `settings-noti` | `settings` | `ROLE_USER` | 카테고리별 push/email/in_app 토글 + 방해금지 시간 |
| SETTINGS-004 데이터 관리 | `settings-data` | `settings` | `ROLE_USER` | 내보내기/가져오기/계정 삭제 (mock-btn-danger) |
| SETTINGS-005 테넌트 관리 | `settings-tenant` | `settings` | `ROLE_USER` | 멤버 목록 + 초대 + 역할 dropdown |
| COMM-001 그룹 목록 | `comm-group-01` | `comm-group` | `ROLE_USER` | 정의서 §6.3 ASCII 그대로 — 내 그룹 + 탐색 탭 |
| COMM-002 그룹 상세 | `comm-group-01-D` | `comm-group` | `ROLE_USER` | 멤버 목록 + 공유 덱 + 활동 피드 |
| COMM-003 그룹 생성 | `comm-group-01-F` | `comm-group` | `ROLE_USER` | 이름/설명/가입방식(open/approval/invite)/최대 인원 |
| COMM-004 공유 덱 탐색 | `comm-deck-01` | `comm-deck` | `ROLE_USER` | mock-search-bar + 필터 + 평점 별 + mock-card 그리드 |
| COMM-005 공유 덱 상세 | `comm-deck-01-D` | `comm-deck` | `ROLE_USER` | 카드 미리보기 + 평가(5점) + 복사 버튼 + 신고 |
| COMM-006 공유 노트 탐색 | `comm-note-01` | `comm-note` | `ROLE_USER` | 노트 카드 그리드 |
| COMM-007 신고 모달 | `comm-report` | `comm-report` | `ROLE_USER` | 모달 안 — 사유 select + 설명 textarea (Task 7에서 sim화) |
| GAME-001 프로필 | `game-profile` | `game` | `ROLE_USER` | 정의서 §6.3 ASCII 그대로 — mock-level-badge + mock-xp-bar + mock-streak + 배지 행 |
| GAME-002 배지 갤러리 | `game-badges` | `game` | `ROLE_USER` | 30개 배지 그리드 (획득/미획득 상태별) |
| GAME-003 리더보드 | `game-leaderboard` | `game` | `ROLE_USER` | 탭 (전체/그룹/주간/월간) + mock-table 10행 |
| GAME-004 레벨업 모달 | `game-levelup` | `game` | `ROLE_USER` | 모달 — Fraunces 24px "레벨 X 달성!" + Warm Amber 칭호 |
| NOTI-001 알림 센터 | `noti-01` | `noti` | `ROLE_USER` | 정의서 §6.3 ASCII 그대로 — 카테고리 탭 + mock-notification-item 목록 |
| NOTI-002 알림 설정 | `noti-02` | `noti` | `ROLE_USER` | 카테고리×채널 매트릭스 토글 |
| ADMIN-001 관리자 대시보드 | `admin-dash` | `admin-dash` | `ROLE_ADMIN` | 시스템 통계 카드 + 알림 |
| ADMIN-002 테넌트 관리 | `admin-tenant` | `admin-tenant` | `ROLE_ADMIN` | mock-table (테넌트명/플랜/사용자수/상태) |
| ADMIN-003 사용자 관리 | `admin-user` | `admin-user` | `ROLE_ADMIN` | mock-search-bar + mock-table + 정지 버튼 |
| ADMIN-004 감사 로그 | `admin-audit` | `admin-audit` | `ROLE_ADMIN` | mock-search-bar + 이벤트 mock-table |
| ADMIN-005 시스템 설정 | `admin-system` | `admin-system` | `ROLE_ADMIN` | 플랜 쿼터 폼 + 기능 플래그 토글 |
| ADMIN-006 신고 관리 | `admin-report` | `admin-mod` | `ROLE_ADMIN` | 신고 목록 + warn/suspend/remove/dismiss 버튼 |
| ADMIN-007 콘텐츠 모더레이션 | `admin-content` | `admin-mod` | `ROLE_ADMIN` | 공유 덱/노트 mock-table + 상태 변경 |
| ADMIN-008 그룹 관리 | `admin-group` | `admin-mod` | `ROLE_ADMIN` | 그룹 mock-table + 정지/활성화 |
| ADMIN-009 게이미피케이션 설정 | `admin-game` | `admin-game` | `ROLE_ADMIN` | 배지/레벨/XP CRUD mock-table |

### Step 6.2: Insert into appropriate boards

- [ ] All 27 into `boards/all-web.html`.
- [ ] Mobile subset (13개): SETTINGS-001/003 + COMM 7 + GAME 4 → `boards/all-mobile.html`.
- [ ] COMM 7 + GAME 4 + ADMIN-006~009 (총 15) → `boards/engagement.html`.
- [ ] SETTINGS-002/003/004 + NOTI-001/002 + ADMIN-001~005 (총 10) → `boards/platform.html`.

### Step 6.3: Verify M5

- [ ] Reload — "전체 (Web)" should now have ~57 slides (title + inventory + 14 + 14 + 27 = 57).
- [ ] Counter shows correct total per board (engagement: 17 = title+inventory+15).
- [ ] Role filter `ROLE_ADMIN` only shows admin screens.
- [ ] No console errors; all panels expand/collapse correctly.
- [ ] No mockup overflow (each `.mock-browser-body` fits within ~380px height).

### Step 6.4: Commit M5

```bash
git add boards/
git commit -m "feat(M5): static screens wave 3 — SETTINGS/COMM/GAME/NOTI/ADMIN (27 screens)"
```

---

## Task 7: Interactive Flows F1~F5 (M6)

5개 핵심 플로우에 `.sim-*` 액션 추가. 모든 플로우는 `boards/all-web.html`에서 작동하며, 각 담당자 보드(platform/learning-card/knowledge-1/learning-ai/knowledge-2)에서도 부분적으로 작동.

**Files:**
- Modify: `boards/all-web.html` — add `data-action` attributes to AUTH-001/DASH-001/CARD-005/CARD-006/NOTE-002/CARD-004/CARD-001/SEARCH-001/NOTE-003/BILLING-001 + checkout modal
- Modify: `boards/platform.html` — F1, F5 (AUTH-001 → DASH-001 link via `goto`, BILLING-001 → modal)
- Modify: `boards/learning-card.html` — F2 (DASH-001 → CARD-005 → CARD-006)
- Modify: `boards/knowledge-1.html` — F3 partial (NOTE-002 → trigger AI generate)
- Modify: `boards/learning-ai.html` — F3 (CARD-004)
- Modify: `boards/knowledge-2.html` — F4 (SEARCH-001 → NOTE-003)

### Step 7.1: F1 — Login → Dashboard

- [ ] On `boards/all-web.html` slide `auth-01`, modify the "로그인" button:

```html
<button class="mock-btn mock-btn-primary sim-clickable" style="width:100%;margin-top:6px;"
        data-action="state:auth=loggedin">로그인</button>
```

> The action triggers state save. To navigate, also add a separate visual control or wrap in JS chain. Since `data-action` accepts only one action, append a secondary handler. Implement chaining via a comma-separated list parsed in `handleAction`:

- [ ] **Update `assets/storyboard-engine.js`** — change `handleAction` to support comma-separated chains:

```javascript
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
    }
  }
```

- [ ] Now update the login button to chain:

```html
<button class="mock-btn mock-btn-primary sim-clickable" style="width:100%;margin-top:6px;"
        data-action="state:auth=loggedin,toast:success:환영합니다,goto:dash-01">로그인</button>
```

- [ ] Add 🎮 badge inside the slide-mockup wrapper:

```html
<div class="slide-mockup" style="position:relative;">
  <div class="sim-mode-badge">🎮 인터랙티브</div>
  <!-- existing mock-browser ... -->
</div>
```

- [ ] **Validation feedback**: add a click handler script at the bottom of `boards/all-web.html` (before `</body>`) — but better, generalize in storyboard-engine.js. For now, simplest: add a separate validate button is overkill. Skip validation on AUTH-001 (validation is illustrative only — F1 success path).

### Step 7.2: F2 — Dashboard → Review → Result

- [ ] On `dash-01`, modify "복습 시작하기" button:

```html
<button class="mock-btn mock-btn-primary sim-clickable" style="margin-top:4px;"
        data-action="goto:card-05">▶ 복습 시작하기</button>
```

- [ ] On `card-05` (CARD-005), restructure the mockup to support flip:

```html
<div class="slide-mockup" style="position:relative;">
  <div class="sim-mode-badge">🎮 인터랙티브</div>
  <div class="mock-browser">
    <div class="mock-browser-bar"><div class="mock-browser-dots"><span></span><span></span><span></span></div><div class="mock-browser-url">/review/session/abc123</div></div>
    <div class="mock-browser-body" style="display:flex;flex-direction:column;align-items:center;">
      <div style="font-size:8px;color:var(--mock-text-muted);align-self:flex-end;">덱: 프로그래밍 · <span id="rev-progress">10</span> / 25</div>
      <div class="mock-flashcard" id="flashcard-front" style="width:80%;margin:12px 0;">
        TCP와 UDP의 주요 차이점은?
      </div>
      <div class="mock-flashcard" id="flashcard-back" style="width:80%;margin:12px 0;display:none;text-align:left;font-family:var(--mock-font-body);font-size:9px;">
        <strong>A:</strong>
        <ul style="margin:4px 0;padding-left:14px;">
          <li>TCP: 연결 지향, 신뢰성 보장, 순서 보장</li>
          <li>UDP: 비연결, 빠른 속도, 순서 미보장</li>
        </ul>
      </div>
      <div id="rev-actions-front">
        <button class="mock-btn mock-btn-outline sim-clickable" data-action="reveal:answer">👁 답 보기</button>
      </div>
      <div id="rev-actions-back" style="display:none;gap:4px;">
        <button class="mock-btn sim-clickable" data-action="rate:1">Again</button>
        <button class="mock-btn sim-clickable" data-action="rate:2">Hard</button>
        <button class="mock-btn mock-btn-primary sim-clickable" data-action="rate:3">Good</button>
        <button class="mock-btn sim-clickable" data-action="rate:4">Easy</button>
      </div>
    </div>
  </div>
</div>
```

- [ ] **Add `reveal` and `rate` actions to engine** (`assets/storyboard-engine.js`, in `runSingleAction`):

```javascript
      case 'reveal': {
        document.getElementById('flashcard-front').style.display = 'none';
        document.getElementById('flashcard-back').style.display = 'block';
        document.getElementById('rev-actions-front').style.display = 'none';
        document.getElementById('rev-actions-back').style.display = 'flex';
        break;
      }
      case 'rate': {
        const cur = parseInt(document.getElementById('rev-progress').textContent, 10);
        if (cur >= 12) {
          // Last card → result screen
          handleAction('state:reviewProgress=complete,goto:card-06');
        } else {
          document.getElementById('rev-progress').textContent = String(cur + 1);
          // Reset card
          document.getElementById('flashcard-front').style.display = 'grid';
          document.getElementById('flashcard-back').style.display = 'none';
          document.getElementById('rev-actions-front').style.display = 'block';
          document.getElementById('rev-actions-back').style.display = 'none';
        }
        break;
      }
```

> 3장 시연: 진행도 10 → 11 → 12 → 13(결과). 단, 정의서 시연용으로 10에서 시작.

### Step 7.3: F3 — Note Editor → AI Card → Save

- [ ] On `note-01-F` (NOTE-002), add AI 카드 생성 button:

```html
<button class="mock-btn mock-btn-primary sim-clickable" data-action="goto:card-04">🤖 AI 카드 생성</button>
```

- [ ] On `card-04` (CARD-004), make 생성 button trigger toast and navigation:

```html
<button class="mock-btn mock-btn-primary sim-clickable"
        data-action="toast:info:AI가 카드를 만들고 있어요...">생성</button>
```

> 1.5초 지연 후 미리보기 펼침 → 단순화: 생성 버튼 클릭 시 즉시 미리보기 영역 표시. JavaScript:

- [ ] Wrap preview area with `id="ai-preview"` initially `display:none`. Modify CARD-004 generate button:

```html
<button class="mock-btn mock-btn-primary sim-clickable"
        data-action="ai-generate">생성</button>
```

- [ ] Add to engine `runSingleAction`:

```javascript
      case 'ai-generate': {
        showToast('info', 'AI가 카드를 만들고 있어요...');
        setTimeout(() => {
          const preview = document.getElementById('ai-preview');
          if (preview) preview.style.display = 'block';
        }, 1500);
        break;
      }
```

- [ ] Save button (모두 저장):

```html
<button class="mock-btn mock-btn-primary sim-clickable"
        data-action="toast:success:5장이 저장되었습니다,goto:card-deck-01">모두 저장</button>
```

### Step 7.4: F4 — Search → Note Detail

- [ ] On `search-01` (SEARCH-001), make first result row clickable:

```html
<tr class="sim-clickable" data-action="goto:note-01-D">
  <td>ML 정규화 기법</td><td>...</td><td>2시간 전</td>
</tr>
```

### Step 7.5: F5 — Pro Subscription

- [ ] On `billing-01` (BILLING-001), make "Pro 구독" button open modal:

```html
<button class="mock-btn mock-btn-primary sim-clickable" data-action="modal:checkout-modal">Pro 구독</button>
```

- [ ] Add the modal at the end of `boards/all-web.html`'s `.slides` div (or in a separate fixed container):

```html
<div id="checkout-modal" class="sim-modal-backdrop">
  <div class="sim-modal">
    <h3 style="font-family:var(--mock-font-display);margin:0 0 12px;color:var(--mock-text);">Pro 결제</h3>
    <div class="mock-form-group"><label class="mock-form-label">카드 번호</label><input class="mock-form-input" type="text" placeholder="4242 4242 4242 4242"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div class="mock-form-group"><label class="mock-form-label">만료</label><input class="mock-form-input" type="text" placeholder="12/28"></div>
      <div class="mock-form-group"><label class="mock-form-label">CVC</label><input class="mock-form-input" type="text" placeholder="123"></div>
    </div>
    <div style="display:flex;gap:6px;justify-content:flex-end;margin-top:12px;">
      <button class="mock-btn sim-clickable" data-action="close-modal">취소</button>
      <button class="mock-btn mock-btn-primary sim-clickable"
              data-action="state:plan=pro,close-modal,toast:success:Pro 활성화 완료,goto:dash-01">결제</button>
    </div>
  </div>
</div>
```

> Modal 자식이어도 `position:fixed`로 떠 있으므로 슬라이드 grid 안에 두어도 OK.

### Step 7.6: 🎮 mode badge on all sim screens

- [ ] Add `<div class="sim-mode-badge">🎮 인터랙티브</div>` inside `slide-mockup` for all interactive screens:
  - auth-01, dash-01, card-05, card-06, note-01-F, card-04, card-deck-01, search-01, note-01-D, billing-01

### Step 7.7: Replicate sim attributes to per-owner boards

- [ ] Apply same `data-action` attributes and modal to:
  - `boards/platform.html` (auth-01, billing-01)
  - `boards/learning-card.html` (dash-01, card-05, card-06)
  - `boards/knowledge-1.html` (note-01-F, dash-01)
  - `boards/learning-ai.html` (card-04)
  - `boards/knowledge-2.html` (search-01)

> 화면이 그 보드에 없으면 해당 액션의 `goto:` 타겟은 missing → goto 무시되고 toast/state만 작동. 이는 의도된 동작 (각 보드는 자기 영역의 인터랙티브만 완전히 작동).

### Step 7.8: Verify M6 — F1~F5 작동 검증

- [ ] **F1**: 전체(Web) → AUTH-001 → click "로그인" → toast "환영합니다" + 이동 → DASH-001
- [ ] **F2**: DASH-001 "복습 시작하기" → CARD-005 앞면 → "답 보기" → 뒷면 → "Good" → 다음 카드 (진행도 11) → 2회 더 → CARD-006
- [ ] **F3**: NOTE-002 "AI 카드 생성" → CARD-004 → "생성" → 1.5초 후 미리보기 표시 → "모두 저장" → toast + CARD-001
- [ ] **F4**: SEARCH-001 → 첫 번째 결과 row click → NOTE-003
- [ ] **F5**: BILLING-001 → "Pro 구독" → 모달 → "결제" → 모달 닫힘 + toast + DASH-001
- [ ] **State 유지**: F1 후 platform 보드로 전환 → 다시 전체(Web) 보드 복귀 → sessionStorage에 `sb_auth=loggedin` 확인 (DevTools)
- [ ] **Modal close**: 백드롭 클릭 + ESC 모두 작동
- [ ] **Toast 자동 소멸**: 2.4초 후

### Step 7.9: Commit M6

```bash
git add boards/ assets/storyboard-engine.js
git commit -m "feat(M6): interactive flows F1~F5 — sim-* + modal + toast + state sync"
```

---

## Task 8: Information Slides (M7: Sequence/Architecture)

**Files:**
- Modify: `boards/lead.html` — add 6 info slides (system architecture, gateway routing, kafka topics, schema registry, 4-service mapping, auth sequence 5.1+5.2)
- Modify: `boards/platform.html` — add 3 sequence slides (5.7 Stripe, 5.8 GDPR, 5.12 Notification)
- Modify: `boards/engagement.html` — add 3 sequence slides (5.9 Deck Share, 5.10 Group, 5.11 XP/Levelup)
- Modify: `boards/knowledge-1.html` — add 1 sequence slide (5.3 Note/Wikilink)
- Modify: `boards/knowledge-2.html` — add 2 info slides (5.6 Semantic Search, Chunking flow)
- Modify: `boards/learning-card.html` — add 2 info slides (5.5 SRS Session, SM-2 algorithm diagram)
- Modify: `boards/learning-ai.html` — add 3 info slides (5.4 AI Card, RAG flow, LLM cache strategy)

### Step 8.1: Sequence diagram template (no mermaid)

각 시퀀스 슬라이드는 정의서의 mermaid `sequenceDiagram`을 직접 SVG/CSS 컬럼 다이어그램으로 변환한다.

- [ ] **Author template** `info-slide` with sequence-diagram CSS:

```css
/* Append to assets/storyboard-base.css */
.seq-diagram {
  display: grid;
  grid-template-columns: repeat(var(--cols, 4), 1fr);
  gap: 4px;
  font-size: 9px;
  margin-top: 8px;
}
.seq-actor {
  text-align: center;
  background: var(--shell-surface);
  border: 1px solid var(--shell-border-strong);
  border-radius: 4px;
  padding: 4px;
  color: var(--shell-text-bright);
  font-weight: 600;
}
.seq-step {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  border-bottom: 1px dashed var(--shell-border);
  padding: 3px 0;
}
.seq-arrow {
  background: var(--shell-bg);
  border: 1px solid var(--shell-accent);
  border-radius: 4px;
  padding: 2px 6px;
  color: var(--shell-text-bright);
}
.seq-arrow.async { border-style: dashed; }
.seq-note {
  grid-column: 1 / -1;
  background: var(--shell-accent-soft);
  color: var(--mock-primary-hover);
  padding: 3px 6px;
  border-radius: 4px;
  font-style: italic;
}
```

- [ ] **Add CSS to `assets/storyboard-base.css`** (the snippet above).

### Step 8.2: Author lead.html info slides

- [ ] **System Architecture** slide (after inventory):

```html
<section class="slide info-slide" data-role="ALL" data-id="arch-01" data-set="arch">
  <h2>시스템 아키텍처 — 4-서비스 통합 (ADR-001)</h2>
  <pre style="font-family:var(--shell-font-mono);font-size:11px;color:var(--shell-text);background:var(--shell-surface);padding:10px;border-radius:4px;border:1px solid var(--shell-border);">
┌─────────── Flutter (Web/iOS/Android) ───────────┐
│                                                  │
└─────────────────────┬────────────────────────────┘
                      │
            ┌─────────▼──────────┐
            │  Spring Cloud GW 5 │
            │  (JWT, RateLimit)  │
            └────┬───────┬───────┘
   ┌─────────────┼───────┼─────────────┐
   ▼             ▼       ▼             ▼
synapse-     synapse-  synapse-     synapse-
platform-svc engagement knowledge-  learning-
(auth+bill+  -svc(comm+ svc(note+   (card+srs)
 noti+audit) gamif)     graph+chunk) /learning-ai
                                       (Python/AI)
   │             │       │             │
   └────► Kafka 3.x (Avro + Schema Registry) ◄────┘
            │       │       │       │
            ▼       ▼       ▼       ▼
   PostgreSQL   Redis  Elasticsearch  S3
   (+pgvector)  Cluster (+nori)
  </pre>
</section>
```

- [ ] **Gateway 라우팅** slide:

```html
<section class="slide info-slide" data-role="ALL" data-id="gw-01" data-set="arch">
  <h2>Gateway 라우팅 표 (4-서비스)</h2>
  <table class="info-table">
    <thead><tr><th>경로 prefix</th><th>대상 서비스</th><th>인증</th><th>Rate Limit</th></tr></thead>
    <tbody>
      <tr><td>/auth/*</td><td>platform</td><td>일부 PUBLIC</td><td>5/min</td></tr>
      <tr><td>/billing/*</td><td>platform</td><td>JWT</td><td>100/min</td></tr>
      <tr><td>/notifications/*</td><td>platform</td><td>JWT</td><td>100/min</td></tr>
      <tr><td>/community/*</td><td>engagement</td><td>JWT</td><td>100/min</td></tr>
      <tr><td>/gamification/*</td><td>engagement</td><td>JWT</td><td>100/min</td></tr>
      <tr><td>/notes/*, /graph/*</td><td>knowledge</td><td>JWT</td><td>100/min</td></tr>
      <tr><td>/cards/*, /reviews/*, /decks/*</td><td>learning-card</td><td>JWT</td><td>100/min</td></tr>
      <tr><td>/ai/*</td><td>learning-ai</td><td>JWT</td><td>플랜별</td></tr>
      <tr><td>/admin/*</td><td>platform + engagement</td><td>ROLE_ADMIN</td><td>100/min</td></tr>
    </tbody>
  </table>
</section>
```

- [ ] **Kafka 토픽 + Schema Registry** slide:

```html
<section class="slide info-slide" data-role="ALL" data-id="kafka-01" data-set="arch">
  <h2>Kafka 토픽 + Schema Registry 호환성</h2>
  <table class="info-table">
    <thead><tr><th>토픽</th><th>발행자</th><th>소비자</th><th>호환성</th></tr></thead>
    <tbody>
      <tr><td>note.created</td><td>knowledge</td><td>learning-ai (chunking, AI 카드)</td><td>BACKWARD_TRANSITIVE</td></tr>
      <tr><td>card.reviewed</td><td>learning-card</td><td>engagement (XP), platform (audit)</td><td>BACKWARD</td></tr>
      <tr><td>card.review.due</td><td>learning-card (cron)</td><td>platform (push 알림)</td><td>BACKWARD</td></tr>
      <tr><td>community.deck.shared</td><td>engagement</td><td>platform (알림)</td><td>BACKWARD</td></tr>
      <tr><td>community.group.joined</td><td>engagement</td><td>platform (알림)</td><td>BACKWARD</td></tr>
      <tr><td>gamification.level.up</td><td>engagement</td><td>platform (알림)</td><td>BACKWARD</td></tr>
      <tr><td>gamification.badge.earned</td><td>engagement</td><td>platform (알림)</td><td>BACKWARD</td></tr>
      <tr><td>billing.subscription.changed</td><td>platform</td><td>platform (이메일)</td><td>BACKWARD</td></tr>
      <tr><td>user.registered</td><td>platform</td><td>모든 서비스 (테넌트 초기화)</td><td>BACKWARD</td></tr>
    </tbody>
  </table>
</section>
```

- [ ] **Auth 시퀀스 (5.1 회원가입)** slide:

```html
<section class="slide info-slide" data-role="ALL" data-id="seq-5-1" data-set="seq">
  <h2>시퀀스 5.1 — 회원가입 + Tenant 생성</h2>
  <div class="seq-diagram" style="--cols:6;">
    <div class="seq-actor">User</div>
    <div class="seq-actor">Gateway</div>
    <div class="seq-actor">Auth Svc</div>
    <div class="seq-actor">PostgreSQL</div>
    <div class="seq-actor">Redis</div>
    <div class="seq-actor">Kafka</div>

    <div class="seq-step"><div class="seq-arrow" style="grid-column:1/3;">POST /auth/signup</div></div>
    <div class="seq-step"><div class="seq-arrow" style="grid-column:2/4;">Forward (RateLimit OK)</div></div>
    <div class="seq-step"><div class="seq-arrow" style="grid-column:3/5;">SELECT users WHERE email=?</div></div>
    <div class="seq-step"><div class="seq-arrow" style="grid-column:3/5;">INSERT users + tenants + members + settings + counters (TX)</div></div>
    <div class="seq-step"><div class="seq-arrow" style="grid-column:3/6;">SETEX refresh_token (7d)</div></div>
    <div class="seq-step"><div class="seq-arrow async" style="grid-column:3/7;">Publish user.registered</div></div>
    <div class="seq-step"><div class="seq-arrow" style="grid-column:1/3;">201 + accessToken</div></div>
    <div class="seq-note">대시보드로 리다이렉트</div>
  </div>
</section>
```

- [ ] **Auth 시퀀스 (5.2 OAuth+MFA)** slide — 동일 패턴, `documents.wiki/05_화면_흐름_시퀀스_다이어그램.md` §5.2 mermaid를 그대로 변환.

### Step 8.3: Author other boards' sequence slides

- [ ] **platform.html**: 5.7 Stripe / 5.8 GDPR / 5.12 알림 — same `seq-diagram` pattern.
- [ ] **engagement.html**: 5.9 덱 공유 / 5.10 그룹 / 5.11 XP+레벨업.
- [ ] **knowledge-1.html**: 5.3 노트/위키링크.
- [ ] **knowledge-2.html**: 5.6 시맨틱 검색 + 청킹 데이터 흐름 (note.created → chunking → embedding → pg vector store).
- [ ] **learning-card.html**: 5.5 SRS / SM-2 알고리즘 도식 (rating → EF/interval 계산식 표).
- [ ] **learning-ai.html**: 5.4 AI 카드 / RAG 데이터 흐름 / LLM 시맨틱 캐시 (해시 → 캐시 hit/miss → LLM 호출).

각 시퀀스의 actor/step 데이터는 `documents.wiki/05_화면_흐름_시퀀스_다이어그램.md`의 해당 섹션을 그대로 가져온다.

### Step 8.4: Verify M7

- [ ] Switch to "팀장" 보드 → 6개 정보 슬라이드 + 타이틀 + 인벤토리 = 8개 슬라이드.
- [ ] 시퀀스 다이어그램 가독성: actor 컬럼 정렬, arrow 가로 펼침, 비동기는 dashed border.
- [ ] Tab 키로 `arch` ↔ `seq` 세트 이동 작동.
- [ ] 각 담당자 보드에서 시퀀스 슬라이드 순서대로 표시.

### Step 8.5: Commit M7

```bash
git add boards/ assets/storyboard-base.css
git commit -m "feat(M7): info slides — architecture + 12 sequence diagrams (no mermaid)"
```

---

## Task 9: GitHub Pages Deployment + Verification (M8)

**Files:**
- Create: `.github/workflows/deploy.yml`

### Step 9.1: Create deploy workflow

- [ ] **Create `.github/workflows/deploy.yml`**:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: '.'
      - id: deployment
        uses: actions/deploy-pages@v4
```

### Step 9.2: Final commit + push

- [ ] **Commit deploy workflow + any final touches**

```bash
git add .github/workflows/deploy.yml
git commit -m "chore(M8): add GitHub Pages deploy workflow"
```

- [ ] **Verify everything builds locally one more time**

```bash
python -m http.server 5500
# Open http://localhost:5500 — verify all 9 boards + F1~F5
```

### Step 9.3: Push to remote

> ⚠️ **Before pushing, the user must complete repo 1-time setup**:
> 1. github.com/team-project-final/storyboard → Settings → Pages → Source: **GitHub Actions**
> 2. Settings → Actions → General → Workflow permissions → "Read and write permissions"
>
> If the user hasn't done this, prompt them.

- [ ] **Push to remote main**

```bash
git push -u origin main
```

Expected: GitHub Actions workflow `Deploy to GitHub Pages` triggers automatically.

### Step 9.4: Verify deployment (7 checks)

- [ ] **1. Actions success** — repo → Actions tab → workflow shows green check
- [ ] **2. Pages URL responds** — `https://team-project-final.github.io/storyboard/` returns 200
- [ ] **3. iframe loads** — all 9 dropdown options switch correctly
- [ ] **4. Fonts load** — DevTools Network shows Fraunces / Plus Jakarta Sans / Inter / Noto Sans KR responses
- [ ] **5. URL hash works** — direct URL `https://team-project-final.github.io/storyboard/#board=engagement&slide=comm-group-01` opens correct slide
- [ ] **6. F1~F5 production check** — go through each interactive flow on the live site
- [ ] **7. Mobile** — open the URL on a phone, verify scaling and dropdown usability

### Step 9.5: Update README with live badge (optional polish)

- [ ] **Edit `README.md`** to add deploy status badge at the top:

```markdown
[![Deploy](https://github.com/team-project-final/storyboard/actions/workflows/deploy.yml/badge.svg)](https://github.com/team-project-final/storyboard/actions/workflows/deploy.yml)
```

- [ ] **Final commit**

```bash
git add README.md
git commit -m "docs: add deploy status badge"
git push
```

---

## Self-Review

Plan을 spec 대비 점검:

**1. Spec coverage:**
- §2 Architecture → Task 2 (foundation) + Task 3 (9 boards skeleton) ✓
- §3 Content mapping (55 screens × 9 boards) → Tasks 4, 5, 6 ✓
- §4 Design system (tokens.css, fonts) → Task 2.1, 2.2, 2.3 ✓
- §5 Interactive flows F1~F5 → Task 7 ✓
- §6 GitHub Pages deployment → Task 9 ✓
- §7 Milestones M1~M8 → Tasks 2~9 (1:1 매핑) + Task 1 (M0 init) ✓
- §8 web-storyboard 스킬 준수 항목 → 모두 Task 2 (CSS/JS) + Task 3+ (마크업) 안에서 구현 ✓

**2. Placeholder scan:**
- "Similar to Task N" 없음
- "implement later" 없음
- 각 step 코드 블록 모두 완성 (3개 step에서 화면 매핑 표를 사용해 일괄 작성 지시 — 정의서 ASCII가 source of truth로 명시되어 있어 placeholder 아님)

**3. Type consistency:**
- `runSingleAction` (Task 7.1) ↔ `handleAction` (Task 2.4): Task 7.1에서 `handleAction`을 wrapper로 변경하고 `runSingleAction`을 새로 만든다는 명시적 지시 있음 ✓
- `data-action` 속성 형식 일관 (`type:arg` + chained `,`) ✓
- 화면 ID (data-id) 명명 일관: `auth-01`, `dash-01`, `card-05` 등 spec §3.4 패턴 준수 ✓
- panel-section의 `name` 속성 화면별 고유 (예: `panel-auth01`, `panel-dash01`) ✓
- 폴더 경로 일관: 모두 `D:\workspace\final-project-syn\storyboard\` 기반 ✓

이상 없음. Plan은 즉시 실행 가능 상태.

---

## Plan complete and saved to `D:\workspace\final-project-syn\storyboard\docs\superpowers\plans\2026-05-10-storyboard-implementation.md`.
