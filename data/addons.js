/* WoW Forever Tooltip DB — Installed AddOns (29 entries) */
const ADDON_DB = {
  'addon:Details!': {
    title: 'Details! Damage Meter',
    en: 'by Terciob · CurseForge #61284',
    kind: '전투 · 딜미터',
    quality: 'rare',
    icon: 'inv_misc_pocketwatch_01',
    rows: [['다운로드: ~3억 7,700만+ (CurseForge)', '인기도: 최상위 글로벌 필수'], ['구성: 본체 + 7 플러그인 (Camelot 16001)', '한글패치: ✅ 12/22 복구 완료']],
    desc: '실시간 DPS·HPS, 주문별 피해 비중, TinyThreat 어그로 미터기, 마법 차단 기록 및 보스 페이즈 분석을 제공합니다.',
    note: '✅ 12/22 cooltip·languages·windows 한글 메뉴 글꼴 패치 재적용 완료'
  },
  'addon:Shadowflare': {
    title: 'Shadowflare',
    en: 'by Fistao · CurseForge',
    kind: '전투 · 프록 알림',
    quality: 'spell',
    icon: 'spell_arcane_arcane04',
    rows: [['다운로드: ~5.88만+ (CurseForge)', '인기도: 와우 포에버 특화 인기'], ['기능: 마법사 My buffs · 공통 오일/음식/영약 · 캐릭터별 분리', '조작: 중앙 핸들 드래그·휠']],
    desc: '마법사 전용 My buffs(갑옷·지능·마나보석·물/빵·불가사의한 가루 부족 알림·얼음 방벽), 공통 오일/음식/영약/미끼, 대상 디버프 및 TTS를 지원합니다.',
    note: '⚡ 12/29 마법사 My buffs 신설 · 캐릭터별 독립 저장 · 다른 직업 숨기기 · My alerts 막대 타이머 감소 수정'
  },
  'addon:ForeverCombatText': {
    title: 'Forever Combat Text',
    en: 'by Morpster · CurseForge',
    kind: '전투 · 피해 텍스트',
    quality: 'spell',
    icon: 'spell_fire_fireball02',
    rows: [['다운로드: CurseForge 호스팅 (신규)', '인기도: 와우 포에버 전용'], ['기능: 학파 색 · 치명타 색 · 파티 시 끄기', '유형: 경량 전투 텍스트']],
    desc: '적 이름표 위 학파별 피해 수치, 치명타 커스텀 색상, 파티/공격대 진입 시 자동 끄기(블리자드 기본 폴백), 선택형 Questie NPC 제목을 지원합니다.',
    note: '✨ 비전·화염·냉기 주문 학파 색 구분에 최적화 (Questie NPC 제목·파티 숨김은 기본 꺼짐)'
  },
  'addon:RangeDisplay': {
    title: 'RangeDisplay (+ RangeDisplay_ForeverFix)',
    en: 'by mitch0 · CurseForge #14570 + Local Companion',
    kind: '전투 · 사거리 측정',
    quality: 'rare',
    icon: 'ability_hunter_snipershot',
    rows: [['다운로드: ~400만+ (CurseForge)', '인기도: 장수 원거리 표준'], ['영구 패치: RangeDisplay_ForeverFix ✅', '명령어: /rangedisplay · /rddiag · /rdfix']],
    desc: '대상·주시·마우스오버까지의 예상 거리를 5m 단위(5~45m)로 표시하며, 분리형 로컬 애드온 RangeDisplay_ForeverFix가 본가 업데이트 시에도 모든 포에버 수정을 영구 유지합니다.',
    note: '✅ 12/30 분리형 RangeDisplay_ForeverFix 신설 — CurseForge 업데이트 면역 · GetSpellInfo(spellIdx) 버그 수정 · 병렬 프리로드 · 자동 격리'
  },
  'addon:Questie': {
    title: 'Questie',
    en: 'by Questie Team · CurseForge #334372',
    kind: '퀘스트 · 지도 핀',
    quality: 'rare',
    icon: 'inv_misc_map_01',
    rows: [['다운로드: ~2억 2,900만+ (CurseForge)', '인기도: 클래식·포에버 절대 표준'], ['구성: Questie + DB + Trace', '기능: 하이잘·도서관의 위대한 친구 양 진영 개방']],
    desc: '와우 포에버 전역 퀘스트 위치·목표·경험치를 표시하며, In Demand 주간(Weekly) 라벨, 추적기 호버 하이라이트, 파티 거리/개수 제한을 지원합니다.',
    note: '💡 12/21 하이잘·겔키스 마을·도서관의 위대한 친구 양 진영 개방 · 마그람 얼라 개방 · XP/목표 최신화'
  },
  'addon:BayzUI-MapFinder': {
    title: 'BayzUI - Map Finder (구 EzWoW)',
    en: 'by BayzUI / qqhrqqhr2 · CurseForge #1797865',
    kind: '오프라인 위치 검색',
    quality: 'uncommon',
    icon: 'inv_misc_spyglass_03',
    rows: [['다운로드: CurseForge 호스팅', '인기도: 포에버 통합 DB 지도'], ['구성: 본체 + BayzUI-Data (2폴더 통합!)', '최적화: 6개 외국어 자동 드랍 본가 내장 ✅']],
    desc: '구 EzWoW-MapFinder(22폴더)가 BayzUI(2폴더)로 통합·경량화되었으며, 월드맵에서 몬스터·NPC·오브젝트·퀘스트·아이템 위치를 오프라인 DB로 검색합니다.',
    note: '✅ Core/SharedData.lua에 dropUnusedBuiltInNames() 본가 기본 내장 (-20폴더 경량화)'
  },
  'addon:Books_on_map_Forever': {
    title: 'Books on map (Forever)',
    en: 'by Daeler · CurseForge',
    kind: '도서관 책 수집',
    quality: 'uncommon',
    icon: 'inv_misc_book_09',
    rows: [['다운로드: ~60.4만+ (CurseForge)', '인기도: 포에버 수집 필수 1순위'], ['기능: 새 UI(메뉴·카드·검색) · 종족별 가이드 · 하드코어', '명령어: /bom · /bom intro']],
    desc: '메뉴·카드형 책 목록·검색·효과 끄기가 적용된 새 UI, 얼라/호드 종족별 시작 책 및 순서 가이드, 탐험 동반자 탭 및 하드코어 모드를 지원합니다.',
    note: '📚 12/29 UI 전면 개편 · 종족별 추천 가이드 · 하드코어 모드 추가'
  },
  'addon:OpenMap': {
    title: 'OpenMap',
    en: 'by jigrobbulus · CurseForge #1735937',
    kind: '통합 세계 지도',
    quality: 'uncommon',
    icon: 'inv_misc_map02',
    rows: [['다운로드: CurseForge 호스팅 (오픈소스)', '인기도: 포에버 지도 인기 애드온'], ['기능: 신규 레이드 입구 · 멈춤 수정 · 휠 줌 복구', '연동: OpenMap_NoDungeonMap']],
    desc: '대륙·지역·동굴·전장 지도를 이어붙이고 신규 레이드 입구 핀(하이잘 정상·무덤 지하), 창 잠금, /openmap follow, 전문기술 교관 12종 및 귀환석 버튼을 제공합니다.',
    note: '🗺️ 12/21 지도 열 때 수 초 멈춤 수정(깊은굴 지하철) · Questie 미니맵 아이콘 사라짐 수정 및 다음 버전 API 호환 준비'
  },
  'addon:SquareMinimap': {
    title: 'Square Minimap by Foofi',
    en: 'by Foofi · CurseForge #1749143',
    kind: 'UI · 사각 미니맵',
    quality: 'uncommon',
    icon: 'inv_misc_spyglass_02',
    rows: [['다운로드: CurseForge 호스팅 (포에버 전용)', '인기도: 포에버 UI 커스텀'], ['상태: 단독 구성 (FoofiSettings)', '명령어: /sqm']],
    desc: '와우 포에버의 원형 미니맵을 클래식 브론즈 프레임 사각 미니맵으로 변환하고 애드온 아이콘을 테두리에 정리해 줍니다.',
    note: '✅ 기존 충돌 원인이던 Forever Minimap 제거 후 FoofiSettings 기반으로 안정 동작 중'
  },
  'addon:TomTom': {
    title: 'TomTom',
    en: 'by Cladhaire · CurseForge #18808',
    kind: '좌표 내비게이션',
    quality: 'rare',
    icon: 'ability_spy',
    rows: [['다운로드: ~9,300만+ (CurseForge)', '인기도: 글로벌 표준 내비'], ['명령어: /way X Y', '기능: Modern purple 테마 · 전투 중 숨김']],
    desc: '입력한 좌표나 연동 애드온이 지정한 목표 지점까지 화면 화살표·거리·예상 도착 시간을 안내하며 Modern purple 테마와 전투 중 화살표·좌표창 숨김을 지원합니다.',
    note: '🧭 대시보드 지도/퀘스트 좌표를 /way 로 바로 찍어 이동할 때 활용'
  },
  'addon:ForeverDungeonJournal': {
    title: 'DungeonJournal (Forever)',
    en: 'by Exehn · CurseForge',
    kind: '던전 도감 · 공략',
    quality: 'rare',
    icon: 'inv_misc_book_07',
    rows: [['다운로드: ~2,070만+ (CurseForge)', '인기도: 글로벌 인기 던전 도감'], ['신기능: RouteAuto · RouteReady · 아이템 비교 UI', '한글패치: ❌ 12/29 LiveKoKR 초기화']],
    desc: '클래식·포에버 던전의 실시간 위치 점, Forever Only 필터, 런 로그(최대 150회), RouteAuto/RouteReady 및 신규 던전 한국어 명칭을 지원합니다.',
    note: '⚠️ 12/29 업데이트로 Systems/LiveKoKR.lua 및 .toc 등록 초기화됨 (재적용 권장)'
  },
  'addon:Attune': {
    title: 'Attune',
    en: 'by CixiDelmont · CurseForge',
    kind: '입장 연퀘 추적',
    quality: 'uncommon',
    icon: 'inv_misc_key_14',
    rows: [['다운로드: ~1,480만+ (CurseForge)', '인기도: 클래식 입장 연퀘 표준'], ['기능: 레이드 · 티어 0.5 · 전장 중 스캔 정지', '한글패치: ⚠️ 12/29 InitLiveKoKR 초기화']],
    desc: '오닉시아·화산 심장부·검은날개 둥지와 티어 0.5(D2) 4단계 연퀘 추적, 길드 완료 뱃지 및 전장 중 스캔 일시정지를 지원합니다.',
    note: '⚠️ 12/29 Attune.lua 내 Attune_InitLiveKoKRLocale 초기화됨 (koKR.lua 지역 한글명은 유지)'
  },
  'addon:ForeverLootSparkles': {
    title: 'Forever Loot Sparkles',
    en: 'by Ashtar Senior · CurseForge #1729017',
    kind: '편의 · 루팅 반짝임',
    quality: 'uncommon',
    icon: 'spell_holy_flashheal',
    rows: [['다운로드: ~160만+ (CurseForge)', '인기도: 포에버 편의 필수'], ['동작: 퀘스트 아이템 반짝임 전용 롤백', '수정: 소프트 타게팅 오작동 해소']],
    desc: '퀘스트 아이템 반짝임만 켜 두도록 롤백되었습니다. 광석/약초/시체 반짝임을 제거해 아군 오시전·죽은 몹 빈 이름표 문제를 해소합니다.',
    note: '✨ 12/29 첫 접속 시 기존에 변경됐던 소프트 타게팅 CVar를 이전 값으로 자동 복구'
  },
  'addon:ForeverLevelingBiS': {
    title: 'Forever Leveling BiS',
    en: 'by Thunder / Timearc · CurseForge #1719370',
    kind: '성장 · 장비 BiS',
    quality: 'rare',
    icon: 'inv_chest_cloth_17',
    rows: [['다운로드: ~95.6만+ (CurseForge)', '인기도: 포에버 레벨링 필수'], ['신기능: 경매장 추천 구매 탭 · 마부 반영 비교', '명령어: /bis']],
    desc: '신규 ForeverLevelingBiS_Auction으로 경매장에서 상승치·골드당 효율 순 업그레이드를 추천하며, 툴팁·가방 화살표에 마법부여까지 반영합니다.',
    note: '💡 12/29 경매장 추천 구매 탭(_Auction) 신설 + 툴팁·가방 화살표 마법부여 반영'
  },
  'addon:CharExport': {
    title: 'CharExport (로컬 커스텀)',
    en: 'Local Workspace Addon · Not on CurseForge',
    kind: '로컬 커스텀 · AI 연동',
    quality: 'talent',
    icon: 'inv_scroll_03',
    rows: [['배포 상태: 로컬 전용 (미등록)', '지원: 1.60.1 네이티브'], ['명령어: /ce · /cea · /ceall', '추적: 제작재료 114종']],
    desc: '/ce는 캐릭터 스탯·버프·특성·장비·스킬만, /cea는 114종 제작재료 시세만, /ceall은 캐릭터+시세 전체를 복사창으로 출력합니다.',
    note: '🛠️ /ce(시세 제외) · /cea(114종 시세) · /ceall(전체 통합)'
  },
  'addon:Auctionator': {
    title: 'Auctionator',
    en: 'by plusmouse · CurseForge',
    kind: '경제 · 경매장',
    quality: 'rare',
    icon: 'inv_misc_coin_02',
    rows: [['다운로드: ~2억 1,600만+ (CurseForge)', '인기도: 최상위 경매장 표준'], ['기능: 경매장 스캔·시세 툴팁', '수정: 초기화 오류·DB 저장 타임아웃 방지']],
    desc: '빠른 경매장 전체 스캔, 일괄 판매/언더컷 출품, 쇼핑 리스트 및 아이템 툴팁 시세/상점가 표시를 제공합니다.',
    note: '✅ 12/21 첫 초기화 오류 수정 · 닫기 시 시세 DB 저장으로 타임아웃 방지 · 언더컷 코퍼 표시 수정'
  },
  'addon:Mastercraft': {
    title: 'Mastercraft',
    en: 'by Shadowblade · CurseForge',
    kind: '전문기술 · 수익 분석',
    quality: 'rare',
    icon: 'trade_engraving',
    rows: [['다운로드: ~120만+ (CurseForge)', '인기도: 포에버 전문기술 종합 1순위'], ['기능: 마부 장비 판매 보호 · 중복 방지 · 끊김 완화', '명령어: /mc']],
    desc: '에픽·장신구·마법부여된 장비 일괄 판매 보호, 부캐 보유 도안 중복 구매 방지, 상급자/상인 포함 실제 비용 계산, 제작자 끊김 완화 및 전문화 페이지를 지원합니다.',
    note: '💡 12/29 제작자 시작 페이지 개편(재료 미리보기·주간 랭킹) 및 끊김 완화 반영'
  },
  'addon:Baganator': {
    title: 'Baganator',
    en: 'by plusmouse · CurseForge',
    kind: '통합 가방 UI',
    quality: 'rare',
    icon: 'inv_misc_bag_08',
    rows: [['다운로드: ~4,600만+ (CurseForge)', '인기도: 차세대 통합 가방 대세'], ['연동: Syndicator · ItemRack · Books', '수정: 정렬 시작 슬롯 무시 오류 해결']],
    desc: '모든 가방과 은행을 하나의 깔끔한 창으로 통합하고 카테고리 자동 정렬, 실시간 검색, 포에버 ItemRack 세트 연동 및 Books 도서관 책 표시를 지원합니다.',
    note: '🎒 12/21 정렬 시 시작 무시 슬롯이 깨지던 오타 수정 반영'
  },
  'addon:Syndicator': {
    title: 'Syndicator',
    en: 'by plusmouse · CurseForge',
    kind: '계정 재고 추적 엔진',
    quality: 'uncommon',
    icon: 'inv_box_01',
    rows: [['다운로드: ~3,250만+ (CurseForge)', '인기도: Baganator 필수 동반 애드온'], ['기능: library book · 주문 학파 검색', '연동: Baganator 백엔드']],
    desc: '계정 내 모든 캐릭터의 가방·은행·우편함에 보유한 아이템 수량을 실시간으로 추적해 툴팁과 Baganator 검색에 공급합니다.',
    note: '📦 12/21 마법사 전용 "library book"(도서관 책) 검색 키워드 추가!'
  },
  'addon:WhatsTraining': {
    title: "What's Training?",
    en: 'by Sveng / Fusionpit · CurseForge #324944',
    kind: '마법책 · 스킬 미리보기',
    quality: 'uncommon',
    icon: 'inv_misc_book_11',
    rows: [['다운로드: ~1,100만+ (CurseForge)', '인기도: 클래식 레벨링 필수'], ['구성: 본체 + RecipeSources (도안 출처 DB)', '위치: 마법책(P) 하단 · 전문기술 탭']],
    desc: '마법책(P)에서 향후 배울 직업 스킬·비용은 물론, 포에버 전문기술 탭과 도안 획득처(RecipeSources)·주문/무기 숙련 접기까지 지원합니다.',
    note: '📘 12/21 전투 중 일부 창이 닫히지 않던 오류 수정 · 도안 출처·툴팁 보정'
  },
  'addon:LayerSwap': {
    title: 'LayerSwap',
    en: 'by Adam5288 · CurseForge',
    kind: '유틸 · 위상 전환',
    quality: 'uncommon',
    icon: 'spell_arcane_portaldalaran',
    rows: [['다운로드: CurseForge 호스팅 (인기)', '인기도: 포에버/클래식 위상 필수'], ['명령어: /ls · /ls watch', '기능: 언어/지역 쌍 매칭 · 6초 자동 탈퇴']],
    desc: '언어/지역 쌍 우선 매칭, 포에버 자동 탈퇴 6초 대기, 지역별 10회 Who.CAP 추적, Cozy Sleeping Bag 4분 대기 및 정예/보스전 기준 Host 일시정지를 제공합니다.',
    note: '🌐 조용한 모드 사운드 차단 및 전투/유령 중 초대 자동 거절 지원'
  },
  'addon:FindParty': {
    title: 'FindParty Forever',
    en: 'by 엘나르핌 / thenotfound · CurseForge #1463574',
    kind: '파티 찾기 · 채널 필터',
    quality: 'uncommon',
    icon: 'inv_misc_groupneedmore',
    rows: [['지원: Interface 16001 (koKR)', '명령어: /fp · /findparty'], ['기능: 던전·키워드 필터링', '편의: 원클릭 귓말·광고']],
    desc: '파티찾기 채널 메시지를 던전과 포함/제외 키워드별로 깔끔하게 필터링해 모아 보고, 귓속말 신청 문구와 광고 문구를 원클릭으로 관리합니다.',
    note: '🆕 11/26 신규 설치 · 수도원/울다만 등 인던 파티 모집 검색에 유용'
  },
  'addon:DialogueUI': {
    title: 'Dialogue UI',
    en: 'by Peterodox · CurseForge',
    kind: 'UI · 몰입형 퀘스트창',
    quality: 'rare',
    icon: 'inv_letter_15',
    rows: [['다운로드: ~930만+ (CurseForge)', '인기도: 몰입형 UI 최상위'], ['특징: 카드형 대화 · 단축키', '연동: BiS/음성 UI 지원']],
    desc: 'NPC 대화 및 퀘스트 수락/완료 창을 가독성 높은 모던 카드로 바꾸고, 스페이스바·숫자키 빠른 선택 및 카메라 연출을 지원합니다.',
    note: '📖 퀘스트 스토리 가독성과 진행 속도 대폭 향상'
  },
  'addon:ForeverMove': {
    title: 'ForeverMove',
    en: 'by Ugge Zen · CurseForge #1702949',
    kind: 'UI · 창 이동/저장',
    quality: 'uncommon',
    icon: 'ability_rogue_sprint',
    rows: [['다운로드: ~19.8만+ (CurseForge)', '인기도: 포에버 UI 편의 인기'], ['명령어: /fm', '기능: 창·주사위 이동 · 툴팁 핀']],
    desc: '기본 고정된 블리자드 UI 창과 전리품 주사위 창(GroupLoot)을 자유롭게 드래그해 위치를 저장하고, 툴팁 드래그 시 복사본 핀 고정으로 깜빡임을 방지합니다.',
    note: '🖱️ 커서 아래 특수 프레임도 /fm 명령어로 위치 조절 가능'
  },
  'addon:ForeverMouseTooltip': {
    title: 'Forever Mouse Tooltip',
    en: 'by Ninjaskurk · CurseForge',
    kind: 'UI · 마우스 툴팁',
    quality: 'uncommon',
    icon: 'inv_misc_eye_01',
    rows: [['다운로드: ~1.08만+ (CurseForge)', '인기도: 포에버 전용 유틸'], ['기능: 커서 앵커 · ID 표시', '지원: 1.60.1 네이티브']],
    desc: '화면 우하단 구석에 고정된 게임 툴팁을 마우스 커서 주변에 띄워 시선 이동을 줄이고, 아이템·NPC·주문 ID 표시를 지원합니다.',
    note: '🖱️ 사냥·가방 정리 시 툴팁 가독성 최적화'
  },
  'addon:ShortTooltip': {
    title: 'ShortTooltip (로컬 커스텀)',
    en: 'Local Workspace Addon · Not on CurseForge',
    kind: '로컬 커스텀 · 툴팁 축약',
    quality: 'talent',
    icon: 'inv_scroll_03',
    rows: [['배포 상태: 로컬 전용 (미등록)', '지원: 1.60.1 네이티브'], ['명령어: /st · /st test', '단축키: Alt 원문 보기']],
    desc: '아이템 툴팁의 착용 효과 문구를 제거하고 서술형 스탯을 주문력 +N, 주문치유 +N, 비전공격력 +N 등으로 줄바꿈해 축약 표시합니다.',
    note: '🛠️ 마우스를 올린 상태에서 Alt 키를 누르면 즉시 원문으로 전환 (비교창 지원)'
  },
  'addon:BetterBlizzFrames': {
    title: 'BetterBlizzFrames',
    en: 'by Bodify · CurseForge #940950',
    kind: 'UI · 기본 프레임 확장',
    quality: 'rare',
    icon: 'spell_holy_blessingofstrength',
    rows: [['다운로드: ~970만+ (CurseForge)', '인기도: 기본 프레임 커스텀 1순위'], ['신기능: Fast Loot · Shorten Keybinds · Raise Strata', '지원: Camelot 16001 네이티브 ✅']],
    desc: 'Fast Loot(빠른 자동 루팅), Shorten Keybinds, Raise Strata(플레이어 버프 높게 뜨던 오류 수정), 설정 검색 바로가기, 길드 색 및 차단 타이머 커스텀을 제공합니다.',
    note: '✅ 12/29 Fast Loot·Raise Strata·검색 바로 이동 화살표 추가'
  },
  'addon:WhisperMessenger': {
    title: 'Whisper Messenger',
    en: 'by F0rty_tw0 · CurseForge #1494311',
    kind: '소통 · 귓속말 메신저',
    quality: 'uncommon',
    icon: 'inv_letter_09',
    rows: [['다운로드: ~57.2만+ (CurseForge)', '인기도: 포에버/클래식 메신저 인기'], ['기능: 알림 세부 설정 · 창 잠금 · 주변 채팅', '수정: 안 읽음 처리 버그 대거 해결']],
    desc: '귓말/길드/파티/커뮤니티 안 읽음 배지 위치 세부 설정, 창 위치 잠금, 배지 색상, 주변 채팅(일반 대화/외침 모아보기, 기본 켜짐)을 지원합니다.',
    note: '💬 12/29 안 읽음 상태가 잘못 풀리던 다수 버그 수정 및 주변 채팅 추가'
  },
  'addon:Spoken': {
    title: 'Spoken (한국어 음성팩)',
    en: 'by rustykey · CurseForge',
    kind: '오디오 · 한국어 내레이션',
    quality: 'spell',
    icon: 'inv_misc_horn_01',
    rows: [['다운로드: ~430만+ (CurseForge)', '인기도: AI 음성 더빙 인기 애드온'], ['범위: 퀘스트·책·지역·보스', '명령어: /sp · /sp previous']],
    desc: '퀘스트 대사, NPC 가십, 도서관 책/편지, 지역 및 보스 전승을 한국어 음성으로 읽어주는 통합 내레이션 애드온입니다.',
    note: '🟡 얼라이언스 전용 플레이 시 SpokenQuestsAudioHorde_koKR 팩은 꺼둬도 무방'
  }
};
