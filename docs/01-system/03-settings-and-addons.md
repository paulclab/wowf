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

## 2. 로컬 실측 설치 애드온 관리부 (`2026-12-14 22:41` 스캔 · `폴-최` 영향 기준 ✅)
- **스캔 경로 (영구 등록)**: `C:\Program Files (x86)\World of Warcraft\_forever_\Interface\AddOns`
- **캐릭터 활성 설정**: `C:\Program Files (x86)\World of Warcraft\_forever_\WTF\Account\1524025208#1\92\폴-최\AddOns.txt`
- **진단 요약**: **총 28개 스위트 (74개 폴더 — `WhatsTraining_RecipeSources` 1폴더 추가)** · **27/28 스위트 `Interface: 16001` (`1.60.1`) 네이티브 지원 ✅** (`BetterBlizzFrames`만 `120107`) · **정면 충돌 `0건` ✅**

### A. 로컬 패치 유지 여부 & 업데이트 요약 (`2026-12-14 22:41` 기준)
#### 🔒 1. 최상단 로컬 패치 유지 여부
- **✅ 유지됨 (4종)**: **`RangeDisplay`** (`12/10` 인던 Secret/nil 3상태 스캔·`401502`·`rangeLimit 45`) · **`EzWoW-MapFinder`** (본가 6국어 자동 드랍 `12/14` 데이터 갱신 후 유지 ✅) · **`CharExport`** · **`ShortTooltip`**
- **❌ 초기화됨 (3종 · `12/14` 업데이트로 덮어쓰임)**: **`ForeverDungeonJournal`** (`LiveKoKR.lua` 실시간 한글) · **`Details!`** (한글 메뉴 글꼴) · **`Attune`** (`Attune_InitLiveKoKRLocale`·`koKR.lua` 실시간 한국어) *(원할 시 즉시 재적용 가능)*

#### 🎯 2. `12/09 ~ 12/14 22:41` 업데이트 애드온별 `폴-최` 영향 핵심 요약 (15개 스위트 · 58폴더)
- **⭐ 체감 영향 높음**
  - **`ForeverLevelingBiS`**: **툴팁 편집기**(아이템 툴팁 항목별 실시간 미리보기 선택) · **`Alt` 키 장비 점수 세부 표시**(능력치·무기·효과 분해) · **지형/낮·밤 조건 장비 보너스 반영** 및 만렙 레이드 필터/프리셋 추가 *(거래 가능 장비 부캐 향상치 표시 포함)*.
  - **`Shadowflare`**: **`My alerts` 대상 디버프 추적** 추가(화염 취약성·혹한의 추위 등 주문 ID 등록 후 `대상 디버프` 선택 시 남은 시간·중첩 표시, `내 디버프만` 필터 가능) + **전 직업 시전 Lua 오류(`C_Timer.After`) 수정** 및 시각 타이머 잔여 소모 깜빡임 수정.
  - **`Mastercraft`** *(마부·요리 등)*: **마력 추출(`Disenchant`) 기본 체크 해제**(원하는 장비만 선택 추출해 실수 방지) · **세계지도 상인 도안 핀**(최대 10곳, 습득 시 자동 해제) · **재료 총합/내보내기 추적** · 제작자 주문 추적기 및 신규 쿨다운(`Dedicated Study`) 추가.
  - **`WhatsTraining` + `WhatsTraining_RecipeSources` *(🆕 추가)***: 포에버(`Camelot`) 환경에서 직업 스킬 외 **전문기술 탭(`마법부여`·`요리` 등) 및 도안 획득처 DB(`RecipeSources`, 온디맨드 로드 · `<Ctrl+클릭>` 핀 제거)**·모두 배우기 지원.
  - **`ForeverDungeonJournal`** *(⚠️ `LiveKoKR` 초기화)*: **`Forever Only` 필터**, **런 로그(`RunLog` 최대 150회)**, 티어 1 토큰 퀘스트, 처치 도감(`RPGMode`) 및 신규 던전(`크롤도크 보루` 등 5종) 한글명·기본 한국어(`Content_NewDungeons`) 보강. *(단, 크롤도크 등 세부 퀘스트 실시간 한글 패치는 초기화됨)*
- **✅ 실용/편의 개선**
  - **`Questie` + `QuestieDB` + `QuestieTrace`**: `[Forever]` **`In Demand` 퀘스트 주간(`Weekly`) 라벨** 추가 및 포에버 퀘스트 경험치·목표·NPC·오브젝트·아이템·번역 최신화.
  - **`Syndicator` + `Baganator`**: `Syndicator` **주문 학파(`비전`·`화염`·`냉기`) 키워드 검색 지원** + `Baganator` 이벤트 스팸 시 창 열기/닫기 오류 수정.
  - **`WhisperMessenger`**: **`Questie` 추적기 `Shift+클릭` 링크 연동 수정**(귓말 중 클릭 시 귓속말 창에 링크), Battle.net 친구 아이템 등급 색상 정상화, `/w 이름`·`/ginvite` 편의 개선, 화면 모서리 슬라이드·**모두 삭제**·**상대 레벨 표시** 추가.
  - **`Attune`** *(⚠️ `LiveKoKR` 초기화)*: 연퀘 추적 오류 수정 · 길드 완료 뱃지 복원 · **전장 중 스캔 일시정지** 추가.
- **🔧 유지보수 · 데이터 갱신**
  - **`Books_on_map_Forever`**: 게임패드(D-pad) 지원 추가 *(일반 마우스 플레이 시 영향 미미)*.
  - **`Details!`** *(⚠️ 한글 글꼴 초기화)*: 포에버 환경에서 불필요한 `RaidCheck` 로드 중단 및 특성 아이콘 Secret 검증 추가.
  - **`EzWoW-MapFinder` (+21 `EzWoW-Data*`) · `SquareMinimap` · `LayerSwap` · `Spoken` 본체 & 한국어 음성팩 5종**: 오프라인 DB·UI·음성팩 안정화 및 최신화 *(`SpokenQuestsAudioHorde_koKR`은 얼라 전용 시 비활성화 유지 권장)*.

#### 🗂️ 3. 이전 업데이트 요약 히스토리 (`11/25 ~ 12/10`)
- **12/10**: `RangeDisplay` 던전 Secret/`nil` 무시 3상태 선형 스캔 · `safeBool` 가드 · 마법사 주문(`2136`/`400574`/`133`/`401502`) `Shoot` 앞순위 배치.
- **12/08**: `ForeverLevelingBiS` 아이템 검색·사용자 글꼴 / `Shadowflare` 시각 타이머(모래시계/게이지/축소) / `Books_on_map_Forever` `Baganator` 가방 반납 회색 표시·수집 이력 / `Auctionator` 전문기술 도안 검색 오류 수정 / `Baganator` 우편 폴백.
- **12/07**: `RangeDisplay` 적대 아이템 선요청·`401502`·`rangeLimit 45` / `ForeverLevelingBiS` 마법부여(`Enchants`) 보기·12월 밸런스 / `BetterBlizzFrames` 브론즈 버프·가방바 페이드·차단 체크 / `QuestieDB` 티어 0.5 연퀘·수도원·순찰 / `LayerSwap` `Send.guard()`.
- **12/05**: `OpenMap` 창 잠금·클래식 교관 아이콘 복원·`/openmap follow`·동굴·지형 보기 / `Shadowflare` `My alerts` 100개(장신구 67/무기 6) / `TomTom` 보라 화살표.
- **11/25 ~ 12/01**: `EzWoW-MapFinder` 본가 6국어 자동 드랍 / `FindParty` 신규 설치 / `Mastercraft` 1~300·다국어 검색 / `FDJ` 다크 모드·BRD 루트 / `ShortTooltip`(`/st`) 로컬 신설.

#### ✅ 4. 로컬 패치 & 경량화 체크
- **유지 중**: `RangeDisplay` (`12/10` 3상태 스캔 ✅) · `EzWoW-MapFinder` ✅ · `CharExport`(`/ce`·`/cea`·`/ceall`) ✅ · `ShortTooltip`(`/st`) ✅
- **재적용 대상 (`12/14` 초기화)**: `ForeverDungeonJournal` (`LiveKoKR`) ❌ · `Details!` 한글 메뉴 글꼴 ❌ · `Attune` `LiveKoKR` ❌
- **🟡 메모리·로딩 경량화 선택 정리 대상**:
   - `EzWoW-Data-Names-*` (`deDE`·`esES`·`frFR`·`ruRU`·`zhCN`·`zhTW` 6종): `koKR`·`enUS` 외 언어팩 비활성화 가능.
   - `SpokenQuestsAudioHorde_koKR`: 얼라이언스(`폴-최`) 전용이므로 비활성화 권장.
   - `QuestieTrace` & `SpokenContributions` & `Details_Streamer`/`Vanguard`: 기여/방송/탱커 전용이라 필요 시 비활성화 가능.

### B. 전체 설치 애드온 28종 (74폴더) 실측 목록 (`2026-12-14 22:41` 기준 · 버전 표기 제외)

| 분류 | 스위트 / 폴더명 | `16001` | 상태 및 핵심 역할 |
| :--- | :--- | :---: | :--- |
| **전투 · 프록 · 딜미터** (4종 / 12폴더) | **`Details!`** (+7 플러그인: `Compare2`, `DataStorage`, `EncounterDetails`, `RaidCheck`, `Streamer`, `TinyThreat`, `Vanguard`) | ✅ | 실시간 DPS·주문별 비중·어그로(`TinyThreat`)·차단 분석 *(⚠️ `12/14` 업데이트로 한글 패치 초기화)* |
| | **`Shadowflare`** | ✅ | **활성** · 포에버 프록 · **대상 디버프 추적 · 시각 타이머** · `My alerts` 100개 · 93종 사운드/TTS |
| | **`ForeverCombatText`** | ✅ | **활성** · 네임플레이트 주문 학파 피해 + 치명타 색·파티 시 숨김 옵션 |
| | **`RangeDisplay`** (+`_Options`) | ✅ | **활성** · 대상 5m~45m 사거리 표시 *(`12/10` 인던 3상태 스캔·`401502`·`rangeLimit 45` 유지 ✅)* |
| **지도 · 퀘스트 · 던전 · 도서관** (9종 / 33폴더) | **`Questie`** + **`QuestieDB`** + **`QuestieTrace`** | ✅ | **활성** · 포에버 퀘스트 핀/추적 + **`In Demand` 주간 라벨** · DB 최신화 |
| | **`EzWoW-MapFinder`** (+`EzWoW-Data*` 21폴더) | ✅ | **활성** · 오프라인 위치 검색 & 웨이포인트 *(본가 6국어 자동 드랍 유지 ✅)* |
| | **`Books_on_map_Forever`** | ✅ | **활성** · 도서관 책 지도 핀 · `Baganator` 가방 회색 표시 · 수집 이력 · 게임패드 지원 |
| | **`OpenMap`** + **`OpenMap_NoDungeonMap`** | ✅ | **활성** · 통합 세계 지도 (**창 잠금 · 추적 모드 · 동굴 · 교관 12종 · 지형 보기 · 탐험 업적 연동**) |
| | **`SquareMinimap`** | ✅ | **활성** · 포에버 사각 브론즈 프레임 미니맵 (`FoofiMinimap` 버튼 허브 통합) |
| | **`TomTom`** | ✅ | **활성** · `/way` 좌표 화살표 내비게이션 (`Modern purple` 테마 · 전투 중 숨김) |
| | **`ForeverDungeonJournal`** | ✅ | **활성** · **`Forever Only` · 런 로그(150회) · 티어1 · 처치도감** *(⚠️ `12/14` 업데이트로 `LiveKoKR` 초기화)* |
| | **`Attune`** | ✅ | **활성** · 던전·공격대·티어 0.5 연퀘 추적 · 전장 중 스캔 일시정지 *(⚠️ `12/14` 업데이트로 `LiveKoKR` 초기화)* |
| | **`ForeverLootSparkles`** | ✅ | **활성** · 루팅·퀘스트 오브젝트 반짝임 효과 상시 유지 |
| **경제 · 가방 · 전문기술 · 성장** (6종 / 8폴더) | **`ForeverLevelingBiS`** | ✅ | **활성** · **툴팁 편집기 · `Alt` 점수 분해 · 지형 보너스** · 아이템 검색 · 마부 추천 |
| | **`CharExport`** *(로컬 커스텀 ✅)* | ✅ | **활성** · **`/ce` 캐릭터 전용 + `/cea` 시세 전용 + `/ceall` 전체 출력 (114종)** |
| | **`Auctionator`** | ✅ | **활성** · 경매장 스캔·시세 툴팁 (**전문기술 도안 검색 오류 수정 ✅**) |
| | **`Mastercraft`** | ✅ | **활성** · **마력 추출 기본 해제 · 상인 도안 핀 10곳 · 재료 총합/내보내기 · 주문 추적기** |
| | **`Baganator`** + **`Syndicator`** | ✅ | **활성** · 통합 가방 UI(**주문 학파 키워드 검색** · `ItemRack`/`Books` 연동 · 우편 폴백) |
| | **`WhatsTraining`** + **`RecipeSources`** *(🆕)* | ✅ | **활성** · 마법책 레벨별 스킬 + **전문기술 탭 & 도안 획득처(`RecipeSources`)** |
| **UI · 편의 · 위상 · 파티 · 음성** (9종 / 21폴더) | **`LayerSwap`** | ✅ | **활성** · 위상 확인 · 언어/지역 쌍 매칭 · 자동 탈퇴 6초 · 메시지 접두사 보호 (`/ls`) |
| | **`FindParty`** | ✅ | **활성** · 파티찾기 채널 던전·키워드 필터링 · 귓말 신청 (`/fp`) |
| | **`ShortTooltip`** *(로컬 커스텀 ✅)* | ✅ | **활성** · **아이템 착용 효과 서술형 축약 · `Alt` 키 원문 보기 (`/st`)** |
| | **`DialogueUI`** | ✅ | **활성** · 몰입형 카드 퀘스트 대화창 & 키보드 단축 선택 |
| | **`ForeverMove`** | ✅ | **활성** · 블리자드 UI 창·주사위·툴팁 핀 고정 자유 드래그 이동 (`/fm`) |
| | **`ForeverMouseTooltip`** | ✅ | **활성** · 기본 게임 툴팁을 마우스 커서 위치에 고정 |
| | **`BetterBlizzFrames`** | `120107` | 블리자드 기본 프레임 **플레이어 버프 브론즈 · 가방바 페이드 · 차단 녹색 틱**·버프 필터 |
| | **`WhisperMessenger`** | ✅ | **활성** · **Questie 추적기 링크 연동 · 화면 모서리 슬라이드 · 모두 삭제 · 레벨 표시** |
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
