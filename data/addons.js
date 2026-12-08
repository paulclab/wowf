/* WoW Forever Tooltip DB — Installed AddOns (29 entries) */
const ADDON_DB = {
  'addon:Details!': {
    title: 'Details! Damage Meter',
    en: 'by Terciob · CurseForge #61284',
    kind: '전투 · 딜미터',
    quality: 'rare',
    icon: 'inv_misc_pocketwatch_01',
    rows: [['다운로드: ~3억 7,700만+ (CurseForge)', '인기도: 최상위 글로벌 필수'], ['구성: 본체 + 7 플러그인 (Camelot 16001)', '한글패치: ✅ 메뉴 글꼴 로컬 패치 복구']],
    desc: '실시간 DPS·HPS, 주문별 피해 비중, TinyThreat 어그로 미터기, 마법 차단 기록 및 보스 페이즈 분석을 제공합니다.',
    note: '✅ 12/08 21:34 업데이트 후 한글 메뉴 글꼴 로컬 패치(cooltip·languages·windows) 재적용 완료'
  },
  'addon:Shadowflare': {
    title: 'Shadowflare',
    en: 'by Fistao · CurseForge',
    kind: '전투 · 프록 알림',
    quality: 'spell',
    icon: 'spell_arcane_arcane04',
    rows: [['다운로드: ~5.88만+ (CurseForge)', '인기도: 와우 포에버 특화 인기'], ['기능: 시각 타이머 · 내 알림 100개 · TTS', '조작: 중앙 핸들 드래그·휠']],
    desc: '와우 포에버 전용 직업 프록(화살 탄막, 신비한 정신 집중 등)과 남은 시간 시각 타이머(모래시계·게이지·축소), 내 알림(최대 100개) 및 TTS를 지원합니다.',
    note: '⚡ 12/08 시각 타이머(Visual timer) 및 연속 발동 타이머 오류 수정 반영'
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
    title: 'RangeDisplay',
    en: 'by mitch0 · CurseForge #14570',
    kind: '전투 · 사거리 측정',
    quality: 'rare',
    icon: 'ability_hunter_snipershot',
    rows: [['다운로드: ~400만+ (CurseForge)', '인기도: 장수 원거리 표준'], ['패치: 5m~45m 다구간 + 인던 Secret ✅', '명령어: /rangedisplay']],
    desc: '대상·주시·마우스오버까지의 예상 거리를 5m 단위로 실시간 표시하며(/rangedisplay), 기본 거리 제한(rangeLimit 45)으로 45~100m 구간을 숨깁니다.',
    note: '✅ 12/07 LibRangeCheck-3.0 적대 아이템 선캐싱·RequestLoadItemDataByID·401502 냉기화염 화살 보정 + rangeLimit 45 적용 완료'
  },
  'addon:Questie': {
    title: 'Questie',
    en: 'by Questie Team · CurseForge #334372',
    kind: '퀘스트 · 지도 핀',
    quality: 'rare',
    icon: 'inv_misc_map_01',
    rows: [['다운로드: ~2억 2,900만+ (CurseForge)', '인기도: 클래식·포에버 절대 표준'], ['구성: Questie + DB + Trace', '기능: 호버 하이라이트 · 파티 거리 제한']],
    desc: '와우 포에버 전역의 퀘스트 위치와 목표를 지도에 표시하며, 추적기 마우스오버 시 지도 핀 하이라이트, 파티원 거리/개수 제한 및 퀘스트 시작템 알림음을 지원합니다.',
    note: '💡 QuestieTrace는 제보 수집용 로거이므로 기여 목적이 아니면 꺼둘 수 있습니다.'
  },
  'addon:EzWoW-MapFinder': {
    title: 'EzWoW - Map Finder',
    en: 'by qqhrqqhr2 · CurseForge #1755566',
    kind: '오프라인 위치 검색',
    quality: 'uncommon',
    icon: 'inv_misc_spyglass_03',
    rows: [['다운로드: CurseForge 호스팅 (신규)', '인기도: 포에버 통합 DB 지도'], ['구성: 본체 + Data 21폴더', '최적화: 본가 6개 외국어 자동 드랍 ✅']],
    desc: '월드맵에서 몬스터, NPC, 오브젝트, 희귀몹, 퀘스트 및 아이템 드랍 위치를 오프라인 DB로 검색해 지도 핀과 웨이포인트로 안내합니다.',
    note: '✅ Core/SharedData.lua의 dropUnusedBuiltInNames가 EzWoW-Data 활성 시 미사용 6개국어(~11MB)를 자동 드랍'
  },
  'addon:Books_on_map_Forever': {
    title: 'Books on map (Forever)',
    en: 'by Daeler · CurseForge',
    kind: '도서관 책 수집',
    quality: 'uncommon',
    icon: 'inv_misc_book_09',
    rows: [['다운로드: ~60.4만+ (CurseForge)', '인기도: 포에버 수집 필수 1순위'], ['연동: Baganator 반납 회색 표시 ✅', '명령어: /bom · /bom version off']],
    desc: '와우 포에버 전용 도서관 책 위치를 세계 지도·미니맵에 표시하고, Baganator 가방 아이콘(반납 완료 회색)·수집 이력(History)·Shift 채팅 링크를 지원합니다.',
    note: '📚 12/08 업데이트로 Baganator 가방 연동 및 수집 이력·채팅 공유 대폭 강화'
  },
  'addon:OpenMap': {
    title: 'OpenMap',
    en: 'by jigrobbulus · CurseForge #1735937',
    kind: '통합 세계 지도',
    quality: 'uncommon',
    icon: 'inv_misc_map02',
    rows: [['다운로드: CurseForge 호스팅 (오픈소스)', '인기도: 포에버 지도 인기 애드온'], ['기능: 창 잠금 · 추적 모드 · 동굴·지형 보기', '연동: OpenMap_NoDungeonMap']],
    desc: '대륙·지역·동굴·전장 지도를 이어붙이고 창 잠금, /openmap follow 추적 모드, 전문기술 교관 12종·탄약 상인, 탐험 업적 연동 및 귀환석 버튼을 제공합니다.',
    note: '🗺️ OpenMap_NoDungeonMap 패치로 FDJ와 연동 · 클래식/모던 상급자 아이콘 선택 지원'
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
    rows: [['다운로드: ~2,070만+ (CurseForge)', '인기도: 글로벌 인기 던전 도감'], ['기능: 실시간 위치 · 층 자동 전환 · 순차 공유', '한글패치: LiveKoKR 실시간 패치 복구 ✅']],
    desc: '클래식·포에버 던전의 실시간 플레이어 위치 점·층 자동 전환, 순차 연퀘 공유, 보스·전리품·루트를 통합 조회합니다.',
    note: '✅ 12/07 업데이트 후 로컬 Systems/LiveKoKR.lua 실시간 한국어 패치 재적용 완료'
  },
  'addon:Attune': {
    title: 'Attune',
    en: 'by CixiDelmont · CurseForge',
    kind: '입장 연퀘 추적',
    quality: 'uncommon',
    icon: 'inv_misc_key_14',
    rows: [['다운로드: ~1,480만+ (CurseForge)', '인기도: 클래식 입장 연퀘 표준'], ['기능: 레이드 · 티어 0.5(D2) 4단계 연퀘', '한글패치: ✅ LiveKoKR 실시간 패치 복구']],
    desc: '오닉시아·화산 심장부·검은날개 둥지와 티어 0.5(D2) 4단계 업그레이드 연퀘, 길드 완료 토스트 및 Ctrl 보상 미리보기를 단계별 트리로 보여줍니다.',
    note: '✅ 12/08 21:34 업데이트 후 실시간 한국어 조회(Attune_InitLiveKoKRLocale · koKR.lua) 패치 재적용 완료'
  },
  'addon:ForeverLootSparkles': {
    title: 'Forever Loot Sparkles',
    en: 'by Ashtar Senior · CurseForge #1729017',
    kind: '편의 · 루팅 반짝임',
    quality: 'uncommon',
    icon: 'spell_holy_flashheal',
    rows: [['다운로드: ~160만+ (CurseForge)', '인기도: 포에버 편의 필수'], ['동작: 로그인·옵션 변경 시 자동 복구', '대상: 루팅·퀘스트 오브젝트']],
    desc: '그래픽 프리셋 변경 등으로 꺼지기 쉬운 루팅 시체·퀘스트 오브젝트의 반짝임 효과를 항상 켜진 상태로 유지해 주며 다국어 로컬라이징이 추가됐습니다.',
    note: '✨ 필드 오브젝트 및 무두질 대상 시인성 확보'
  },
  'addon:ForeverLevelingBiS': {
    title: 'Forever Leveling BiS',
    en: 'by Thunder / Timearc · CurseForge #1719370',
    kind: '성장 · 장비 BiS',
    quality: 'rare',
    icon: 'inv_chest_cloth_17',
    rows: [['다운로드: ~95.6만+ (CurseForge)', '인기도: 포에버 레벨링 필수'], ['기능: 아이템 검색 · 마부 보기 · 사용자 글꼴', '명령어: /bis']],
    desc: '최고 장비 아이템명·던전·보스·퀘스트 검색, 부위별 마법부여 추천, 사용자 글꼴 설정, 60레벨 고정 모드(Lock Mode) 및 경매장 BoE 검색을 지원합니다.',
    note: '💡 12/08 업데이트로 아이템 검색 & 사용자 글꼴 지원이 추가되어 던전 득템 조회 편리'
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
    rows: [['다운로드: ~2억 1,600만+ (CurseForge)', '인기도: 최상위 경매장 표준'], ['기능: 경매장 스캔·시세 툴팁', '수정: 전문기술 도안 검색 오류 해결']],
    desc: '빠른 경매장 전체 스캔, 일괄 판매/언더컷 출품, 쇼핑 리스트 및 아이템 툴팁 시세/상점가 표시를 제공합니다.',
    note: '✅ 12/08 전문기술 도안(레시피) 경매장 검색 off-by-one 및 일자 키 DB 오류 수정 반영'
  },
  'addon:Mastercraft': {
    title: 'Mastercraft',
    en: 'by Shadowblade · CurseForge',
    kind: '전문기술 · 수익 분석',
    quality: 'rare',
    icon: 'trade_engraving',
    rows: [['다운로드: ~120만+ (CurseForge)', '인기도: 포에버 전문기술 종합 1순위'], ['기능: 동적 체크리스트 · 미습득 도안 · 실시간 TSM', '명령어: /mc']],
    desc: '가방·은행·우편·부캐 동적 수량 체크리스트, 재료 툴팁 미습득 도안 표시, 실시간 TSM 시세 연동, Auctionator 통합 및 낚시·전문화 가이드를 제공합니다.',
    note: '💡 툴팁의 Auctionator 1d 표시를 숨기려면 /mc → 설정 → 툴팁 → 경매장 가격 끄기'
  },
  'addon:Baganator': {
    title: 'Baganator',
    en: 'by plusmouse · CurseForge',
    kind: '통합 가방 UI',
    quality: 'rare',
    icon: 'inv_misc_bag_08',
    rows: [['다운로드: ~4,600만+ (CurseForge)', '인기도: 차세대 통합 가방 대세'], ['연동: Syndicator · ItemRack · Books', '기능: 카테고리 정렬·우편 폴백']],
    desc: '모든 가방과 은행을 하나의 깔끔한 창으로 통합하고 카테고리 자동 정렬, 실시간 검색, 포에버 ItemRack 세트 연동 및 Books 도서관 책 표시를 지원합니다.',
    note: '🎒 12/08 우편 전송 폴백 · 다크 스킨 우측 여백 · 은행 세트 스캔 수정 반영'
  },
  'addon:Syndicator': {
    title: 'Syndicator',
    en: 'by plusmouse · CurseForge',
    kind: '계정 재고 추적 엔진',
    quality: 'uncommon',
    icon: 'inv_box_01',
    rows: [['다운로드: ~3,250만+ (CurseForge)', '인기도: Baganator 필수 동반 애드온'], ['역할: 부캐·은행·우편 재고 DB', '연동: Baganator 백엔드']],
    desc: '계정 내 모든 캐릭터의 가방·은행·우편함에 보유한 아이템 수량을 실시간으로 추적해 툴팁과 Baganator 검색에 공급합니다.',
    note: '📦 Baganator와 동일 제작자의 핵심 백엔드 애드온'
  },
  'addon:WhatsTraining': {
    title: "What's Training?",
    en: 'by Sveng / Fusionpit · CurseForge #324944',
    kind: '마법책 · 스킬 미리보기',
    quality: 'uncommon',
    icon: 'inv_misc_book_11',
    rows: [['다운로드: ~1,100만+ (CurseForge)', '인기도: 클래식 레벨링 필수'], ['위치: 마법책(P) 하단 탭', '기능: 레벨별 스킬·골드 비용']],
    desc: '마법책(P)에서 앞으로 레벨이 오르면 직업 교관에게 배울 수 있는 스킬·등급과 학습 골드 비용을 레벨별로 미리 보여줍니다.',
    note: '📘 다음 레벨업 시 귀환/방문할 스킬 비용 미리 계산 가능'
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
    rows: [['다운로드: ~970만+ (CurseForge)', '인기도: 기본 프레임 커스텀 1순위'], ['주의: 구버전 애드온 허용 체크', '기능: 브론즈 버프 · 가방바 페이드 · 차단 녹색 틱']],
    desc: '블리자드 순정 개체창 외형을 유지하면서 플레이어 버프 브론즈 테두리, 가방바 분리 페이드, 차단 쿨다운 녹색 틱 및 버프/디버프 필터링을 제공합니다.',
    note: '🟡 .toc Interface가 본섭 기준이라 접속 시 "구버전 애드온 불러오기" 체크 필요'
  },
  'addon:WhisperMessenger': {
    title: 'Whisper Messenger',
    en: 'by F0rty_tw0 · CurseForge #1494311',
    kind: '소통 · 귓속말 메신저',
    quality: 'uncommon',
    icon: 'inv_letter_09',
    rows: [['다운로드: ~57.2만+ (CurseForge)', '인기도: 포에버/클래식 메신저 인기'], ['기능: 오프라인 즉시 표시 · 컨트롤러 초대', '유형: 귓속말 분리창']],
    desc: '귓속말을 상대별 메신저 창으로 분리해 대화 기록·안 읽음 뱃지·오프라인 상태 즉시 표시 및 포에버 컨트롤러 초대 메뉴를 안정적으로 지원합니다.',
    note: '💬 거래·파티·길드 귓속말 누락 방지'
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
