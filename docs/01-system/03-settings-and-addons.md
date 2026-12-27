# 03. 인게임 설정법 & 설치 애드온 관리 (`1.60.1`)

## 1. 비전 마법사 필수 인게임 설정법 (`1.60.1` 클라이언트 기준)

### A. `누르고 있어 시전 (Press and Hold Casting)`과 매크로·마법진 관계
- **핵심 제한 (`[✅ 인게임 실측]` + [Blizzard 공식 포럼](https://us.forums.blizzard.com/))**:
  - `설정 -> 전투 -> 누르고 있어 시전`(CVar: `ActionButtonUseKeyHeldSpell`)은 **마법책(P)에서 직접 단축바에 끌어다 놓은 순수 주문(Spell)에만 작동**합니다.
  - **`[nochanneling:신비한 화살]` 같은 조건문이나 `/cast`가 들어간 매크로 버튼에서는 `누르고 있어 시전`이 아예 동작하지 않으므로**, `비전 작렬`을 꾹 눌러 연속 시전하려면 반드시 **마법책 순정 스킬**을 올려야 합니다.
  - 또한 `ActionButtonUseKeyDown 1` (`/console ActionButtonUseKeyDown 1`) 및 기본 행동단축바 사용 여부에 따라 동작 안정성이 달라집니다.
- **지면 광역기(`눈보라`, `불기둥`) 마법진 클릭 시전 희망 시**:
  1. 매크로가 `누르고 있어 시전`에서 제외되는 특성을 이용해 **단순 매크로(`/cast 눈보라`)**로 올렸을 때 마법진이 유지되는지 먼저 확인 (`⚠️ 인게임 확인 필요`).
  2. 그래도 즉시 시전 버그가 나면 **`Grounded` 애드온**을 사용하거나 `/console ActionButtonUseKeyHeldSpell 0`을 테스트하세요.

### B. 전투 가시성 및 시야/조작 추천 설정
| 메뉴 경로 | 설정 항목 | 권장값 | 이유 (비전 마법사 기준) |
| :--- | :--- | :--- | :--- |
| `설정 -> 게임플레이 -> 전투` | **대상의 대상 (Target of Target)** | **켜기** | 파티/던전 사냥 시 몹의 어그로가 탱커에게 있는지 내게 튀었는지 즉시 확인 |
| `설정 -> 게임플레이 -> 전투` | **적 시전바 표시 (이름표)** | **켜기** | 24레벨에 배운 `마법 차단`(Off-GCD)으로 마우스오버 칼차단 수행 |
| `설정 -> 게임플레이 -> 이름 / 이름표` | **아군 NPC 체력바 끄기 (`SoftTargetNameplateInteract 0`)** | **꺼짐 (`Shift+V` + 콘솔 `0`)** | `NPC 이름 표시: 없음`이어도 상인 접근 시 체력바가 뜨면 채팅창에 `/console SoftTargetNameplateInteract 0` 입력 시 즉시 해결 (`[✅ 인게임 실측]`) |
| `설정 -> 게임플레이 -> 인터페이스` | **자동 전리품 획득 (Auto Loot)** | **켜기** | 사냥 후 빠른 루팅 및 **무두질(현재 152)** 연속 채집 속도 단축 |
| `설정 -> 게임플레이 -> 컨트롤` | **시점 최대 거리 (Max Camera Distance)** | **최대** | 30미터 사거리 밖에서 로밍 몹(애드) 조기 파악 |

---

## 2. 로컬 실측 설치 애드온 관리부 (`2026-12-21 20:53` 스캔 · `폴-최` 영향 기준 ✅)
- **스캔 경로 (영구 등록)**: `C:\Program Files (x86)\World of Warcraft\_forever_\Interface\AddOns`
- **캐릭터 활성 설정**: `C:\Program Files (x86)\World of Warcraft\_forever_\WTF\Account\1524025208#1\92\폴-최\AddOns.txt`
- **진단 요약**: **총 28개 스위트 (54개 폴더 — 구 `EzWoW` 22폴더 → `BayzUI` 2폴더 통합으로 `-20폴더` 경량화!)** · **28/28 스위트 `Interface: 16001` (`1.60.1`) 네이티브 지원 ✅** (`BetterBlizzFrames_Camelot.toc` 기준) · **정면 충돌 `0건` ✅**

### A. 로컬 패치 유지 여부 & 업데이트 요약 (`2026-12-27 15:30` `/rddiag` 실측 버그 수정 ✅)
#### 🔒 1. 최상단 로컬 패치 유지 여부
- **✅ 유지·복구 완료 (6종 + 본가 내장 1종 — 전체 정상 ✅)**:
  - **`12/27` 실측 수정 완료 ✅**: **`RangeDisplay`** (`20m` 구간 `Deprecated`/`SoD` 아이템의 가짜 `true`→`15~20` 오표시 차단 · `multiChecker` **`false` 우선** 전환 + `Deprecated` 아이템 9종 제외 + **단조성 이상치 제거**[상위 주문 `false` 또는 상위 2개+ `false` 시 하위 `true` 무시] + 컴팩트 `/rddiag` · `rangeLimit 45` 유지)
  - 기존 유지: **`CharExport`** · **`ShortTooltip`**
  - 본가 내장: **`BayzUI-MapFinder`** (구 `EzWoW-MapFinder` 22폴더 → `BayzUI` 2폴더 통합 교체 · `dropUnusedBuiltInNames()` 본가 기본 내장 ✅)
  - **`12/22` 재적용 완료 ✅**: **`ForeverDungeonJournal`** (`Systems/LiveKoKR.lua` + `.toc`) · **`Details!`** (`cooltip.lua`·`languages.lua`·`windows.lua` 한글 메뉴 글꼴) · **`Attune`** (`koKR.lua` 지역명 + `Attune_InitLiveKoKRLocale`)

#### 🎯 2. `12/14 ~ 12/21` 업데이트 애드온별 `폴-최` 영향 핵심 요약 (15개 스위트 · 31폴더)
- **⭐ 체감 영향 높음**
  - **`Syndicator` + `Baganator`**: `Syndicator`에 마법사 전용 **`"library book"`(도서관 책) 검색 키워드 추가** + `Baganator` 정렬 시작 슬롯 무시 오류 수정.
  - **`OpenMap`**: **신규 레이드 입구 지도 핀**(하이잘 정상 · 무덤 지하 2곳 + 검은아귀 요새 막넴 뒤 3번째 입구 안내) · **지도 열 때 수 초 멈춤 현상 수정**(깊은굴 지하철 등) · 마우스 휠 줌 복구 · 퀘스트 로그 열 때 창 크기 유지 · `Questie` 미니맵 아이콘 사라짐 수정 및 다음 버전 API 호환 준비 *(전투 중/컨트롤러 지도에선 추후 `Questie` 확장 전까지 미표시 가능)*.
  - **`Mastercraft`** *(마부·요리 등)*: **세계지도 채집 포인트 정상 표시 복구**(OpenMap 등 모든 지도 환경) · **노드 반짝임 3단 선택**(끄기 / 전문기술 / +퀘스트 · `ForeverLootSparkles` 보호) · **즐겨찾기 도안 경매장 시세 스캔 포함** · 200+ 제조법 재료 현행화(`Crystal Vial` 등) · 계정 은행 행 분리 · 번역 글꼴 개선.
  - **`Shadowflare`**: **`My alerts` ID 등록 버프 기본 비전투에도 표시**(주문 ID 대신 **받는 버프 ID 입력 안내**) · **버프 바 빌더(`Edit buff bar`) & `Icon only`/`Modern glow` 스타일** · 무기 섹션 `My alerts`로 통합 · 전투 중 `Insight` 무기 마부 표시 수정.
  - **`Books_on_map_Forever`**: **탐험 동반자(`Exploration`) 탭 신설**(미탐험 구역·진행률) · **내장 화살표/거리 가이드** · 지도 위 미탐험 구역 표시 · 전투·인던 중 시스템 메시지 오류 수정.
  - **`BayzUI-MapFinder` + `BayzUI-Data`** *(구 `EzWoW` 대체 · `-20폴더`)*: 오프라인 지도 DB가 22개 폴더에서 2개 폴더로 대폭 경량화되고 미사용 외국어 자동 드랍(`dropUnusedBuiltInNames`) 기본 내장.
- **✅ 실용/편의 개선**
  - **`WhisperMessenger`**: 포에버 호환 불가 오인 수정 · **설정 창 분리** + **설정 검색창** · 외형/위젯 실시간 미리보기 · **새 귓속말 빈 탭 누적/강제 이동 수정** · 빠른 답장 즉시 전송 옵션 · **같은 진영 `Wrong Faction` 오표기 수정** · BNet 아이템 등급 색 미리보기 반영.
  - **`Questie` + `QuestieDB` + `QuestieTrace`**: `[Forever]` **하이잘·겔키스 마을·`도서관의 위대한 친구` 양 진영 개방** · 마그람 켄타우로스 연퀘 얼라 개방 · 퀘스트 XP·목표·달라란 구덩이 지역 분류·번역 최신화.
  - **`ForeverLevelingBiS`**: **도움말 창 검색**(설정 위치 하이라이트) · **PvP 빌드 27종(체력 가중치)·PvP 계급 필터** 추가 *(PvP 미참여 시 영향 적음)*.
  - **`WhatsTraining` + `RecipeSources`**: **전투 중 창이 안 닫히던 오류 수정** · 도안 획득처/툴팁 수정 · 포에버 주문/무기 숙련 섹션 접기 지원.
  - **`Auctionator`**: 경매장 첫 초기화 오류 수정 · **닫을 때 시세 DB 저장(타임아웃 방지)** · 언더컷 코퍼 표시 수정.
- **🔧 유지보수 · 데이터 갱신**
  - **`ForeverDungeonJournal`** *(✅ `12/22` `LiveKoKR` 복구)*: `Content_Verified` 검증 DB 및 신규 던전 기본 한국어 데이터 보강 + 로컬 `Systems/LiveKoKR.lua` 재적용 완료.
  - **`FindParty`**: 포에버 신규 던전(`크롤도크`·`알카즈`·`검은아귀`·`구체자`·`가라앉은`·`달라란`·`영주`·`발굴`·`로데론` 등) 한글 키워드 포함 최신화.
  - **`ForeverMove` · `LayerSwap` · `SquareMinimap` · `Spoken`(+음성팩 4종)**: 안정화 및 음성팩 갱신 *(`SpokenQuestsAudioHorde_koKR`은 얼라 전용 시 비활성화 유지 권장)*.

#### 🗂️ 3. 이전 업데이트 요약 히스토리 (`11/25 ~ 12/14`)
- **12/09~14**: `ForeverLevelingBiS` 툴팁 편집기·`Alt` 점수 분해·지형 보너스 / `Shadowflare` 대상 디버프 추적·`C_Timer.After` 수정 / `Mastercraft` 마력 추출 기본 해제·상인 도안 핀 10곳 / `WhatsTraining_RecipeSources` 도안 출처 추가 / `FDJ` `Forever Only`·런 로그(150회)·티어1·처치도감 / `Questie` `In Demand` 주간 라벨 / `Syndicator` 주문 학파 검색 / `WhisperMessenger` Questie 추적기 링크·모두 삭제·레벨 표시.
- **12/10**: `RangeDisplay` 던전 Secret/`nil` 무시 3상태 선형 스캔 · `safeBool` 가드 · 마법사 주문(`2136`/`400574`/`133`/`401502`) `Shoot` 앞순위 배치.
- **12/08**: `ForeverLevelingBiS` 아이템 검색·사용자 글꼴 / `Shadowflare` 시각 타이머 / `Books_on_map_Forever` `Baganator` 가방 반납 회색 표시·수집 이력 / `Auctionator` 도안 검색 수정 / `Baganator` 우편 폴백.
- **12/07**: `RangeDisplay` `401502`·`rangeLimit 45` / `ForeverLevelingBiS` 마법부여(`Enchants`) 보기 / `BetterBlizzFrames` 브론즈 버프·가방바 페이드·차단 체크 / `QuestieDB` 티어 0.5 연퀘 / `LayerSwap` `Send.guard()`.
- **12/05**: `OpenMap` 창 잠금·클래식 교관 아이콘·`/openmap follow`·동굴·지형 보기 / `Shadowflare` `My alerts` 100개 / `TomTom` 보라 화살표.
- **11/25 ~ 12/01**: `EzWoW-MapFinder` 본가 6국어 자동 드랍 / `FindParty` 신규 설치 / `Mastercraft` 1~300 / `FDJ` 다크 모드·BRD 루트 / `ShortTooltip`(`/st`) 로컬 신설.

#### ✅ 4. 로컬 패치 & 경량화 체크
- **전체 유지·복구 완료 (`12/22` ✅)**: `RangeDisplay` (`12/10` 3상태 스캔 ✅) · `CharExport`(`/ce`·`/cea`·`/ceall`) ✅ · `ShortTooltip`(`/st`) ✅ · `ForeverDungeonJournal` (`LiveKoKR` ✅) · `Details!` 한글 메뉴 글꼴 ✅ · `Attune` `LiveKoKR` ✅
- **본가 내장 완료**: `BayzUI-MapFinder` (`dropUnusedBuiltInNames()` 기본 내장 · `-20폴더` 경량화 ✅)
- **🟡 메모리·로딩 경량화 선택 정리 대상**:
   - `SpokenQuestsAudioHorde_koKR`: 얼라이언스(`폴-최`) 전용이므로 비활성화 권장.
   - `QuestieTrace` & `SpokenContributions` & `Details_Streamer`/`Vanguard`: 기여/방송/탱커 전용이라 필요 시 비활성화 가능.
   - 비활성 유지 확인(`AddOns.txt`): `SpellActivationOverlay`, `OpenMap_MiniMap`, `ForeverMinimap` (`disabled`).

### B. 전체 설치 애드온 28종 (54폴더) 실측 목록 (`2026-12-21 20:53` 기준 · 버전 표기 제외)

| 분류 | 스위트 / 폴더명 | `16001` | 상태 및 핵심 역할 |
| :--- | :--- | :---: | :--- |
| **전투 · 프록 · 딜미터** (4종 / 12폴더) | **`Details!`** (+7 플러그인: `Compare2`, `DataStorage`, `EncounterDetails`, `RaidCheck`, `Streamer`, `TinyThreat`, `Vanguard`) | ✅ | 실시간 DPS·주문별 비중·어그로(`TinyThreat`)·차단 분석 *(`12/22` 한글 메뉴 글꼴 패치 복구 ✅)* |
| | **`Shadowflare`** | ✅ | **활성** · 포에버 프록 · **버프 바 빌더 · 비전투 `My alerts` · 대상 디버프 추적** · 93종 사운드/TTS |
| | **`ForeverCombatText`** | ✅ | **활성** · 네임플레이트 주문 학파 피해 + 치명타 색·파티 시 숨김 옵션 |
| | **`RangeDisplay`** (+`_Options`) | ✅ | **활성** · 대상 5m~45m 사거리 표시 *(`12/27` `/rddiag` 실측 `false` 우선·이상치 제거·컴팩트 `/rddiag` ✅)* |
| **지도 · 퀘스트 · 던전 · 도서관** (9종 / 13폴더) | **`Questie`** + **`QuestieDB`** + **`QuestieTrace`** | ✅ | **활성** · 포에버 퀘스트 핀/추적 + **`도서관의 위대한 친구`/하이잘 양 진영 개방** · 주간 라벨 |
| | **`BayzUI-MapFinder`** (+`BayzUI-Data` · 구 `EzWoW`) | ✅ | **활성** · 오프라인 위치 검색 & 웨이포인트 *(2폴더 통합 경량화 · 6국어 자동 드랍 내장 ✅)* |
| | **`Books_on_map_Forever`** | ✅ | **활성** · 도서관 책 지도 핀 · **탐험 동반자 탭 · 내장 가이드 · 인던 오류 수정** · `Baganator` 연동 |
| | **`OpenMap`** + **`OpenMap_NoDungeonMap`** | ✅ | **활성** · 통합 세계 지도 (**신규 레이드 입구 · 멈춤 수정 · 휠 줌 복구 · `Questie` API 호환**) |
| | **`SquareMinimap`** | ✅ | **활성** · 포에버 사각 브론즈 프레임 미니맵 (`FoofiMinimap` 버튼 허브 통합) |
| | **`TomTom`** | ✅ | **활성** · `/way` 좌표 화살표 내비게이션 (`Modern purple` 테마 · 전투 중 숨김) |
| | **`ForeverDungeonJournal`** | ✅ | **활성** · **`Forever Only` · 런 로그(150회) · 검증 DB** *(`12/22` `LiveKoKR` 복구 ✅)* |
| | **`Attune`** | ✅ | **활성** · 던전·공격대·티어 0.5 연퀘 추적 · 전장 중 스캔 일시정지 *(`12/22` `LiveKoKR` 복구 ✅)* |
| | **`ForeverLootSparkles`** | ✅ | **활성** · 루팅·퀘스트 오브젝트 반짝임 효과 상시 유지 |
| **경제 · 가방 · 전문기술 · 성장** (6종 / 8폴더) | **`ForeverLevelingBiS`** | ✅ | **활성** · **툴팁 편집기 · `Alt` 점수 분해 · 도움말 검색 · PvP 빌드/계급 필터** · 마부 추천 |
| | **`CharExport`** *(로컬 커스텀 ✅)* | ✅ | **활성** · **`/ce` 캐릭터 전용 + `/cea` 시세 전용 + `/ceall` 전체 출력 (114종)** |
| | **`Auctionator`** | ✅ | **활성** · 경매장 스캔·시세 툴팁 (**초기화 오류·닫기 시 저장 타임아웃 수정 ✅**) |
| | **`Mastercraft`** | ✅ | **활성** · **지도 채집 핀 복구 · 반짝임 3단 · 즐겨찾기 시세 스캔 · 마추 기본 해제** · 주문 추적기 |
| | **`Baganator`** + **`Syndicator`** | ✅ | **활성** · 통합 가방 UI(**`library book` · 주문 학파 검색 · 정렬 버그 수정** · `Books` 연동) |
| | **`WhatsTraining`** + **`RecipeSources`** | ✅ | **활성** · 마법책 스킬 + **전문기술 탭 · 도안 획득처 · 전투 중 창 닫기 수정** |
| **UI · 편의 · 위상 · 파티 · 음성** (9종 / 21폴더) | **`LayerSwap`** | ✅ | **활성** · 위상 확인 · 언어/지역 쌍 매칭 · 자동 탈퇴 6초 · 메시지 접두사 보호 (`/ls`) |
| | **`FindParty`** | ✅ | **활성** · 파티찾기 채널 포에버 신규 던전 포함 키워드 필터링 · 귓말 신청 (`/fp`) |
| | **`ShortTooltip`** *(로컬 커스텀 ✅)* | ✅ | **활성** · **아이템 착용 효과 서술형 축약 · `Alt` 키 원문 보기 (`/st`)** |
| | **`DialogueUI`** | ✅ | **활성** · 몰입형 카드 퀘스트 대화창 & 키보드 단축 선택 |
| | **`ForeverMove`** | ✅ | **활성** · 블리자드 UI 창·주사위·툴팁 핀 고정 자유 드래그 이동 (`/fm`) |
| | **`ForeverMouseTooltip`** | ✅ | **활성** · 기본 게임 툴팁을 마우스 커서 위치에 고정 |
| | **`BetterBlizzFrames`** | ✅ | 블리자드 기본 프레임 **플레이어 버프 브론즈 · 가방바 페이드 · 차단 녹색 틱**·버프 필터 (`Camelot` `16001` 네이티브) |
| | **`WhisperMessenger`** | ✅ | **활성** · **설정 창 분리/검색 · 빈 귓말탭 누적 수정 · 같은 진영 오표기 수정** · 추적기 링크 |
| | **`Spoken`** (`Bosses`·`Places`·`Quests`·`Readables`·`Contributions` + 한국어 음성팩 7종) | ✅ | **활성** · 퀘스트/책/지역/보스 한국어 음성 내레이션 (`Horde` 팩은 선택 해제 가능) |

### C. 추가 추천 애드온 (`1.60.1` — 미설치 항목 중심)
- **[Better Spell Power Tooltips](https://www.curseforge.com/wow/addons/better-spell-power-tooltips)**: 현재 비전 주문력(`+164`)과 `비전 작렬` 중첩이 반영된 실시간 예상 피해량을 툴팁에 표시.
- **LFG Bulletin Board** *(선택)*: `FindParty` 외에 영문 채널/던전별 게시판을 별도 탭으로 보고 싶을 때 보완.
- **MinimapButtonButton (또는 HidingBar)**: 미니맵 테두리 애드온 버튼이 많아졌을 때 하나의 드롭다운으로 깔끔하게 정리.
- **Plater Nameplates (선택)**: 30레벨 이후 던전·광역 사냥 시 적 시전바(`마법 차단` 타이밍)와 `변이`·`얼음 회오리` 디버프 잔여 시간을 이름표 위에 크게 표시.

---

## 3. 검증 출처 레지스트리 (Bookmark)
- **한국어 커뮤니티 & 데이터베이스**:
  - [WOWF.IO 한국어 포털](https://wowf.io/ko) / [마법사 매크로](https://wowf.io/ko/macros/mage) / [마법봉 선딜레이 뉴스](https://wowf.io/ko/news/auto-shot-wand-cast-bug)
  - [와우 인벤 포에버 게시판 (6567)](https://www.inven.co.kr/board/wow/6567) / [포에버 마법부여 공략](https://www.inven.co.kr/board/wow/6567/13897)
  - [와우 인벤 포에버 정보/핫픽스 게시판 (1896)](https://www.inven.co.kr/board/wow/1896)
  - `forg.gg` (`https://forg.gg/forever/dungeons`)
- **영문 공식 포럼 & 전문 데이터베이스**:
  - [Icy Veins WoW Forever Spell DB - Arcane Blast (#400574)](https://db.icy-veins.com/wow-forever/spells/400574) / [Shoot (#5019)](https://db.icy-veins.com/wow-forever/spells/5019)
  - [ConquestCapped Enchanting Guide](https://conquestcapped.com/guides/wow-forever/wow-forever-enchanting/) / [Mage Abilities](https://conquestcapped.com/guides/wow-forever/wow-forever-mage-abilities/)
  - [ForeverGuide Enchanting](https://foreverguide.net/professions/enchanting/)
  - [Zockify Enchanting Recipes](https://www.zockify.com/forever/professions/enchanting/recipes/) / [Mage Macros](https://www.zockify.com/forever/mage/macros/)
  - [Method WoW Forever Enchants](https://www.method.gg/wow-forever/all-enchanting-recipes-and-best-enchants-in-wow-forever)
  - [BlizzardWatch Every New Enchant](https://blizzardwatch.com/2026/09/21/every-new-enchant-world-warcraft-forever/)
  - [StillSixty Enchanting Scrolls](https://www.stillsixty.com/guides/enchanting-scrolls)
