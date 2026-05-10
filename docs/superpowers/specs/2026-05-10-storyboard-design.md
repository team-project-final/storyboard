# Synapse Storyboard — Design Spec

> **프로젝트**: Synapse 통합 학습-지식 그래프 SaaS 스토리보드
> **버전**: v1.0
> **작성일**: 2026-05-10
> **작업 폴더**: `D:\workspace\final-project-syn\storyboard\`
> **배포 URL**: `https://team-project-final.github.io/storyboard/`
> **원격 레포**: `https://github.com/team-project-final/storyboard.git`
> **참조 자료**: `documents.wiki/01,05,06,07,08,17.md`, `syn/DESIGN.md`, `D:\workspace\develop-study-documents\.claude\skills\web-storyboard`

---

## 1. 목표

`documents.wiki`의 화면/요구사항 문서와 `syn/DESIGN.md` 디자인 시스템을 바탕으로, web-storyboard 스킬을 활용해 단일 인터페이스에서 9개 시점(전체 Web/Mobile + 7명 담당자)을 드롭다운으로 전환할 수 있는 인터랙티브 스토리보드를 만들고 GitHub Pages에 자동 배포한다.

### 1.1 핵심 결정

| 결정 항목 | 값 |
|---|---|
| 화면 구현 모드 | **혼합** — 5개 핵심 플로우만 인터랙티브, 나머지 정적 |
| 파일 구조 | **`index.html` 메인 셸 + iframe**으로 9개 보드 분리 |
| 화면 범위 | **전체 55개** (정의서의 모든 화면) |
| 디자인 시스템 | **셸은 GitHub Dark + Amber 액센트**, **목업 내부는 Warm Intellectual** |
| 배포 방식 | **GitHub Actions** Pages 자동 배포 |

---

## 2. 아키텍처

### 2.1 폴더 / 파일 구조

```
storyboard/
├── index.html                 # 메인 셸 (헤더 + 드롭다운 + iframe 컨테이너)
├── assets/
│   ├── shell.css              # 메인 셸 스타일 (GitHub Dark + Warm Amber 액센트)
│   ├── shell.js               # 드롭다운 / iframe 라우팅 / URL hash 동기화 / postMessage 수신
│   ├── tokens.css             # 공통 디자인 토큰 (3그룹: shell / mock / role)
│   ├── storyboard-base.css    # 보드 공통 스타일 (.slide, .mock-*, .panel-*)
│   └── storyboard-engine.js   # 보드 공통 IIFE (fitSlides, showSlide, role filter, TOC, swipe, sim 핸들러)
├── boards/
│   ├── all-web.html           # 전체 (Web)
│   ├── all-mobile.html        # 전체 (Mobile)
│   ├── lead.html              # 팀장 — Gateway / 인프라
│   ├── platform.html          # @platform-owner — auth + billing + notification + audit
│   ├── engagement.html        # @engagement-owner — community + gamification
│   ├── knowledge-1.html       # @knowledge-owner-1 — note
│   ├── knowledge-2.html       # @knowledge-owner-2 — graph + chunking
│   ├── learning-card.html     # @learning-card-owner — card + srs
│   └── learning-ai.html       # @learning-ai-owner — ai (FastAPI)
├── README.md
├── .gitignore
└── .github/
    └── workflows/
        └── deploy.yml          # GitHub Actions Pages 배포
```

### 2.2 메인 셸 헤더 레이아웃

```
┌──────────────────────────────────────────────────────────────────┐
│ [Synapse 로고]  Storyboard v1.0    [▼ 전체(Web)        ]    [?]  │  ← 56px 셸 헤더
├──────────────────────────────────────────────────────────────────┤
│ [전체] [USER] [ADMIN] [GUEST]    화면 03 / 56          ◀  ▶     │  ← 32px 보조 바
├──────────────────────────────────────────────────────────────────┤
│                                                                    │
│              <iframe src="boards/all-web.html"> </iframe>          │
│                                                                    │
└──────────────────────────────────────────────────────────────────┘
```

### 2.3 iframe 라우팅 모델

- **드롭다운 9개 옵션** → `iframe.src = 'boards/{board}.html#slide={id}'`
- **URL hash 동기화 형식**: `#board=platform&role=ROLE_USER&slide=03`
- **iframe → 부모 셸 통신**: `postMessage`로 슬라이드 위치/제목/상태 전달 → 셸 카운터/배지 업데이트
- **새로고침 복원**: URL 파싱 → 드롭다운 상태 + iframe 자동 로드

### 2.4 단일 파일 원칙 적응

web-storyboard 스킬의 "단일 HTML 파일" 원칙은 9개 보드 + 메인 셸 구조에 직접 적용 불가. 다음과 같이 적응:

- **각 보드 HTML 자체는 독립 동작** — `boards/platform.html`을 직접 열어도 단독 스토리보드로 기능
- **공통 CSS/JS는 `assets/`로 분리** — 중복 제거 + 브라우저 캐싱
- **단일 파일 원칙의 정신**(외부 라이브러리 0개, 정적 호스팅)은 그대로 유지

---

## 3. 콘텐츠 매핑

### 3.1 화면 인벤토리 (총 55개)

| 영역 | 개수 | 화면 ID 범위 |
|---|---|---|
| AUTH | 5 | SCR-W-AUTH-001~005 |
| DASH | 3 | SCR-W-DASH-001~003 |
| NOTE | 6 | SCR-W-NOTE-001~005 + SCR-M-NOTE-002 |
| CARD | 6 | SCR-W-CARD-001~006 |
| GRAPH | 3 | SCR-W-GRAPH-001~003 |
| SEARCH | 2 | SCR-W-SEARCH-001~002 |
| BILLING | 3 | SCR-W-BILLING-001~003 |
| SETTINGS | 5 | SCR-W-SETTINGS-001~005 |
| COMM | 7 | SCR-W-COMM-001~007 |
| GAME | 4 | SCR-W-GAME-001~004 |
| NOTI | 2 | SCR-W-NOTI-001~002 |
| ADMIN | 9 | SCR-A-ADMIN-001~009 |

### 3.2 사용자 역할 (`data-role`)

| 역할 | 색상 | 페르소나 / 화면 |
|---|---|---|
| `ROLE_GUEST` | Stone-400 #A8A29E | 비로그인 — AUTH 화면 |
| `ROLE_USER` | Warm Amber #D97706 | P1/P2/P3 — 일반 사용자 화면 |
| `ROLE_ADMIN` | Muted Teal #0D9488 | P4 — ADMIN 화면 |

### 3.3 9개 보드 매핑

| 드롭다운 옵션 | 포함 화면 | 추가 정보 슬라이드 | 총 슬라이드 |
|---|---|---|---|
| **전체 (Web)** | 모든 Web 화면 (51개) | 타이틀 + 인벤토리 + 화면 전환 맵 | ~54 |
| **전체 (Mobile)** | Web/Mobile 표시된 화면 (33개) | 타이틀 + 인벤토리 + 반응형 가이드 | ~36 |
| **팀장** | (직접 화면 없음) | 타이틀 + 시스템 아키텍처 + Gateway 라우팅 + Kafka 토픽 + Schema Registry + 4-서비스 매핑 + Auth 시퀀스(5.1, 5.2) | ~8 |
| **@platform-owner** | AUTH 5 + BILLING 3 + NOTI 2 + SETTINGS-002·003·004 + ADMIN-001·002·003·004·005 (총 18) | 타이틀 + 모듈 인벤토리 + Stripe 시퀀스(5.7) + GDPR 시퀀스(5.8) + 알림 시퀀스(5.12) | ~23 |
| **@engagement-owner** | COMM 7 + GAME 4 + ADMIN-006·007·008·009 (총 15) | 타이틀 + 모듈 인벤토리 + 덱 공유 시퀀스(5.9) + 그룹 시퀀스(5.10) + XP/레벨업 시퀀스(5.11) | ~20 |
| **@knowledge-owner-1** | NOTE 6 + DASH-001 + SETTINGS-001 (총 8) | 타이틀 + 모듈 인벤토리 + 노트/위키링크 시퀀스(5.3) | ~11 |
| **@knowledge-owner-2** | GRAPH 3 + SEARCH-001 (총 4) | 타이틀 + 모듈 인벤토리 + 시맨틱 검색 시퀀스(5.6) + 청킹 데이터 흐름 | ~8 |
| **@learning-card-owner** | CARD-001·002·003·005·006 + DASH-002·003 + SETTINGS-005 (총 8) | 타이틀 + 모듈 인벤토리 + SRS 시퀀스(5.5) + SM-2 알고리즘 도식 | ~12 |
| **@learning-ai-owner** | CARD-004 (AI 카드 생성) + SEARCH-002 (AI Q&A) (총 2) | 타이틀 + 모듈 인벤토리 + AI 카드 시퀀스(5.4) + RAG 데이터 흐름 + LLM 캐시 전략 | ~7 |

> **핵심**: 동일 화면 정의는 영역별 슬라이드 ID 체계로 한 번 작성하고, 각 보드 HTML에서 해당 마크업을 재사용 (복붙). 보드별 추가 정보 슬라이드(시퀀스/아키텍처)만 보드 고유.

### 3.4 화면 ID 명명 (web-storyboard 스킬 규칙)

| 패턴 | 의미 | 예시 |
|---|---|---|
| `NN` | 목록(List) | `NOTE-01` (노트 목록) |
| `NN-D` | 상세(Detail) | `NOTE-01-D` (노트 상세 보기) |
| `NN-F` | 등록/수정(Form) | `NOTE-01-F` (노트 에디터) |
| `NN-E` | 오류/예외 | `AUTH-03-E` (MFA 실패) |

기존 `SCR-{플랫폼}-{영역}-{순번}`을 web-storyboard 스킬의 `data-id`로 변환. `data-set`은 영역 약자(`auth`, `note`, `card` 등) → Tab 키로 List→Detail→Form 순회.

---

## 4. 디자인 시스템 적용

### 4.1 토큰 계층 (`assets/tokens.css`)

```css
:root {
  /* ---- 셸 토큰 (GitHub Dark) — 메인 셸 + 보드 패널 + 헤더 ---- */
  --shell-bg: #0d1117;
  --shell-surface: #161b22;
  --shell-border: #21262d;
  --shell-border-strong: #30363d;
  --shell-text: #c9d1d9;
  --shell-text-dim: #8b949e;
  --shell-text-bright: #f0f6fc;
  --shell-link: #58a6ff;
  --shell-accent: #D97706;        /* Synapse Warm Amber */
  --shell-accent-soft: #FEF3C7;
  --shell-font-sans: "Inter", "Noto Sans KR", system-ui, sans-serif;
  --shell-font-mono: "Geist Mono", "Fira Code", "Consolas", monospace;

  /* ---- 목업 토큰 (Warm Intellectual) — .mock-* 컴포넌트 내부 전용 ---- */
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
}

[data-role="ROLE_GUEST"]  { --role-color:#A8A29E; --role-bg:#1C1917; --role-text:#E7E5E4; }
[data-role="ROLE_USER"]   { --role-color:#D97706; --role-bg:#451A03; --role-text:#FEF3C7; }
[data-role="ROLE_ADMIN"]  { --role-color:#0D9488; --role-bg:#042F2E; --role-text:#A7F3D0; }
```

### 4.2 적용 영역 매트릭스

| 영역 | 토큰 그룹 | 폰트 | 비고 |
|---|---|---|---|
| 메인 셸 헤더 | `--shell-*` | Inter / Noto Sans KR | 다크, Amber는 활성/포커스만 |
| 보드 헤더 배너 | `--shell-*` + `--role-*` | Inter | 역할 색상 띠 |
| 메타 배지 (HTTP method) | `--shell-*` | Geist Mono | Swagger 표준 색상 |
| 4섹션 패널 | `--shell-*` | Inter / Geist Mono | 다크 배경 |
| **목업 영역 (`.mock-*`)** | **`--mock-*`** | **Fraunces (제목) / Plus Jakarta Sans (본문)** | **라이트, 실제 앱 미리보기** |
| 모바일 프레임 | `--mock-*` | 동일 | 360×640 디바이스 프레임 |
| 정보 슬라이드 (시퀀스) | `--shell-*` | Inter | mermaid 미사용, 직접 SVG/CSS |

### 4.3 폰트 로딩

메인 셸 + 각 보드의 `<head>`에 동일하게:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
```

> Geist Mono는 외부 CDN이 부실하므로 system fallback 의존 (Geist Mono → Fira Code → Consolas → monospace).

### 4.4 Synapse 추가 목업 컴포넌트

DESIGN.md 게이미피케이션 가이드 + 도메인 컴포넌트 반영:

| 컴포넌트 | 클래스 | 적용 |
|---|---|---|
| XP 진행 바 | `.mock-xp-bar` | Stone-200 배경 + Amber fill, 8px |
| 레벨 배지 | `.mock-level-badge` | 원형 40px, Fraunces 24px Amber |
| 스트릭 화염 | `.mock-streak` | 🔥 + Fraunces 20px Stone-800 |
| 배지 아이콘 | `.mock-badge-icon` | 48px 원형, 획득=Stone-800 / 미획득=Stone-300 0.4 opacity |
| 위키링크 칩 | `.mock-wikilink` | `[[...]]` Amber 배경 + 미리보기 툴팁 |
| 알림 항목 | `.mock-notification-item` | 미읽음 dot + 카테고리 아이콘 |
| 플래시카드 | `.mock-flashcard` | lg radius, 가운데 정렬, Y축 3D 회전 (sim 모드만) |
| 그래프 노드/엣지 | `.mock-graph-node`, `.mock-graph-edge` | Amber/Teal/Stone-400 fill |

---

## 5. 인터랙티브 플로우 (혼합 모드 — F1~F5)

### 5.1 5대 핵심 플로우

| # | 플로우 | 작동 보드 | 인터랙티브 화면 (시작 → 종착) |
|---|---|---|---|
| F1 | 로그인 → 대시보드 진입 | 전체(Web), platform | AUTH-001 → DASH-001 |
| F2 | 대시보드 → 복습 세션 → 결과 | 전체(Web), learning-card | DASH-001 → CARD-005 (앞→뒤→난이도 ×3) → CARD-006 |
| F3 | 노트 에디터 → AI 카드 생성 → 저장 | 전체(Web), knowledge-1, learning-ai | NOTE-002 → CARD-004 → CARD-001 |
| F4 | 통합 검색 → 결과 → 노트 상세 | 전체(Web), knowledge-2 | SEARCH-001 → NOTE-003 |
| F5 | Pro 구독 (플랜 비교 → 결제 모달) | 전체(Web), platform | BILLING-001 → 모달 → DASH-001 (Pro 활성화) |

위 흐름에 직접 등장하는 약 12~15개 화면만 인터랙티브 (`.sim-*`), 나머지 35~40개 화면은 정적 (`.mock-*`).

### 5.2 데이터 속성 규약

| 속성값 | 동작 |
|---|---|
| `data-action="goto:slide-id"` | 같은 보드 내 슬라이드 전환 |
| `data-action="modal:modal-id"` | 모달 열기 |
| `data-action="toast:type:메시지"` | 토스트 표시 (auto-fade 2.4s, type=success/error/info) |
| `data-action="state:key=value"` | 셸 상태 변경 (postMessage 통해 부모 셸에 전달) |

### 5.3 플로우 상세 동작

**F1. 로그인 → 대시보드**
1. AUTH-001: 이메일/비밀번호 실제 input + GitHub/Google 버튼
2. "로그인" 클릭 → 0.6s 스피너 → `state:auth=loggedin` → `goto:dash-001`
3. 잘못된 입력: `.sim-invalid` 토글 + `toast:error:이메일 형식이 올바르지 않습니다`
4. DASH-001: 입력값 반영해 사용자 이름 표시

**F2. 복습 세션**
1. DASH-001 "복습 시작하기" → `goto:card-005`
2. CARD-005 앞면: "답 보기" → `.sim-card-back` 표시 (Y축 3D 회전 300ms spring)
3. CARD-005 뒤면: Again/Hard/Good/Easy → 진행도 갱신 → 다음 카드 (3장 시연)
4. 마지막 카드 평가 → `goto:card-006` + `state:reviewProgress=complete`
5. CARD-006: 정답률·소요시간 카운트업 + 파티클 600ms

**F3. AI 카드 생성**
1. NOTE-002: `[[` 입력 시 자동완성 드롭다운
2. "AI 카드 생성" → `goto:card-004`
3. CARD-004: 수량 슬라이더(1~20) + "생성"
4. 생성 중: 스켈레톤 + 진행률 1.5s
5. 미리보기 5장: 카드별 편집/삭제 가능
6. "모두 저장" → `toast:success:5장이 저장되었습니다` → `goto:card-001`

**F4. 검색**
1. SEARCH-001: 실제 입력 + 300ms 디바운스
2. 모드 토글: 키워드 / 시맨틱 / 하이브리드
3. 결과 클릭 → `goto:note-003`

**F5. Pro 구독**
1. BILLING-001 "Pro 구독" → `modal:checkout`
2. 모달: 카드 번호 입력 (mock) → "결제"
3. `state:plan=pro` → 모달 닫기 → `toast:success:Pro 활성화 완료` → `goto:dash-001`
4. DASH-001 재진입: 헤더에 "Pro" 배지

### 5.4 셸 상태 관리

iframe 내부 `state:*` 액션은 부모 셸에 postMessage 전달:

```js
// 자식 (보드 HTML)
window.parent.postMessage({ type:'state', key:'auth', value:'loggedin' }, '*');

// 부모 (index.html shell.js)
window.addEventListener('message', e => {
  if (e.data.type === 'state') {
    sessionStorage.setItem(`sb_${e.data.key}`, e.data.value);
  }
});
```

→ 다른 보드로 전환해도 로그인/Pro 상태 유지.

### 5.5 모드 표시 배지

`.sim-*` 포함 슬라이드 좌측 하단에 **🎮 인터랙티브** 배지. 정적 슬라이드는 배지 없음.

### 5.6 작동 검증 체크리스트

- [ ] F1~F5 각 시작점 → 종착점 클릭만으로 도달
- [ ] 잘못된 입력 시 `.sim-invalid` 시각 피드백
- [ ] 모달 열기/닫기 (백드롭 클릭, ESC, X 버튼 모두)
- [ ] 토스트 자동 소멸 (2.4s)
- [ ] 셸 상태가 보드 전환 후에도 유지

---

## 6. GitHub Pages 배포

### 6.1 배포 URL

```
https://team-project-final.github.io/storyboard/
```

- 프로젝트 사이트 → 모든 정적 자산 **상대 경로**(`./assets/`, `./boards/`)
- iframe `src`도 상대 경로 → base path 문제 없음

### 6.2 GitHub Actions 워크플로우 (`.github/workflows/deploy.yml`)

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

### 6.3 레포 1회 설정 (사용자가 GitHub UI에서 진행)

1. `team-project-final/storyboard` → **Settings → Pages**
2. **Source: GitHub Actions** 선택
3. **Settings → Actions → General → Workflow permissions** → "Read and write permissions" 확인

### 6.4 git 초기화 절차

```bash
cd D:\workspace\final-project-syn\storyboard
git init -b main
git remote add origin https://github.com/team-project-final/storyboard.git
git add .
git commit -m "feat: initial storyboard structure"
git push -u origin main
```

> 레포가 이미 비어있지 않으면 `git pull --rebase origin main` 먼저.

### 6.5 .gitignore

```
.DS_Store
Thumbs.db
.vscode/
.idea/
*.swp
*.swo
```

### 6.6 README.md 구조

| 섹션 | 내용 |
|---|---|
| 헤더 | 프로젝트명 + 배포 URL 뱃지 |
| 개요 | Synapse 스토리보드 v1.0, 9개 보드 구성 |
| 사용 방법 | 드롭다운, 키보드 단축키 (← → Tab T F ?) |
| 9개 보드 목록 | 담당자 + 화면 수 표 |
| 인터랙티브 플로우 | F1~F5 안내 |
| 로컬 실행 | `python -m http.server 5500` 또는 VS Code Live Server |
| 배포 | Settings → Pages → GitHub Actions 1회 설정 안내 |

### 6.7 배포 후 검증 (7개 항목)

1. Actions 워크플로우 성공 (repo → Actions 탭)
2. Pages URL 응답 (`https://team-project-final.github.io/storyboard/`)
3. iframe 로드 — 9개 보드 모두 드롭다운 전환 동작
4. 폰트 로드 — Fraunces / Plus Jakarta Sans / Inter (DevTools Network)
5. URL hash 동기화 — 직접 URL 접근 시 정확한 위치
6. 인터랙티브 플로우 F1~F5 시연
7. 모바일 접근 — 폰에서 보드 열기 → 스케일링 정상

---

## 7. 작업 분할 / 마일스톤 (M1~M8)

| # | 마일스톤 | 산출물 | 완료 기준 | 예상 |
|---|---|---|---|---|
| **M1** | Foundation Skeleton | `index.html` + `assets/*` (5개) + 샘플 보드 1개 | 로컬 서버에서 드롭다운/iframe/키보드 ←→ 동작 | Day 1 |
| **M2** | 9개 보드 골격 | 9개 보드 HTML (타이틀+인벤토리만) | 드롭다운 9개 옵션 전환, URL hash 동기화, role filter | Day 2 |
| **M3** | 정적 화면 1차 (AUTH/DASH/NOTE) | 14개 화면 mock + 4섹션 패널 | 전체(Web), platform, knowledge-1 채움 | Day 3 |
| **M4** | 정적 화면 2차 (CARD/GRAPH/SEARCH/BILLING) | 14개 화면 mock | 전체(Web), learning-card/knowledge-2/learning-ai/platform 채움 | Day 4 |
| **M5** | 정적 화면 3차 (SETTINGS/COMM/GAME/NOTI/ADMIN) | 27개 화면 mock | 전체(Web), engagement, platform 채움 + ADMIN 모두 | Day 5 |
| **M6** | 인터랙티브 플로우 F1~F5 | `.sim-*` + 모달/토스트 + postMessage | F1~F5 클릭만으로 시작→종착 | Day 6 |
| **M7** | 정보 슬라이드 (시퀀스/아키텍처) | 팀장 보드 아키텍처 + 시퀀스 다이어그램 8개 | 직접 SVG/CSS, mermaid 미사용 | Day 7 |
| **M8** | 배포 + 검증 | `.github/workflows/deploy.yml` + git push, README | 7개 검증 항목 통과 | Day 8 |

### 7.1 화면 작성 우선순위 내 정렬

각 영역 내에서 **인터랙티브 화면을 먼저 작성**하여 M6 작업량 감소:

- M3: NOTE-002 (인터랙티브) → NOTE-001/003/004/005 (정적)
- M4: CARD-005, CARD-004 (인터랙티브) → CARD-001/002/003/006 (정적)
- M4: SEARCH-001 (인터랙티브) → SEARCH-002 (정적)
- M4: BILLING-001 (인터랙티브) → BILLING-002/003 (정적)

→ M6에서는 이미 작성된 화면에 `.sim-*` 액션 속성과 핸들러만 추가.

### 7.2 위험 요소 / 완화

| 위험 | 영향 | 완화 |
|---|---|---|
| iframe 스케일링 + 부모 hash 동기화 충돌 | M1 진행 불가 | M1에서 최소 검증 후 진행 |
| 55개 화면 작성량 폭증 | M3~M5 지연 | mock-* 컴포넌트를 storyboard-base.css에 미리 정의 |
| 인터랙티브 플로우 상태 누수 | F1~F5 시연 시 버그 | sessionStorage + 보드 진입 시 초기화 옵션 |
| Google Fonts CDN 차단 환경 | 폰트 깨짐 | system fallback 명시 |
| GitHub Pages Actions 권한 미설정 | M8 배포 실패 | README에 1회 설정 단계 명시 |

---

## 8. 참고 사항

### 8.1 web-storyboard 스킬 준수 항목

- [x] CSS 변수로 디자인 토큰 관리
- [x] `grid-area: 1/1` 슬라이드 스택
- [x] `transform: scale()` 뷰포트 스케일링
- [x] 3행 그리드: `44px 32px 1fr`
- [x] 좌우 분할: `3fr 2fr`
- [x] `data-role` 역할별 CSS 변수 색상
- [x] `<details name>` Exclusive Accordion
- [x] 4섹션 패널: 액션/오류/VM/유효성
- [x] 역할 필터 바 + URL hash 동기화
- [x] 세트 이동 (`data-set` + Tab)
- [x] TOC 사이드바 (`T` 키)
- [x] 입력 잠금 (isAnimating + setTimeout)
- [x] 외부 라이브러리 미사용 (웹폰트만 허용)

### 8.2 web-storyboard 스킬 적응 항목

- 단일 HTML 파일 → 메인 셸 + 9개 보드 (각 보드는 단독 HTML로도 동작)
- 공통 CSS/JS는 `assets/` 분리 (캐싱 효율)
- 셸 헤더에 보드 드롭다운 추가 (스킬에 없는 새 UI)

### 8.3 산출물 파일 요약

| 카테고리 | 파일 수 | 비고 |
|---|---|---|
| 메인 셸 | 1 (`index.html`) | |
| 공통 자산 | 5 (`assets/*`) | tokens.css, shell.css, shell.js, storyboard-base.css, storyboard-engine.js |
| 보드 HTML | 9 (`boards/*`) | |
| 인프라 | 4 | README.md, .gitignore, deploy.yml, (spec 문서) |
| **합계** | **약 19개 파일** | |

---

## 변경 이력

| 버전 | 날짜 | 변경 내용 |
|---|---|---|
| v1.0 | 2026-05-10 | 초안 작성 (브레인스토밍 6개 섹션 종합) |
