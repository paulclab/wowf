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

## 2. 로컬 실측 설치 애드온 관리부 (`2026-12-07 22:38` 스캔 & 로컬 패치 복구 ✅)
- **스캔 경로 (영구 등록)**: `C:\Program Files (x86)\World of Warcraft\_forever_\Interface\AddOns`
- **캐릭터 활성 설정**: `C:\Program Files (x86)\World of Warcraft\_forever_\WTF\Account\1524025208#1\92\폴-최\AddOns.txt`
- **진단 요약**: **총 28개 스위트 (73개 폴더)** · **26/28 스위트(64/73 폴더) `Interface: 16001` (`1.60.1`) 네이티브 지원 ✅** (`BetterBlizzFrames` · `Details!` 계열 `120107` TOC) · **정면 충돌 `0건` ✅** · **`RangeDisplay` (`12/07` 5m~45m 즉시 캐싱 + `rangeLimit 45`) · `ForeverDungeonJournal` (`LiveKoKR`) · `Details!` 한글 · `Attune` 한글 · `EzWoW` (본가 6국어 자동 드랍) · `CharExport` · `ShortTooltip` 전부 정상 적용 ✅**

### A. 진단 & 최적화 포인트 (`2026-12-07 22:38` 실측 · 버전 표기 생략)
1. **✅ `RangeDisplay` `0~20, 20~30, 30~35` 고착 재발 원인 해결 + `45~100` 숨김 (`12/07 22:38` ✅)**:
   - **재발 원인**: 재접속 등으로 아이템 캐시가 비어 있을 때 `LibRangeCheck-3.0`의 `processItemRequests`가 `FriendItems`를 먼저 처리하면서 1개당 `10초`씩 타임아웃 대기(`RequestLoadItemDataByID` 미호출)하고, **모든 아군·적대 아이템 요청이 끝날 때까지 `self:init(true)`를 한 번도 실행하지 않아** `HarmItems`(`5·10·15·25·40·45`)가 수 분간 빠진 채 마법사 주문(`20·30·35m`)만 표시되던 구조였습니다. 또한 포에버 `냉기화염 화살` 실제 ID(`401502`)·`비전 작렬` 상위 등급(`1239696~7`)이 빠져 있었습니다.
   - **수정 내용**: ① `harmItemRequests` 최우선 처리 + `C_Item.RequestLoadItemDataByID` 명시 호출 + 타임아웃 `1.5초`/갱신 주기 `0.1초` 단축 및 구간별 **즉시 `self:init(true)` 재초기화**, ② `HarmSpells.MAGE`에 포에버 ID `401502`·`1237312`·`1239696`·`1239697` 추가 및 `HarmItems[10]`/`[35]` 실제 아이템 선배치, ③ `RangeDisplay.lua` 기본 `rangeLimit = 45` 설정으로 `45~100m` 구간 자동 숨김.
2. **✅ `12/07` 업데이트 후 로컬 한글 패치 3종 전면 원복 (`ForeverDungeonJournal` · `Details!` · `Attune` ✅)**:
   - **`ForeverDungeonJournal`**: `Systems/LiveKoKR.lua` 신설 및 `ForeverDungeonJournal.toc` 등록 복구 완료 (`QuestieDB`·`C_Map`·`C_QuestLog` 실시간 한국어화).
   - **`Details!`**: `Libs/DF/cooltip.lua` · `Libs/DF/languages.lua` · `core/windows.lua` 한글 메뉴 글꼴 로컬 패치 복구 완료.
   - **`Attune`**: `Locales/koKR.lua` 지역명 보강 + `Attune.lua` `Attune_InitLiveKoKRLocale()` 실시간 한국어 API 조회 복구 완료.
2. **🆕 `12/05 밤 ~ 12/07` 업데이트 11개 스위트 (45폴더 갱신) & `RangeDisplay` 로컬 패치**:
   - **`ForeverLevelingBiS`** (`12/07`): **`마법부여(Enchants)` 보기**(최고 장비에서 현재 레벨 최적 마부 표시) · **탱커 피해량 슬라이더**(`능력치 가중치` 피해 vs 생존 조절) · **`12월 4일 · 7일` 직업 밸런스** 가중치(사냥꾼·도적·곰 드루이드·성기사·암흑 사제·주술사) 반영.
   - **`BetterBlizzFrames`** (`12/07`): **`Extra Bronze Tints: Player Buffs`** · **`Fade Bags Bar`**(마이크로 메뉴에서 분리) · **차단 쿨타임 초록 체크** · 레벨 글꼴 `Keep difficulty colors` · 전장 `Leave Queue` 2클릭 확인 · `Hide Background Texture` 투명도/커스텀 파티·레이드 프레임 수정 · NPC 시전바 직업색·ToT/마나숨김 이름 위치·`Hide Max Level Text` 즉시 반영·VuhDo 파티 시전바 수정 (`120107, 120105` TOC).
   - **`QuestieDB`** (`12/07`): `[Forever]` **티어 0.5(던전 세트 2) 연퀘 수정** · `"The Curse of the Tides"` 제단 · 붉은십자군 `"The Lost Magic of the Runemasters"` · `Silithyst Mound` 스폰 · 잘못된 Tevan Rol 흔적 제거 · 희귀/정예 전체 순찰 경로(`Ghost Howl`·`Defias Drone`·`Narillasanz`·`Morley Bates`·`Magregan Deepshadow`) · 종족 조건 · `Leyline`/`Elemental Convergence` 번역.
   - **`Mastercraft`** (`12/07`): `My Ledger` 제거, 검색에서 텍스처 경로(`|T...|t`) 제외, 안정성 보정.
   - **`LayerSwap`** (`12/07`): 외부 호출이 LayerSwap 애드온 메시지 접두사를 가로채지 못하도록 `Send.guard()` 차단 추가.
   - **`ForeverDungeonJournal` · `Details!` · `ForeverMove` · `SquareMinimap` · `Spoken` 한국어 음성팩 5종(`Places`·`Gossip`·`Horde`·`Shared`·`Readables`)** (`12/07`): 각각 최신 판올림 및 클래식 TOC 보정.
   - **`RangeDisplay`** (`12/07 22:38` 개선 완료 ✅): `LibRangeCheck-3.0.lua` 적대 아이템 선요청 + `RequestLoadItemDataByID` + 구간별 즉시 `init(true)` + 포에버 주문 `401502`/`1239696~7` 보강 + `rangeLimit = 45`로 재접속 직후에도 `0~5m` ~ `40~45m` 전 구간 즉시 표시(`45~100m` 제외).
   - **`OpenMap`** (`12/05 21:55`): **`Lock the map window`**(제목바/모서리 핸들 숨김) · **클래식 교관 아이콘 복원**(`Modern trainer icons` 토글) · 인접 마을 NPC 표시 · `Center on player, keep zoom` 줌 유지 · `"Scale must be > 0"` 및 탐험 업적 밝기·BlizzMove 드래그·퀘스트 상세창·전장 `Report` taint 수정.
   - **`Shadowflare`** (`12/05 21:55`): **`My alerts`** 최대 **100개**(7개 초과 스크롤) · **장신구 67종/무기 6종/버프 주문 ID 알림** 신설(무음·프로필 불러오기·복사 시 사운드 꼬임 수정).
   - **`EzWoW-MapFinder` (+21 `EzWoW-Data*` 폴더)** (`12/05 21:55`): 본체·데이터 일괄 판올림 *(본가 `dropUnusedBuiltInNames` 6국어 자동 드랍 유지 ✅)*.
3. **📦 이전 업데이트 요약 히스토리 (`11/25 ~ 12/05 낮`)**:
   - **12/05 낮**: `ForeverDungeonJournal` 던전 지도 내 위치 점·순차 공유·초기 `LiveKoKR` 패치 / `OpenMap` `/openmap follow`·동굴 지도·교관 12종·지형 보기·귀환석 / `ForeverLevelingBiS` 통합 필터 바·Lv60 고급 필터 / `Mastercraft` 가방·은행·우편·부캐 동적 체크·TSM 실시간 시세 / `Shadowflare` 태세 안내·`Crusader` 알림 / `LayerSwap` 자동탈퇴 6초·언어/지역 매칭 / `Attune` 티어 0.5 연퀘 / `BetterBlizzFrames` 연계 점수·`Show Second Name` / `Questie` 파티 슬라이더·시작템 알림음 / `TomTom` 보라 화살표·전투 숨김.
   - **12/01**: `Mastercraft` 1~300 육성 가이드·낚시·다국어 경매장 검색 복구 / `OpenMap` 전투 중 Action Failed 수정 / `ForeverCombatText` 파티 시 숨김·치명타 색 / `ForeverLevelingBiS` 세트 단위 BiS / `Shadowflare` 93종 사운드·TTS / `LayerSwap` 침낭 대기·정예 Host 정지 / `ShortTooltip`(`/st`) 로컬 신설.
   - **11/29**: `ForeverLevelingBiS` 손별 무기·경매장 BoE 검색 / `OpenMap` `Find a place` 검색창·전장 확대 / `LayerSwap` 위상 전환 후 4분 자동 Host / `Attune` 색약 친화 옵션.
   - **11/27**: `ForeverDungeonJournal` 다크 모드·BRD/그림자송곳니/검은아귀 루트 / `LayerSwap` 자동 탈퇴 선택 해제·패널 위치 저장 / `ForeverMove` 주사위 창 이동·툴팁 핀 고정.
   - **11/26 · 11/25**: `EzWoW-MapFinder` 본가 6국어 자동 드랍 도입 / `FindParty` 신규 설치 / `ForeverLevelingBiS` 편집 모드·다중 위시리스트 / `Questie` 최신순 정렬·연계 자동 완료 / `ForeverDungeonJournal` 수도원 방 이름·울다만 드랍 보정.
4. **✅ 유지 중인 로컬 패치 & 커스텀 애드온**:
   - **`Details!`** *(✅ `12/07` 복구)*: 한글 메뉴 글꼴 로컬 패치(`cooltip.lua`·`languages.lua`·`windows.lua`) 적용 완료.
   - **`ForeverDungeonJournal`** *(✅ `12/07` 복구)*: 로컬 `Systems/LiveKoKR.lua` 실시간 한국어화 패치 및 `.toc` 등록 완료.
   - **`Attune`** *(✅ `12/07` 복구)*: `Locales/koKR.lua` + 실시간 한국어 조회 패치(`Attune_InitLiveKoKRLocale`) 적용 완료.
   - **`RangeDisplay`** *(✅ `12/07` 개선)*: 인던 `issecretvalue` + 적대 아이템 즉시 선요청(`RequestLoadItemDataByID`) + `401502` 냉기화염 화살 + `rangeLimit = 45` 적용 완료.
   - `CharExport`(`/ce`·`/cea`·`/ceall`, 114종) · `ShortTooltip`(`/st`) · `BetterBlizzFrames`(구버전 체크 필요) 정상 유지.
5. **🟡 메모리·로딩 경량화 선택 정리 대상**:
   - `EzWoW-Data-Names-*` (`deDE`·`esES`·`frFR`·`ruRU`·`zhCN`·`zhTW` 6종): `koKR`·`enUS` 외 언어팩은 비활성화해도 정상 작동.
   - `SpokenQuestsAudioHorde_koKR`: 얼라이언스(`폴-최`) 전용 플레이 시 꺼두면 로딩/메모리 절약 가능.
   - `QuestieTrace` & `SpokenContributions`: 개발자 DB 제보/수집용 로거이므로 기여 목적이 아니면 비활성화해도 본 기능 정상 작동.
   - `Details_Streamer` / `Details_Vanguard`: 방송/탱커 전용 플러그인이라 평소 꺼둬도 무방.

### B. 전체 설치 애드온 28종 (73폴더) 실측 목록 (`2026-12-07 22:38` 기준 · 버전 표기 제외)

| 분류 | 스위트 / 폴더명 | `16001` | 상태 및 핵심 역할 |
| :--- | :--- | :---: | :--- |
| **전투 · 프록 · 딜미터** (4종 / 12폴더) | **`Details!`** (+7 플러그인: `Compare2`, `DataStorage`, `EncounterDetails`, `RaidCheck`, `Streamer`, `TinyThreat`, `Vanguard`) | `120107` | 실시간 DPS·주문별 비중·어그로(`TinyThreat`)·차단 분석 *(한글 메뉴 글꼴 패치 복구 ✅)* |
| | **`Shadowflare`** | ✅ | **활성** · 포에버 프록 알림 · **내 알림(장신구 67/무기 6/버프 ID 최대 100개)** · 93종 사운드/TTS |
| | **`ForeverCombatText`** | ✅ | **활성** · 네임플레이트 주문 학파 피해 + 치명타 색·파티 시 숨김 옵션 |
| | **`RangeDisplay`** (+`_Options`) | ✅ | **활성** · 대상 5m~45m 사거리 즉시 표시 *(적대 아이템 선요청·401502·`rangeLimit 45` ✅)* |
| **지도 · 퀘스트 · 던전 · 도서관** (9종 / 33폴더) | **`Questie`** + **`QuestieDB`** + **`QuestieTrace`** | ✅ | **활성** · 포에버 퀘스트 핀/추적 + 티어 0.5 연퀘·수도원·실리더스·순찰 보강 |
| | **`EzWoW-MapFinder`** (+`EzWoW-Data*` 21폴더) | ✅ | **활성** · 오프라인 위치 검색 & 웨이포인트 *(본가 6국어 자동 드랍 유지 ✅)* |
| | **`Books_on_map_Forever`** | ✅ | **활성** · **와우 포에버 도서관 책 월드맵 핀 표시!** |
| | **`OpenMap`** + **`OpenMap_NoDungeonMap`** | ✅ | **활성** · 통합 세계 지도 (**창 잠금 · 추적 모드 · 동굴 · 교관 12종 · 지형 보기 · 탐험 업적 연동**) |
| | **`SquareMinimap`** | ✅ | **활성** · 포에버 사각 브론즈 프레임 미니맵 (`FoofiSettings` 탑재) |
| | **`TomTom`** | ✅ | **활성** · `/way` 좌표 화살표 내비게이션 (`Modern purple` 테마 · 전투 중 숨김) |
| | **`ForeverDungeonJournal`** | ✅ | **활성** · 클래식/포에버 던전 도감 (실시간 위치 점 · 층 자동 전환 · 순차 공유 · `LiveKoKR` 패치 복구 ✅) |
| | **`Attune`** | ✅ | **활성** · 던전·공격대·티어 0.5(D2) 4단계 연퀘 추적 *(`LiveKoKR` 패치 복구 ✅)* |
| | **`ForeverLootSparkles`** | ✅ | **활성** · 루팅·퀘스트 오브젝트 반짝임 효과 상시 유지 |
| **경제 · 가방 · 전문기술 · 성장** (6종 / 7폴더) | **`ForeverLevelingBiS`** | ✅ | **활성** · **부위별 마법부여(Enchants) 추천 보기 · 12월 직업 밸런스 반영 · Lv60 고급 필터 · 경매장 BoE 검색** |
| | **`CharExport`** *(로컬 커스텀 ✅)* | ✅ | **활성** · **`/ce` 캐릭터 전용 + `/cea` 시세 전용 + `/ceall` 전체 출력 (114종)** |
| | **`Auctionator`** | ✅ | **활성** · 경매장 스캔·최저가 출품·시세 툴팁 |
| | **`Mastercraft`** | ✅ | **활성** · **1~300 동적 체크리스트(가방/은행/우편/부캐) · 미습득 도안 표시 · 실시간 TSM 시세** |
| | **`Baganator`** + **`Syndicator`** | ✅ | **활성** · 통합 가방 UI(`ItemRack` 연동) + 계정 재고 추적 |
| | **`WhatsTraining`** | ✅ | **활성** · 마법책에 레벨별 습득 가능 스킬 & 비용 미리보기 |
| **UI · 편의 · 위상 · 파티 · 음성** (9종 / 21폴더) | **`LayerSwap`** | ✅ | **활성** · 위상 확인 · 언어/지역 쌍 매칭 · 자동 탈퇴 6초 · 메시지 접두사 보호 (`/ls`) |
| | **`FindParty`** *(🆕 설치)* | ✅ | **활성** · 파티찾기 채널 던전·키워드 필터링 · 귓말 신청 (`/fp`) |
| | **`ShortTooltip`** *(로컬 커스텀 ✅)* | ✅ | **활성** · **아이템 착용 효과 서술형 축약 · `Alt` 키 원문 보기 (`/st`)** |
| | **`DialogueUI`** | ✅ | **활성** · 몰입형 카드 퀘스트 대화창 & 키보드 단축 선택 |
| | **`ForeverMove`** | ✅ | **활성** · 블리자드 UI 창·주사위·툴팁 핀 고정 자유 드래그 이동 (`/fm`) |
| | **`ForeverMouseTooltip`** | ✅ | **활성** · 기본 게임 툴팁을 마우스 커서 위치에 고정 |
| | **`BetterBlizzFrames`** | `120107` | 블리자드 기본 프레임 **플레이어 버프 브론즈 · 가방바 페이드 · 차단 녹색 틱**·버프 필터 |
| | **`WhisperMessenger`** | ✅ | **활성** · 귓속말 메신저 통합 기록/응답 (오프라인 즉시 표시·컨트롤러 초대 수정) |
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
