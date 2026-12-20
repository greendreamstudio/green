## 🖥️ [초록꿈 왕국 무료 서버 사전 준비] — 폴더 구조 · 필요 파일 목록 설계 메모 (2026-12-21)

> 출처: `Order.txt` — *"우선 폴더 구조와 필요한 파일 목록을 작성하고, 실제 제작은 별도 승인 후 진행한다."*
> **이번 단계에서는 설계 메모만 기록했고, `server-test/` 폴더·Node.js 코드는 만들지 않았어요.** (별도 승인 후 제작)

**기본 원칙**
- 기존 게임 파일(`index.html`·`js/`·`assets/`·`data/`…)과 기능·저장 데이터는 절대 수정·삭제하지 않아요.
- 기존 게임과 완전히 분리된 `server-test/` 폴더에서만 시작해요.
- 실제 게임 데이터와는 연결하지 않아요. 작업 전후 백업을 유지해요.

**제안 폴더 구조 (`server-test/` — 승인 후 생성)**
```
server-test/
  README.md              # 실행·배포 안내
  package.json           # Node.js 20 · express · dotenv · @supabase/supabase-js
  .env.example           # PORT · SUPABASE_URL · SUPABASE_ANON_KEY (값은 비움)
  .gitignore             # node_modules/ · .env
  render.yaml            # Render 무료 웹서비스 설정 예시
  src/
    index.js             # Express 진입점 · GET /health
    config.js            # 환경변수 읽기 (없으면 로컬 기본값)
    routes/
      health.js          # GET /api/health — {"ok":true}
      sample.js          # GET/POST /api/sample — 게임과 무관한 샘플 저장
    lib/
      supabase.js        # Supabase 클라이언트 (환경변수 있을 때만 연결)
      memoryStore.js     # Supabase 없이 도는 인메모리 저장 (로컬 테스트용)
  test/
    smoke.test.js        # node --test 스모크 (/health · /api/sample)
  supabase/
    schema.sql           # 테이블·RLS 예시 (적용은 승인 후)
  docs/
    render-setup.md      # Render 무료 서버 배포 절차 메모
    supabase-setup.md    # Supabase 무료 프로젝트·테이블 설계 메모
```

**Render / Supabase 분리 설계 메모**
- **Render (무료 웹 서비스)**: Node.js 런타임 · Build `npm install` · Start `npm start` · `PORT` 환경변수를 그대로 사용해요. 무료 플랜은 일정 시간 미사용 시 잠들고, 첫 요청에 깨어나며 느릴 수 있어요. 리전은 Singapore(가까운 곳). 비밀키는 Render 대시보드의 Environment에만 넣어요.
- **Supabase (무료 Postgres)**: 프로젝트 1개(무료 500MB) · 테이블 예시 `sample_items(id text pk, value jsonb, updated_at timestamptz default now())`. 서버에서만 `SUPABASE_URL`·`SUPABASE_ANON_KEY`(또는 서버 전용 키)를 환경변수로 읽고, **클라이언트(브라우저)에는 어떤 키도 노출하지 않아요**. 연결 실패·환경변수 없음이면 `memoryStore`로 자동 폴백해 로컬에서도 바로 돌아가게 해요.
- **연결 구도(승인 후)**: 정적 게임 페이지는 그대로 GitHub Pages에 두고, 서버 테스트가 필요할 때만 `https://<render-app>.onrender.com/api/...` 를 골라 부르는 구조. **지금은 게임 어디에서도 이 서버를 부르지 않아요.**

**승인 후 할 일**: ① `server-test/` 생성 → ② `npm install` · 스모크 테스트 → ③ Render에 별도 저장소/서비스 연결 → ④ Supabase 프로젝트·테이블 생성 → ⑤ 실제 게임 데이터 없이 샘플만으로 연결 확인.

---

# 📝 sun/order/ — 주문서 보관함

앞으로 새로 만들 AI 팀 주문서만 이곳에 올립니다. 완료된 주문서는 비우거나 정리해요.

- **담당**: 화백(제미나이) · 톡이 · 클로드 · 지피 등
- **파일 이름**: `YYYY-MM-DD_주문내용_담당.md` (예: `2026-12-21_행성지도_화백.md`)
- **정리 규칙**: 새 주문서가 맨 위에 오도록 날짜별로 올리고, 다 만든 주문서는 지우거나 `sun/backup/`으로 옮겨요.
- 받은 결과물은 `sun/` 아래 알맞은 폴더(그림은 `image/`, 책은 `book/`, 기획은 `plan/` 등)에 넣어요.
