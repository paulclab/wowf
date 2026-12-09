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

## 2. 로컬 실측 설치 애드온 관리부 (`2026-12-08 21:34` 스캔 · 로컬 패치 전면 복구 ✅)
- **스캔 경로 (영구 등록)**: `C:\Program Files (x86)\World of Warcraft\_forever_\Interface\AddOns`
- **캐릭터 활성 설정**: `C:\Program Files (x86)\World of Warcraft\_forever_\WTF\Account\1524025208#1\92\폴-최\AddOns.txt`
- **진단 요약**: **총 28개 스위트 (73개 폴더)** · **27/28 스위트 `Interface: 16001` (`1.60.1`) 네이티브 지원 ✅** (`Details!`도 `Details_Camelot.toc` `16001` 지원 · `BetterBlizzFrames`만 `120107`) · **정면 충돌 `0건` ✅**

### A. 로컬 패치 유지 여부 & 업데이트 요약 (`2026-12-08 21:34` 기준)
#### 🔒 1. 최상단 로컬 패치 유지 여부
- **✅ 유지 / 개선 (5종)**: **`RangeDisplay`** (`12/10 00:03` 인던 3상태 스캔·`safeBool` 가드·주문 우선 배치 추가 ✅) · **`Attune`** (`LiveKoKR`) · **`EzWoW-MapFinder`** · `CharExport` · `ShortTooltip`
- **❌ 초기화됨 (`12/09 22:19` 업데이트)**: `ForeverDungeonJournal` (`LiveKoKR`) · `Details!` 한글 메뉴 글꼴 *(원할 시 재적용 가능)*

#### 🎯 2. `12/10` `RangeDisplay` 인던 오작동 해결 & `12/08` 업데이트 요약
- **`RangeDisplay`** *(긴급 패치 ✅ `12/10 00:03`)*:
  - **원인**: 크롤도크 보루 등 던전 인스턴스/전투 중 `C_Item.IsItemInRange`가 Secret Value(`nil`)나 대상 제한 `false`를 반환할 때 기존 이진 탐색(`getRangeWithCheckerList`)이 `nil`을 무조건 사거리 밖(`false`)으로 오인해 `20·30·35m` 마법사 주문 구간까지 통째로 날리던 문제.
  - **해결**: ① `checkers_Spell`/`Item`/`Interact`를 엄격한 3상태(`true`/`false`/`nil`)로 분리해 Secret/`nil`은 건너뛰고 가장 가까운 `true`와 그 아래 최대 `false`를 스캔하는 **3상태 선형 스캔**으로 교체, ② `getRange`·`InCombatLockdownRestriction`에 `safeBool` 가드 추가, ③ `HarmSpells.MAGE`에서 실전 주문(`2136`/`400574`/`133`/`401502`)을 마법봉 `Shoot`(`5019`)보다 앞순위로 배치.
- **`ForeverLevelingBiS`** *(높은 영향 ⭐)*: 최고 장비 탭 **아이템 검색**(이름·세트·던전·보스·퀘스트 즉시 검색 — `울다만`·`줄파락`·`마라우돈` 득템 조회 유용) + **사용자 글꼴** 선택 추가 *(60레벨 `Lock Mode`는 만렙 후 활용)*.
- **`Shadowflare`** *(높은 영향 ⭐)*: **`Visual timer`(시각 타이머)** 신설(모래시계·게이지·축소 형태로 `신비한 정신 집중`/`화살 탄막`/`내 알림` 남은 시간 소진 표시) + 프록 중복 시 `0` 오표시 버그 수정.
- **`Books_on_map_Forever`** *(높은 영향 ⭐)*: **`Baganator` 가방 연동**(가방 내 도서관 책 아이콘 표시 + **반납 완료 책 회색 처리**) · **`History` 수집 이력/그래프** · **`Shift+클릭` 채팅 위치 공유** · 신버전 알림(`/bom version off`).
- **`Auctionator`** *(직접 영향 ✅)*: **전문기술 도안 경매장 검색 오프바이원(`off-by-one`) 오류 수정**(`마법부여`/`요리` 도안·재료 검색 정확도 개선) + 일자 키 DB 오류 수정.
- **`Baganator`** *(직접 영향 ✅)*: **우편 전송 확인 폴백** 추가 · 다크 스킨 우측 버튼 여백 & 누락 텍스트 수정 · 현대식 은행 장비 세트 스캔 보정.
- **`Attune`** *(보통 영향 · ✅ `21:34` 한글 패치 복구)*: `검은바위 나락`·`혈투의 전장` 미구현 퀘스트 정리 · 자물쇠 따기 오타·taint 수정 *(검은아귀 반복 퀘스트 제거는 Lv.55+ 대상; `21:34` 로컬 `LiveKoKR` 재적용 완료 ✅)*.
- **`Details!`** *(경미한 영향 · ✅ `21:34` 한글 패치 복구)*: 본가 수정점은 방송용 `Streamer!` 플러그인뿐(평소 미사용 무방)이며, `Details_Camelot.toc` `16001` 포함 · **`21:34` 한글 메뉴 글꼴 패치 재적용 완료 ✅**.
- **`SquareMinimap` · `LayerSwap` · `Spoken koKR`** *(편의/유지보수)*: `SquareMinimap` 미니맵 버튼 허브(`FoofiMinimap`) 통합 · `LayerSwap` 안정화 · `Spoken` 한국어 음성팩 4종(`Gossip`·`Shared`·`Readables` / `Horde`는 얼라이언스이므로 해제 권장).

#### 🗂️ 3. 이전 업데이트 요약 히스토리 (`11/25 ~ 12/07`)
- **12/07**: `RangeDisplay` 적대 아이템 선요청(`RequestLoadItemDataByID`)·`401502`·`rangeLimit 45` 개선 / `ForeverLevelingBiS` 마법부여(`Enchants`) 보기·12월 직업 밸런스 / `BetterBlizzFrames` `Bronze Player Buffs`·`Fade Bags Bar`·차단 초록 체크 / `QuestieDB` 티어 0.5 연퀘·수도원·순찰 경로 보강 / `Mastercraft` `My Ledger` 제거 / `LayerSwap` `Send.guard()` 보안.
- **12/05**: `ForeverDungeonJournal` 던전 위치 점·순차 공유·`LiveKoKR` 패치 / `OpenMap` 창 잠금·클래식 교관 아이콘 복원·`/openmap follow`·동굴·지형 보기 / `Shadowflare` `My alerts` 100개(장신구 67/무기 6) / `TomTom` 보라 화살표.
- **12/01 · 11/29**: `Mastercraft` 1~300 가이드·다국어 경매장 검색 복구 / `ForeverCombatText` 파티 숨김·치명타 색 / `LayerSwap` 침낭 대기·정예 Host 정지 / `ShortTooltip`(`/st`) 로컬 신설.
- **11/25 ~ 11/27**: `EzWoW-MapFinder` 본가 6국어 자동 드랍 도입 / `FindParty`(`/fp`) 신규 설치 / `FDJ` 다크 모드·BRD 루트 / `ForeverMove` 주사위 창 이동·툴팁 핀 고정.

#### ✅ 4. 로컬 패치 & 경량화 체크
- **유지/복구 완료**: `RangeDisplay` ✅ · `ForeverDungeonJournal` (`LiveKoKR`) ✅ · `Details!` 한글 글꼴 (`21:34` 복구 ✅) · `Attune` `LiveKoKR` (`21:34` 복구 ✅) · `EzWoW-MapFinder` ✅ · `CharExport`(`/ce`·`/cea`·`/ceall`) ✅ · `ShortTooltip`(`/st`) ✅
- **🟡 메모리·로딩 경량화 선택 정리 대상**:
   - `EzWoW-Data-Names-*` (`deDE`·`esES`·`frFR`·`ruRU`·`zhCN`·`zhTW` 6종): `koKR`·`enUS` 외 언어팩 비활성화 가능.
   - `SpokenQuestsAudioHorde_koKR`: 얼라이언스(`폴-최`) 전용이므로 비활성화 권장.
   - `QuestieTrace` & `SpokenContributions` & `Details_Streamer`/`Vanguard`: 기여/방송/탱커 전용이라 필요 시 비활성화 가능.

### B. 전체 설치 애드온 28종 (73폴더) 실측 목록 (`2026-12-08 21:34` 기준 · 버전 표기 제외)

| 분류 | 스위트 / 폴더명 | `16001` | 상태 및 핵심 역할 |
| :--- | :--- | :---: | :--- |
| **전투 · 프록 · 딜미터** (4종 / 12폴더) | **`Details!`** (+7 플러그인: `Compare2`, `DataStorage`, `EncounterDetails`, `RaidCheck`, `Streamer`, `TinyThreat`, `Vanguard`) | ✅ | 실시간 DPS·주문별 비중·어그로(`TinyThreat`)·차단 분석 *(한글 메뉴 글꼴 패치 복구 ✅)* |
| | **`Shadowflare`** | ✅ | **활성** · 포에버 프록 알림 · **시각 타이머(모래시계/게이지/축소)** · `My alerts` 100개 · 93종 사운드/TTS |
| | **`ForeverCombatText`** | ✅ | **활성** · 네임플레이트 주문 학파 피해 + 치명타 색·파티 시 숨김 옵션 |
| | **`RangeDisplay`** (+`_Options`) | ✅ | **활성** · 대상 5m~45m 사거리 즉시 표시 *(적대 아이템 선요청·`401502`·`rangeLimit 45` 유지 ✅)* |
| **지도 · 퀘스트 · 던전 · 도서관** (9종 / 33폴더) | **`Questie`** + **`QuestieDB`** + **`QuestieTrace`** | ✅ | **활성** · 포에버 퀘스트 핀/추적 + 티어 0.5 연퀘·수도원·실리더스·순찰 보강 |
| | **`EzWoW-MapFinder`** (+`EzWoW-Data*` 21폴더) | ✅ | **활성** · 오프라인 위치 검색 & 웨이포인트 *(본가 6국어 자동 드랍 유지 ✅)* |
| | **`Books_on_map_Forever`** | ✅ | **활성** · 도서관 책 지도 핀 · **`Baganator` 가방 회색 표시 · 수집 이력 · 채팅 공유** |
| | **`OpenMap`** + **`OpenMap_NoDungeonMap`** | ✅ | **활성** · 통합 세계 지도 (**창 잠금 · 추적 모드 · 동굴 · 교관 12종 · 지형 보기 · 탐험 업적 연동**) |
| | **`SquareMinimap`** | ✅ | **활성** · 포에버 사각 브론즈 프레임 미니맵 (`FoofiMinimap` 버튼 허브 통합) |
| | **`TomTom`** | ✅ | **활성** · `/way` 좌표 화살표 내비게이션 (`Modern purple` 테마 · 전투 중 숨김) |
| | **`ForeverDungeonJournal`** | ✅ | **활성** · 클래식/포에버 던전 도감 (실시간 위치 점 · 층 자동 전환 · 순차 공유 · `LiveKoKR` 유지 ✅) |
| | **`Attune`** | ✅ | **활성** · 던전·공격대·티어 0.5(D2) 연퀘 추적 *(`LiveKoKR` 한글 패치 복구 ✅)* |
| | **`ForeverLootSparkles`** | ✅ | **활성** · 루팅·퀘스트 오브젝트 반짝임 효과 상시 유지 |
| **경제 · 가방 · 전문기술 · 성장** (6종 / 7폴더) | **`ForeverLevelingBiS`** | ✅ | **활성** · **아이템 검색 · 사용자 글꼴 · 마법부여 추천 보기** · 12월 직업 밸런스 · 경매장 BoE 검색 |
| | **`CharExport`** *(로컬 커스텀 ✅)* | ✅ | **활성** · **`/ce` 캐릭터 전용 + `/cea` 시세 전용 + `/ceall` 전체 출력 (114종)** |
| | **`Auctionator`** | ✅ | **활성** · 경매장 스캔·시세 툴팁 (**전문기술 도안 검색 오류 수정 ✅**) |
| | **`Mastercraft`** | ✅ | **활성** · **1~300 동적 체크리스트(가방/은행/우편/부캐) · 미습득 도안 표시 · 실시간 TSM 시세** |
| | **`Baganator`** + **`Syndicator`** | ✅ | **활성** · 통합 가방 UI(`ItemRack`·`Books` 연동 · 우편 폴백) + 계정 재고 추적 |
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
