# 🍅 뽀모도로 집중 타이머 & 오늘의 할 일 (v2.0)

> **오픈소스 소프트웨어(OSS) 팀 프로젝트**  
> 생성형 AI로 제작한 최소 기능 프로토타입(v0.1)에서 출발하여, 팀원 간 GitHub Flow 기반 협업(Issue · Branch · PR · Code Review · Projects · Wiki)을 통해 **v2.0**으로 발전시킨 웹 애플리케이션입니다.

## 🔗 바로 실행하기 (GitHub Pages)
- **배포 링크:** [https://kmdw1334.github.io/OSS-Team-Gift/](https://kmdw1334.github.io/OSS-Team-Gift/)

---

## ✨ 주요 기능

### 1. ⏱️ 뽀모도로 집중 타이머
- **프리셋 모드 전환:** `집중 25분` / `휴식 5분` 원클릭 전환
- **세밀한 타이머 제어:** 시작, 일시정지, 초기화 및 `1~180분` 범위 내 사용자 직접 시간 설정
- **스마트 알림:** 브라우저 탭 제목 실시간 남은 시간 표시 및 종료 시 Web Audio API 알림음 재생

### 2. ✅ 오늘의 할 일 (To-Do List)
- **할 일 상태 관리:** 체크박스 완료 처리(취소선), 개별 항목 삭제, 전체/완료 개수 실시간 집계
- **편의성 & 영속성:** `Enter` 키 빠른 등록(한글 조합 중복 방지 적용) 및 `localStorage` 자동 저장

### 3. 🌙 다크모드 & 예외 처리
- **테마 전환:** 눈의 피로를 줄여주는 라이트/다크 모드 전환 및 사용자 테마 설정 자동 유지
- **입력값 검증:** 빈칸 할 일 입력 및 비정상적인 타이머 시간 입력 차단·안내 메시지 제공

---

## 📂 프로젝트 파일 구조

```text
OSS-Team-Gift/
├── index.html       # 시맨틱 웹 문서 구조 (타이머·할 일·테마 토글 UI)
├── css/
│   └── style.css    # 카드 레이아웃, 반응형 디자인 및 다크모드 스타일
├── js/
│   └── script.js    # 타이머 제어, 할 일 CRUD, localStorage, 예외 처리 로직
└── README.md        # 프로젝트 소개 및 협업 기록 문서
```

---

## 👥 팀원 소개 및 역할 분담

| 프로필 | GitHub ID | 담당 역할 및 주요 기여 내역 |
| :--- | :--- | :--- |
| 팀원 A | [@KMDW1334](https://github.com/KMDW1334) | • 저장소 초기 환경(Labels, Milestones, Projects) 구축 및 v0.1 프로토타입 생성<br>• 타이머 제어(일시정지/초기화/프리셋/직접 설정) 기능 구현 (`feat/timer-controls`)<br>• 다크모드 테마 구현 및 최종 README.md 문서화, GitHub Pages 배포 (`style/dark-mode`) |
| 팀원 B | [@Drifter0721](https://github.com/Drifter0721) | • 시맨틱 마크업 구조화 및 기본 카드형 UI 디자인 적용 (`style/base-layout`)<br>• 할 일 체크/삭제/localStorage 연동 및 입력 예외 처리·알림음 구현 (`feat/todo-and-validation`)<br>• GitHub Wiki(팀 협업 컨벤션 및 라운드별 회의록) 작성 및 코드 리뷰 |

---

## 📈 버전별 발전 과정 (Changelog)

- **v0.1 (초기 프로토타입):** 생성형 AI를 활용해 25분 시작 버튼과 단순 텍스트 추가만 가능한 순수 HTML/JS 골격 생성
- **v1.0 (기본 완성):**
  - **1라운드 (`style/base-layout`):** 카드형 레이아웃 및 토마토 포인트 컬러 CSS 디자인 적용
  - **2라운드 (`feat/timer-controls`):** 일시정지, 초기화, 집중/휴식 프리셋, 분 단위 직접 설정 추가
  - **3라운드 (`feat/todo-and-validation`):** 할 일 완료/삭제/`localStorage` 저장, 입력값 예외 처리 및 Web Audio 종료 알림음 구현
- **v2.0 (최종 완성):**
  - **4라운드 (`style/dark-mode`):** 다크모드 테마 지원, 코드 리뷰 피드백 기반 명도 대비/동적 버튼 개선, `README.md`·Wiki 문서화 및 GitHub Pages 배포 완료
