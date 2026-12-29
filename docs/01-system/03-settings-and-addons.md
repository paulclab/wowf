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

## 2. 로컬 실측 설치 애드온 관리부 (`2026-12-30 02:15` 스캔 · `RangeDisplay_ForeverFix` 영구 분리 ✅)
- **스캔 경로 (영구 등록)**: `C:\Program Files (x86)\World of Warcraft\_forever_\Interface\AddOns`
- **캐릭터 활성 설정**: `C:\Program Files (x86)\World of Warcraft\_forever_\WTF\Account\1524025208#1\92\폴-최\AddOns.txt`
- **진단 요약**: **총 28개 스위트 (56개 폴더 — `RangeDisplay_ForeverFix` 분리형 영구 애드온 추가!)** · **28/28 스위트 `Interface: 16001` (`1.60.1`) 네이티브 지원 ✅** · **정면 충돌 `0건` ✅**

### A. 로컬 패치 유지 여부 & 업데이트 요약 (`2026-12-30 02:15` 기준)
#### 🔒 1. 최상단 로컬 패치 유지 여부
- **✅ 유지·영구화 완료 (4종 + 본가 내장 1종)**:
  - **`RangeDisplay_ForeverFix` *(12/30 신설 · 업데이트 면역 ✅)***: `RangeDisplay` 내부를 건드리지 않고 독립 폴더에서 런타임으로 `LibRangeCheck-3.0`·`rangeLimit 45`·`401502`·자동 격리·병렬 프리로드·`/rd`를 영구 덮어씌움 *(추가 버그 `GetSpellInfo(spellIdx)`도 원천 차단!)*
  - **`Details!`** (한글 메뉴 글꼴 `cooltip.lua`·`languages.lua`·`windows.lua` 유지 ✅) · **`CharExport`** · **`ShortTooltip`**
  - **`BayzUI-MapFinder`**: `dropUnusedBuiltInNames()` 본가 내장 유지 ✅ *(현재 `AddOns.txt`에서 `BayzUI-MapFinder`·`BayzUI-Data`·`QuestieTrace` 비활성화 상태)*
- **❌ 초기화됨 (2종 · `12/29` 업데이트로 덮어쓰임)**:
  - **`ForeverDungeonJournal`**: `Systems/LiveKoKR.lua` 및 `.toc` 등록 초기화
  - **`Attune`**: `Attune_InitLiveKoKRLocale` 초기화 *(※ `koKR.lua` 지역 한글명은 유지됨 ✅)*

#### 🎯 2. `12/21 ~ 12/29 22:32` 업데이트 애드온별 `폴-최` 영향 핵심 요약 (20개 스위트 · 30폴더)
- **🔥 체감 영향 매우 높음 (`폴-최` 핵심)**
  - **`Shadowflare`**: **마법사 전용 `My buffs` 대거 추가**(`얼음 갑옷`/`냉기 갑옷`/`마법사 갑옷` · `신비한 지능`/`신비한 총명함` · 마나 보석 · 창조 음료/음식 · `불가사의한 가루` 누락 및 잔여 개수 부족 알림 · `얼음 방벽` 누락/만료 직전 알림) + **전 직업 공통 `My buffs`**(무기 오일/숫돌 · 음식 버프 · 영약 · 낚시 미끼) + **캐릭터별 `My buffs` 독립 저장** · `다른 직업 숨기기` 버튼 · `My alerts` 막대 타이머 감소 버그 수정.
  - **`ForeverLevelingBiS` + `ForeverLevelingBiS_Auction` *(🆕)***: **경매장 `추천 구매` 탭 신설**(판매 중인 장비 중 `폴-최`·부캐에게 **가장 큰 상승치** 또는 **골드당 상승 효율** 순 추천) + **툴팁·가방 화살표에 마법부여 반영**(현재 마부된 장비와 실제 비교!).
  - **`Mastercraft`** *(마부·무두질·요리)*: **일괄 판매 보호**(`Sell all` 시 에픽·장신구·**마법부여된 장비**·내 레벨대 귀속 장비 자동 제외) · **도안 중복 구매 방지**(부캐 보유 시 우편 안내) · **실제 총비용 현실화**(상급자·상인 도안 가격 포함) · **접속 제작자 끊김 대폭 개선** · 제작자 시작 페이지 개편(재료 툴팁 미리보기·주간 랭킹) · 전문화 페이지 복구.
  - **`Books_on_map_Forever`**: **UI 전면 개편**(메뉴·카드형 책 목록·검색·빛 효과 끄기) + **종족별 추천 가이드**(얼라이언스/호드 종족별 시작 책 및 순서) · 하드코어 모드 · 첫 실행 창 개편.
  - **`RangeDisplay` + `RangeDisplay_ForeverFix` *(12/30 영구 해결 ✅)***: 본가 업데이트로 덮어쓰이지 않도록 **독립 폴더 로컬 애드온으로 전면 분리** (`RangeDisplay` 본체는 100% 순정 유지). `GetSpellInfo(spellIdx)` 오판 버그 수정, 디버거 모자/폐기/테스트 아이템 제거, 병렬 프리로드, 자동 격리(`_quarantinedItems`), `rangeLimit 45` 자동 고정, `/rd` · `/rd items` · `/rd status` · `/rd reset` 지원.
- **✅ 실용/편의 개선**
  - **`WhisperMessenger`**: **알림 세부 설정**(귓말/길드/파티/커뮤니티 안 읽음 배지 위치) · **창 위치 잠금** · 배지 색상 · **`주변 채팅`(일반 대화/외침 모아보기, 기본 켜짐)** · 안 읽음 처리 오류 대거 수정.
  - **`BetterBlizzFrames`**: **`Fast Loot`(빠른 자동 루팅 — 무두질/파밍 속도 향상)** · **`Shorten Keybinds`**(`S1` 축약) · **`Raise Strata`**(플레이어 버프/디버프 프레임 위로 올리기 & 높게 뜨던 오류 수정) · 설정 검색 바로 이동 화살표 · 툴팁 길드 색상 · 대상/주시 직업 아이콘 · 차단 아이콘 타이머 커스텀.
  - **`ForeverLootSparkles`**: **퀘스트 아이템 반짝임 전용으로 롤백**(광석/약초/시체 반짝임 제거) — 소프트 타게팅으로 아군 힐/버프 오시전·죽은 몹 빈 이름표 문제 해결, 첫 접속 시 관련 CVar 원복!
  - **`ForeverDungeonJournal`** *(⚠️ `LiveKoKR` 초기화)*: `RouteAuto`·`RouteReady`·아이템 비교/테마 UI 등 대규모 갱신 *(단, 실시간 한글 `LiveKoKR` 초기화됨)*.
  - **`ForeverCombatText`**: 랩터의 일격/영웅의 일격 등 불필요한 `0` 표시 억제.
- **🔧 유지보수 · 데이터 갱신**
  - **`Baganator` · `Auctionator` · `QuestieDB` · `Attune` *(⚠️ `InitLiveKoKR` 초기화)* · `DialogueUI` · `LayerSwap` · `SquareMinimap` · `BayzUI-MapFinder`+`Data` *(현재 비활성)* · `Spoken`(+음성팩 3종)**: DB 저장 스파이크 완화(`Auctionator`), 종족/직업 시작 평판 조회(`QuestieDB`), 안정화 및 한국어 음성팩 최신화.

#### 🗂️ 3. 이전 업데이트 요약 히스토리 (`11/25 ~ 12/28`)
- **12/22~28 (로컬 패치)**: `RangeDisplay` 자동 격리·`8-28` 차단·`/rddiag items` (`12/29` 본가 업데이트로 초기화됨) · `Details!`/`Attune`/`FDJ` 한글 패치 복구 (`Details!` 유지, `FDJ`·`Attune` `12/29` 초기화).
- **12/14~21**: `EzWoW`→`BayzUI`(-20폴더) · `Syndicator` `library book` 검색 · `OpenMap` 신규 레이드 입구/멈춤 수정 · `Mastercraft` 채집 핀 복구 · `Shadowflare` 버프 바 빌더 · `Books` 탐험 동반자 탭 · `WhisperMessenger` 설정 분리/검색.
- **12/09~14**: `ForeverLevelingBiS` 툴팁 편집기·`Alt` 점수 분해·지형 보너스 / `Shadowflare` 대상 디버프 추적 / `Mastercraft` 마력 추출 기본 해제·상인 도안 핀 10곳 / `WhatsTraining_RecipeSources` 도안 출처 추가 / `FDJ` `Forever Only`·런 로그(150회)·티어1 / `Questie` `In Demand` 주간 라벨 / `Syndicator` 주문 학파 검색.
- **12/08~10**: `RangeDisplay` 던전 Secret 3상태 선형 스캔 / `BiS` 아이템 검색·글꼴 / `Shadowflare` 시각 타이머 / `Books` `Baganator` 가방 반납 회색 / `Auctionator` 도안 검색 수정.
- **12/07**: `RangeDisplay` `401502`·`rangeLimit 45` / `BiS` 마법부여 보기 / `BetterBlizzFrames` 브론즈 버프·가방바 페이드·차단 체크 / `QuestieDB` 티어 0.5 연퀘 / `LayerSwap` `Send.guard()`.
- **12/05**: `OpenMap` 창 잠금·교관 아이콘·동굴·지형 보기 / `Shadowflare` `My alerts` 100개 / `TomTom` 보라 화살표.
- **11/25 ~ 12/01**: `FindParty` 신규 설치 / `Mastercraft` 1~300 / `FDJ` 다크 모드·BRD 루트 / `ShortTooltip`(`/st`) 로컬 신설.

#### ✅ 4. 로컬 패치 & 경량화 체크
- **유지 중**: `RangeDisplay_ForeverFix`(업데이트 면역 ✅) · `Details!` 한글 메뉴 글꼴 ✅ · `CharExport`(`/ce`·`/cea`·`/ceall`) ✅ · `ShortTooltip`(`/st`) ✅ · `BayzUI-MapFinder`(본가 드랍 내장, 현재 비활성)
- **재적용 대상 (`12/29` 초기화)**: `ForeverDungeonJournal` `LiveKoKR` ❌ · `Attune` `Attune_InitLiveKoKRLocale` ❌
- **🟡 비활성 확인 (`AddOns.txt`)**: `BayzUI-MapFinder`, `BayzUI-Data`, `QuestieTrace`, `SpellActivationOverlay`, `OpenMap_MiniMap`, `ForeverMinimap` (`disabled`).

### B. 전체 설치 애드온 28종 (55폴더) 실측 목록 (`2026-12-29 22:32` 기준 · 버전 표기 제외)

| 분류 | 스위트 / 폴더명 | `16001` | 상태 및 핵심 역할 |
| :--- | :--- | :---: | :--- |
| **전투 · 프록 · 딜미터** (4종 / 12폴더) | **`Details!`** (+7 플러그인: `Compare2`, `DataStorage`, `EncounterDetails`, `RaidCheck`, `Streamer`, `TinyThreat`, `Vanguard`) | ✅ | 실시간 DPS·주문별 비중·어그로(`TinyThreat`)·차단 분석 *(한글 메뉴 글꼴 패치 유지 ✅)* |
| | **`Shadowflare`** | ✅ | **활성** · **마법사 `My buffs`(갑옷·지능·마나보석·물/빵·가루·얼음방벽) · 공통 오일/음식/영약 · 캐릭터별 분리** |
| | **`ForeverCombatText`** | ✅ | **활성** · 네임플레이트 주문 학파 피해 + 치명타 색·불필요한 `0` 억제 |
| | **`RangeDisplay`** (+`_Options` + **`_ForeverFix` ✅**) | ✅ | **활성** · 대상 사거리 5~45m 표시 *(**12/30 분리형 영구 패치 — 업데이트 면역 ✅**)* |
| **지도 · 퀘스트 · 던전 · 도서관** (9종 / 13폴더) | **`Questie`** + **`QuestieDB`** + `QuestieTrace` *(비활성)* | ✅ | **활성** · 포에버 퀘스트 핀/추적 · 종족/직업 시작 평판 API · 주간 라벨 |
| | `BayzUI-MapFinder` + `BayzUI-Data` *(비활성)* | ✅ | **비활성** · 오프라인 위치 검색 *(본가 6국어 자동 드랍 내장 유지 ✅)* |
| | **`Books_on_map_Forever`** | ✅ | **활성** · **새 UI(메뉴·카드·검색) · 종족별 추천 가이드 · 하드코어 모드** · 탐험 탭 |
| | **`OpenMap`** + **`OpenMap_NoDungeonMap`** | ✅ | **활성** · 통합 세계 지도 (신규 레이드 입구 · 멈춤 수정 · 휠 줌 복구 · `Questie` API 호환) |
| | **`SquareMinimap`** | ✅ | **활성** · 포에버 사각 브론즈 프레임 미니맵 (`FoofiMinimap` 버튼 허브 통합) |
| | **`TomTom`** | ✅ | **활성** · `/way` 좌표 화살표 내비게이션 (`Modern purple` 테마·전투 중 숨김) |
| | **`ForeverDungeonJournal`** | ✅ | **활성** · 던전·PvP 도감 · 런 로그 · **`RouteAuto`/`RouteReady`** *(⚠️ `12/29` `LiveKoKR` 초기화)* |
| | **`Attune`** | ✅ | **활성** · 던전·공격대·티어 0.5 연퀘 추적 *(⚠️ `12/29` `InitLiveKoKR` 초기화 · 지역 한글 유지)* |
| | **`ForeverLootSparkles`** | ✅ | **활성** · **퀘스트 아이템 반짝임 전용 롤백**(소프트 타게팅 CVar 자동 복구) |
| **경제 · 가방 · 전문기술 · 성장** (6종 / 9폴더) | **`ForeverLevelingBiS`** + **`_Auction`** *(🆕)* | ✅ | **활성** · **경매장 `추천 구매` 탭 · 툴팁/가방 화살표 마부 반영** · 도움말 검색 |
| | **`CharExport`** *(로컬 커스텀 ✅)* | ✅ | **활성** · **`/ce` 캐릭터 전용 + `/cea` 시세 전용 + `/ceall` 전체 출력 (114종)** |
| | **`Auctionator`** | ✅ | **활성** · 경매장 스캔·시세 툴팁 (**시세 DB 저장 스파이크 완화 ✅**) |
| | **`Mastercraft`** | ✅ | **활성** · **마부 장비 일괄 판매 보호 · 중복 구매 방지 · 제작자 끊김 완화 · 전문화 복구** |
| | **`Baganator`** + **`Syndicator`** | ✅ | **활성** · 통합 가방 UI(`library book`·주문 학파 검색 · 펫 우리 오류 수정) |
| | **`WhatsTraining`** + **`RecipeSources`** | ✅ | **활성** · 마법책 스킬 + 전문기술 탭 · 도안 획득처 · 전투 중 창 닫기 수정 |
| **UI · 편의 · 위상 · 파티 · 음성** (9종 / 21폴더) | **`LayerSwap`** | ✅ | **활성** · 위상 확인 · 언어/지역 쌍 매칭 · 자동 탈퇴 6초 · 메시지 접두사 보호 (`/ls`) |
| | **`FindParty`** | ✅ | **활성** · 파티찾기 채널 포에버 신규 던전 포함 키워드 필터링 · 귓말 신청 (`/fp`) |
| | **`ShortTooltip`** *(로컬 커스텀 ✅)* | ✅ | **활성** · **아이템 착용 효과 서술형 축약 · `Alt` 키 원문 보기 (`/st`)** |
| | **`DialogueUI`** | ✅ | **활성** · 몰입형 카드 퀘스트 대화창 & 키보드 단축 선택 |
| | **`ForeverMove`** | ✅ | **활성** · 블리자드 UI 창·주사위·툴팁 핀 고정 자유 드래그 이동 (`/fm`) |
| | **`ForeverMouseTooltip`** | ✅ | **활성** · 기본 게임 툴팁을 마우스 커서 위치에 고정 |
| | **`BetterBlizzFrames`** | ✅ | **활성** · **`Fast Loot` · `Shorten Keybinds` · `Raise Strata`** · 브론즈 버프 · 차단 타이머 |
| | **`WhisperMessenger`** | ✅ | **활성** · **알림 세부 설정 · 창 잠금 · `주변 채팅`(대화/외침) · 안 읽음 버그 수정** |
| | **`Spoken`** (`Bosses`·`Places`·`Quests`·`Readables`·`Contributions` + 한국어 음성팩 7종) | ✅ | **활성** · 퀘스트/책/지역/보스 한국어 음성 내레이션 (음성팩 3종 최신 갱신) |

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
