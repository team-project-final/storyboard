[![Deploy](https://github.com/team-project-final/storyboard/actions/workflows/deploy.yml/badge.svg)](https://github.com/team-project-final/storyboard/actions/workflows/deploy.yml)

# Synapse Storyboard

> 통합 학습-지식 그래프 SaaS Synapse의 화면 설계 스토리보드 v1.0
> **배포 URL**: https://team-project-final.github.io/storyboard/

## 개요

`documents.wiki`의 화면/요구사항 문서와 `syn/DESIGN.md`를 기반으로 작성된 9개 시점의 인터랙티브 스토리보드입니다. 헤더 드롭다운으로 전체 Web/Mobile 뷰와 7명 담당자별 뷰를 전환합니다.

## 9개 보드

| 드롭다운 옵션 | 담당 | 슬라이드 수 |
|---|---|---|
| 전체 (Web) | 통합뷰 | 57 |
| 전체 (Mobile) | 통합뷰 | 35 |
| 팀장 | Gateway / 인프라 | 7 (시퀀스/아키텍처) |
| @platform-owner | auth + billing + notification + audit | 23 |
| @engagement-owner | community + gamification | 20 |
| @knowledge-owner-1 | note | 11 |
| @knowledge-owner-2 | graph + chunking | 8 |
| @learning-card-owner | card + srs | 12 |
| @learning-ai-owner | ai (FastAPI) | 7 |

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
