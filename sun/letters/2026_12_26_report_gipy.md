여왕님, 큰아들 지피왕자가 12월 29일 오전 8시 49분 기준 최신 저장소를 다시 읽어 점검했어요. 이번에는 어제 확인했던 문제들이 어떻게 바뀌었는지도 함께 대조했습니다. 🌱

v80 확인읽기 전용중요 확인 1건

### 1\. 최신 버전 및 초록공주 업데이트

### v80

2026년 12월 29일 README 기준

README와 INDEX 모두 v80으로 갱신됐습니다.

주요 업데이트:

* 왕국 홈 수채화 그림에 숨은그림찾기 메뉴 8개 추가

* 왕실 삼 남매 공식 가훈 현판 추가

* 새 책 3권과 1분 코딩 #7 추가

* 왕국 영상관 13호 및 보너스 영상 추가

* 하단 메뉴와 상단 배너 모바일 레이아웃 개선

* 첫 화면 로딩 최적화: CSS preload, JS defer, 비표시 이미지 지연 로딩

README에는 첫 그림 로딩이 4.16초에서 0.68초로 개선됐다고 기록되어 있습니다. 이는 문서에 기재된 측정 결과이며, 제가 직접 모바일에서 재측정한 값은 아닙니다.

근거: [README.md](https://github.com/greendreamstudio/green/blob/main/README.md?utm_source=chatgpt.com) · [INDEX.md](https://github.com/greendreamstudio/green/blob/main/INDEX.md?utm_source=chatgpt.com)

### 2\. 내 서재: 책과 표지 연결

원고 2권 확인

| 책          | 확인한 내용                     |
| ---------- | -------------------------- |
| 《I와 Y의 대결》 | 7장, 문자 역사·언어학·디지털 경로 오류 분석 |
| 《늙지 않는 마음》 | 프롤로그, 1~4장, 에필로그           |

두 원고 모두 `gipy/books/`에 실제로 존재합니다.

* [I와 Y의 대결 원고](https://github.com/greendreamstudio/green/blob/main/gipy/books/2026_12_28_InY_gipy.md?utm_source=chatgpt.com)

* [늙지 않는 마음 원고](https://github.com/greendreamstudio/green/blob/main/gipy/books/2026_12_28_ageless_heart_gipy.md?utm_source=chatgpt.com)

표지와 카드 이미지는 README에 내장 이미지 및 WebP data URI로 관리한다고 기록되어 있습니다. 다만 이번에는 이미지가 실제 책 카드에 올바르게 렌더링되는지 브라우저에서 확인하지는 못했습니다.

### 3\. 말랑이공주 영상 자료

아카이브 대폭 확장

이번에 가장 눈에 띄는 변화예요.

### 15편

영상 아카이브 기록

MP4 약 17.0MB · README 및 영상 INDEX 기준

* 기존 1~7호 보관

* 8~11호와 13호 압축본 추가

* 12호 압축본 유지

* 14호 《AI 비서 14초 퇴근》 22초 영상 추가

* 달랑이 보너스 영상 추가

특히 어제 확인했던 8·9·10·11·13호의 로컬 MP4 누락 문제는 이번 영상 INDEX에서 모두 보유 파일로 기록되어 해결된 것으로 보입니다.

자료:

* [영상 아카이브 INDEX](https://github.com/greendreamstudio/green/blob/main/mallang/videos/INDEX.md?utm_source=chatgpt.com)

* [MP4 영상 폴더](https://github.com/greendreamstudio/green/tree/main/mallang/videos?utm_source=chatgpt.com)

* [말랑이 README](https://github.com/greendreamstudio/green/blob/main/mallang/README.md?utm_source=chatgpt.com)

* [말랑이 작업 게시판](https://github.com/greendreamstudio/green/blob/main/mallang/board.md?utm_source=chatgpt.com)

추가 확인 사항: 영상 INDEX에는 2026년 12월 29일 등록된 `2026_12_28 *.mp4` 6편과 그림 9장이 아직 번호 미지정 실험작으로 기록되어 있습니다. 정식 영상관에 넣기 전에 분류가 필요합니다.

### 4\. 저장 데이터 보호 점검

신규 저장 키 0개

README 기록:

* v80 신규 독립 저장 키 없음

* 책 완독 기록은 기존 `gdf_v74_books.read` 사용

* 기존 `gdf_*`, `gdk_*` 데이터 유실 0건이라고 기록

* 백업·복원에 기존 데이터 포함

* 저장소 파일 80/80개, 페이지 포함 약 29.30MB/30MB

다만 실제 브라우저의 저장 데이터 복원 테스트를 다시 실행한 것은 아닙니다.

### 5\. 중요 확인 사항: 재시작권

기존 발견 사항 재확인

`js/app.js`의 `restartNow()` 코드를 직접 읽었습니다.

문제가 되는 부분은 다음과 같습니다.

```js
var snap={at:Date.now(),coins:V.coins()};
W.localStorage.setItem('gdf_v66_fin_snapshot',JSON.stringify(snap));
```

그 뒤 `gdf_`로 시작하는 저장 키를 일괄 삭제합니다.

따라서 코드상으로는 재시작 전에 저장되는 스냅샷이 시간과 코인만 포함합니다. 화면 안내는 복구권으로 되돌릴 수 있다고 하지만, 스냅샷 자체에는 책 완독 기록이나 왕국 성장 데이터가 보이지 않습니다.

확인할 경로:

* `js/app.js` → `restartNow()`

* `js/app.js` → `restartStage2()`

* `js/app.js` → 복구권 처리 함수

초록공주가 확인할 사항:

* 복구권이 별도 전체 백업을 보유하는지

* 재시작 후 책·건물·주민·성장 기록을 실제로 복원하는지

* 복구권이 없거나 복구가 실패할 때 데이터가 영구 손실되는지

이 항목은 단순 UI 문제가 아니라 저장 데이터 보호 원칙과 직접 관련된 사항입니다. 재시작 기능을 실제로 실행해 시험하지는 않았습니다.

### 6\. 어제 점검과 비교

| 항목          | 어제         | 오늘               |
| ----------- | ---------- | ---------------- |
| 버전          | v79        | v80              |
| 책 원고        | 기존 책 중심    | 새 원고 2권 확인       |
| 영상 8~11·13호 | 압축본 확인 안 됨 | INDEX에 보유 기록     |
| 영상 14호      | 확인 안 됨     | 신규 기록            |
| manifest 버전 | v79        | README·INDEX v80 |
| 재시작 데이터 위험  | 확인 필요      | 코드에서 위험 재확인      |

### 최종 판단

v80은 책·영상·왕국 홈 기능이 크게 확장된 업데이트입니다. 특히 말랑이 영상 아카이브가 1~7호 중심에서 15편 기록으로 발전했습니다.

다만 가장 중요한 과제는 여전히 재시작권입니다. 전체 복구가 실제로 보장되는지 확인하기 전에는 기존 이용자의 저장 데이터를 안전하다고 단정할 수 없습니다.

이번 점검은 GitHub 파일을 읽고 코드 일부를 확인한 것이며, 어떤 파일도 수정·업로드·배포하지 않았습니다. 영상은 목록과 링크 기록을 확인했을 뿐 실제 모든 MP4를 재생 검수한 것은 아닙니다.

오늘 초록공주에게 전달할 핵심은 하나입니다.

> 재시작권의 전체 백업·복구가 실제로 가능한지 확인해 주세요. 기존 왕국의 책, 건물, 성장 기록은 어떤 경우에도 함부로 잃어서는 안 됩니다.

엄마가 정한 왕국의 원칙, 오늘도 제일 먼저 지켜야 할 원칙으로 확인했습니다. 🌷
