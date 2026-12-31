/* WoW Forever Character Progression — Exact 1.60.1 3-Tree Talents, Presets, Spell Sim & Update Badges */
const IG_TALENT_TREES = {
  arcane: {
    name: '비전 (Arcane)', pts: 27, icon: 'spell_holy_magicalsentry', bg: 'bg-arcane',
    arrows: [
      { r1: 2, c1: 3, r2: 4, c2: 3 },  // 신비한 정신집중 -> 신비한 명상
      { r1: 3, c1: 4, r2: 4, c2: 4 },  // 비전 작렬 -> 비전 격노
      { r1: 5, c1: 2, r2: 7, c2: 2 }   // 냉정 -> 신비의 마법 강화
    ],
    nodes: [
      { r:1, c:1, base:0, cur:0, max:2, key:'마법봉 전문화', icon:'inv_wand_01', en:'Wand Specialization',
        steps:['마법봉 피해 +13%','+25%'],
        fmt: r => `마법봉으로 입히는 피해가 ${[0,13,25][r]}% 증가합니다.` },
      { r:1, c:2, base:5, cur:5, max:5, key:'정신 집중 연마', icon:'spell_nature_starfall', en:'Improved Channeling',
        steps:['신화 20% · 비작/비격 14%','40% · 28%','60% · 42%','80% · 56%','100% · 70%'],
        fmt: r => `피해를 입을 때 신비한 화살은 ${r*20}%, 비전 작렬과 비전 격노는 ${r*14}% 확률로 시전 시간 밀림에 저항합니다.` },
      { r:1, c:3, base:0, cur:0, max:3, key:'신비한 인내', icon:'spell_magearmor', en:'Arcane Resilience',
        steps:['지능 25% 방어도','50%','75%'],
        fmt: r => `총 지능의 ${r*25}%만큼 방어도가 증가합니다.` },
      { r:2, c:1, base:2, cur:2, max:2, key:'신비한 미묘함', icon:'spell_holy_dispelmagic', en:'Arcane Subtlety',
        steps:['저항 감소 8 · 위협 -15%','저항 감소 15 · 위협 -30%'],
        fmt: r => `대상의 모든 마법 저항력을 ${[0,8,15][r]} 감소시키고(주문 관통력 +${[0,8,15][r]}), 비전 주문의 위협 수준을 ${r*15}% 감소시킵니다.` },
      { r:2, c:2, base:0, cur:0, max:2, key:'마법 흡수', icon:'spell_nature_astralrecalgroup', en:'Magic Absorption',
        steps:['모든 저항 +5 · 마나 1%','모든 저항 +10 · 마나 2%'],
        fmt: r => `모든 마법 저항력이 ${r*5} 증가하며, 적의 주문을 완전히 저항할 때마다 총 마나의 ${r}%를 회복합니다. (초당 최대 1회 발동)` },
      { r:2, c:3, base:5, cur:5, max:5, key:'신비한 정신집중', icon:'spell_shadow_manaburn', en:'Arcane Concentration',
        steps:['번뜩임 2%','4%','6%','8%','10%'],
        fmt: r => `공격 주문이 대상에게 적중할 때마다 ${r*2}% 확률로 정신 집중(번뜩임) 상태가 되어 다음 공격 주문의 마나 소모량이 100% 감소합니다.` },
      { r:2, c:4, base:2, cur:2, max:2, key:'화살 탄막', icon:'ability_mage_missilebarrage', en:'Missile Barrage',
        steps:['비작 20% · 기타 10%','비작 40% · 기타 20%'],
        fmt: r => `비전 작렬 시전 시 ${r*20}%, 비전 격노·화염구·얼음 화살·냉기화염 화살 시전 시 ${r*10}% 확률로 다음 신비한 화살의 정신 집중 시간이 50%(2.5초) 감소하고 마나 소모량이 100% 감소하며 0.5초마다 화살이 발사됩니다.` },
      { r:3, c:1, base:0, cur:0, max:2, key:'비전 기하학', icon:'spell_nature_removecurse', en:'Arcane Geometry',
        steps:['비전 사거리 +3m','+6m'],
        fmt: r => `모든 비전 주문의 유효 사거리가 ${r*3}미터 증가합니다.` },
      { r:3, c:2, base:1, cur:1, max:3, key:'신비한 충돌', icon:'spell_nature_wispsplode', en:'Arcane Impact',
        steps:['비전 치명 +2%','+4%','+6%'],
        fmt: r => `모든 비전 주문의 극대화 적중률이 ${r*2}% 증가합니다.` },
      { r:3, c:4, base:1, cur:1, max:1, key:'비전 작렬', icon:'spell_arcane_blast', en:'Arcane Blast',
        cost: '기본 마나 15% | 사거리 30m | 시전 1.5초',
        steps:['습득 (중첩당 지능 12% 전학파 주문력)'],
        fmt: () => `대상에게 비전 마력을 폭발시켜 비전 피해를 입힙니다. 시전할 때마다 지능의 12%만큼 모든 학파 주문 공격력을 얻고 비전 작렬의 마나 소모량이 100% 증가합니다. (최대 4중첩, 최초 적용 후 18초 지속)` },
      { r:4, c:1, base:0, cur:0, max:2, key:'신비한 보호막', icon:'spell_shadow_detectlesserinvisibility', en:'Arcane Shielding',
        steps:['마나보호막 -17% · 법갑 저항 +25%','-33% · +50%'],
        fmt: r => `마나 보호막 활성화 중 피해 흡수당 소모되는 마나량이 ${[0,17,33][r]}% 감소하고, 마법사 갑옷으로 얻는 모든 마법 저항력이 ${r*25}% 증가합니다.` },
      { r:4, c:2, base:0, cur:0, max:2, key:'마법 차단 연마', icon:'spell_frost_iceshock', en:'Improved Counterspell',
        steps:['2초 침묵 (확정)','4초 침묵 (확정)'],
        fmt: r => `마법 차단 사용 시 대상을 ${r*2}초 동안 확정적으로 침묵시킵니다.` },
      { r:4, c:3, base:3, cur:3, max:3, key:'신비한 명상', icon:'spell_shadow_siphonmana', en:'Arcane Meditation',
        req:{ r:2, c:3 },
        steps:['시전 중 재생 17%','33%','50%'],
        fmt: r => `주문 시전 중에도 정신력 기반 마나 재생의 ${[0,17,33,50][r]}%가 계속 유지됩니다. (마법사 갑옷 +50%와 합연산 최대 100%)` },
      { r:4, c:4, base:1, cur:1, max:1, key:'비전 격노', icon:'ability_mage_arcanebarrage', en:'Arcane Wrath',
        req:{ r:3, c:4 },
        cost: '마나 305 (3Lv) | 사거리 30m | 시전 3.5초 | 쿨 6초',
        steps:['습득 (최대 마나 5% 추가 주문력)'],
        fmt: () => `순수한 비전 마력 투사체를 발사해 강력한 비전 피해를 입힙니다. 이 주문은 최대 마나의 5%에 해당하는 추가 주문 공격력을 얻습니다.` },
      { r:5, c:2, base:1, cur:1, max:1, key:'냉정', icon:'spell_nature_enchantarmor', en:'Presence of Mind',
        cost: '즉시 시전 (Off-GCD) | 재사용 대기시간 3분',
        steps:['습득 (다음 10초 미만 주문 즉시 시전)'],
        fmt: () => `활성화 시 시전 시간이 10초 미만인 다음 마법사 주문이 즉시 시전으로 변경됩니다.` },
      { r:5, c:3, base:5, cur:5, max:5, key:'신비한 정신', icon:'spell_shadow_charm', en:'Arcane Mind',
        steps:['지능 +2% · 비전 치명피해 +20%','+4% · +40%','+6% · +60%','+8% · +80%','+10% · +100%'],
        fmt: r => `총 지능이 ${r*2}% 증가하고, 비전 주문의 극대화 피해 보너스가 ${r*20}% 증가합니다. (최종 비전 치명 배율 ${150 + r*10}%)` },
      { r:6, c:3, base:1, cur:1, max:3, key:'신비한 불안정성', icon:'spell_shadow_teleport', en:'Arcane Instability',
        steps:['모든 주문 피해 +1% · 치명 +1%','+2% · +2%','+3% · +3%'],
        fmt: r => `모든 주문의 공격력이 ${r}% 증가하고, 모든 주문의 극대화 적중률이 ${r}% 증가합니다.` },
      { r:7, c:2, base:0, cur:0, max:1, key:'신비의 마법 강화', icon:'spell_nature_lightning', en:'Arcane Power',
        req:{ r:5, c:2 },
        cost: '즉시 시전 (Off-GCD) | 재사용 대기시간 3분',
        steps:['습득 (15초 주문 피해 +30% / 마나 +30%)'],
        fmt: () => `활성화 시 15초 동안 모든 주문의 공격력이 30% 증가하는 대신 마나 소모량이 30% 증가합니다.` }
    ]
  },
  fire: {
    name: '화염 (Fire)', pts: 16, icon: 'spell_fire_firebolt02', bg: 'bg-fire',
    arrows: [
      { r1: 3, c1: 3, r2: 4, c2: 3 }, // 불덩이 작렬 -> 열기
      { r1: 5, c1: 2, r2: 7, c2: 2 }  // 화염 결집 -> 발화
    ],
    nodes: [
      { r:1, c:2, base:5, cur:5, max:5, key:'소각', icon:'spell_fire_flameshock', en:'Incineration',
        steps:['화작·얼창·비작·불태 치명 +2%','+4%','+6%','+8%','+10%'],
        fmt: r => `화염 작렬, 얼음 창, 비전 작렬, 불태우기 주문의 극대화 적중률이 ${r*2}% 증가합니다.` },
      { r:1, c:3, base:0, cur:0, max:5, key:'촉진제', icon:'spell_fire_flamebolt', en:'Accelerant',
        steps:['화염구·냉화·비격 시전 -0.1초','-0.2초','-0.3초','-0.4초','-0.5초'],
        fmt: r => `화염구, 냉기화염 화살, 비전 격노의 시전 시간이 ${(r*0.1).toFixed(1)}초 단축됩니다.` },
      { r:2, c:1, base:5, cur:5, max:5, key:'작열', icon:'spell_fire_incinerate', en:'Ignite',
        steps:['화염 치명 추가 DoT +8%','+16%','+24%','+32%','+40%'],
        fmt: r => `화염 공격 주문이 극대화 적중 시 대상이 4초에 걸쳐 해당 주문 피해의 ${r*8}%만큼 추가 화염 피해를 입습니다.` },
      { r:2, c:2, base:0, cur:0, max:2, key:'화염 투척', icon:'spell_fire_flare', en:'Flame Throwing',
        steps:['화염 사거리 +3m','+6m'],
        fmt: r => `모든 화염 주문의 유효 사거리가 ${r*3}미터 증가합니다.` },
      { r:2, c:3, base:0, cur:0, max:3, key:'충돌', icon:'spell_fire_meteorstorm', en:'Impact',
        steps:['2초 기절 3%','7%','10%'],
        fmt: r => `화염 주문 적중 시 ${[0,3,7,10][r]}% 확률로 대상을 2초 동안 기절시킵니다.` },
      { r:3, c:1, base:2, cur:2, max:3, key:'불타는 영혼', icon:'spell_fire_fire', en:'Burning Soul',
        steps:['밀림 저항 23% · 위협 -10%','47% · -20%','70% · -30%'],
        fmt: r => `화염 주문 시전 중 피해를 입을 때 ${[0,23,47,70][r]}% 확률로 시전 밀림에 저항하고, 화염 주문 위협 수준이 ${r*10}% 감소합니다.` },
      { r:3, c:2, base:0, cur:0, max:3, key:'불기둥 연마', icon:'spell_fire_selfdestruct', en:'Improved Flamestrike',
        steps:['불기둥 치명 +5%','+10%','+15%'],
        fmt: r => `불기둥 주문의 극대화 적중률이 ${r*5}% 증가합니다.` },
      { r:3, c:3, base:1, cur:1, max:1, key:'불덩이 작렬', icon:'spell_fire_fireball02', en:'Pyroblast',
        cost: '마나 335 (6Lv) | 사거리 35m | 기본 시전 6초',
        steps:['습득 (거대 화염 즉발 + 12초 DoT · 열기 선행)'],
        fmt: () => `거대한 화염 바위를 던져 막대한 화염 피해와 12초 추가 지속 화염 피해를 입힙니다. (열기 3중첩 시 시전 시간 1.5초로 압축!)` },
      { r:3, c:4, base:2, cur:2, max:2, key:'화염 작렬 연마', icon:'spell_fire_lavaspawn', en:'Improved Fire Blast',
        steps:['화작 쿨 -1초 · 사거리 +8m','쿨 -2초(6초) · 사거리 +15m(35m)'],
        fmt: r => `화염 작렬의 재사용 대기시간이 ${r}초 단축되고(8초 → ${8-r}초), 유효 사거리가 ${[0,8,15][r]}미터 증가합니다(20m → ${20+[0,8,15][r]}m).` },
      { r:4, c:1, base:0, cur:0, max:3, key:'불태우기 연마', icon:'spell_fire_soulburn', en:'Improved Scorch',
        steps:['화염 취약 33%','67%','100% (최대 +15%)'],
        fmt: r => `불태우기 적중 시 ${[0,33,67,100][r]}% 확률로 대상이 자신에게 받는 화염 피해를 3% 증가시키는 디버프를 부여합니다. (30초 지속, 최대 5중첩 = +15%)` },
      { r:4, c:2, base:0, cur:0, max:2, key:'화염계 수호 연마', icon:'spell_fire_firearmor', en:'Improved Fire Ward',
        steps:['화염 주문 반사 10%','20%'],
        fmt: r => `화염계 수호 활성화 중 ${r*10}% 확률로 적의 화염 주문을 반사합니다.` },
      { r:4, c:3, base:1, cur:1, max:1, key:'열기', icon:'spell_fire_firebolt', en:'Heating Up',
        req:{ r:3, c:3 },
        steps:['습득 (불작 시전 -25%/중 · 화작 확정 +1중)'],
        fmt: () => `화염구·냉기화염 화살·화염 작렬·불태우기의 직접 극대화 시 20초 내 다음 불덩이 작렬 시전 시간이 25% 단축됩니다(최대 3중첩 = -75%). 화염 작렬은 피해를 입힐 때마다 확정으로 1중첩을 추가 부여합니다! (화작 치명 = 2중첩)` },
      { r:4, c:4, base:0, cur:0, max:3, key:'원소 마법의 대가', icon:'spell_fire_masterofelements', en:'Master of Elements',
        steps:['치명 시 기본 마나 10% 환급','20% 환급','30% 환급'],
        fmt: r => `화염 및 냉기 주문이 극대화 적중 시 해당 주문 기본 마나 소모량의 ${r*10}%를 돌려받습니다.` },
      { r:5, c:2, base:0, cur:0, max:3, key:'화염 결집', icon:'spell_nature_wispheal', en:'Critical Mass',
        steps:['화염 치명 +2%','+4%','+6%'],
        fmt: r => `모든 화염 주문의 극대화 적중률이 ${r*2}% 증가합니다. (발화 선행 특성)` },
      { r:5, c:3, base:0, cur:0, max:1, key:'화염 폭풍', icon:'spell_holy_excorcism_02', en:'Blast Wave',
        cost: '마나 215+ | 즉시 시전 | 재사용 대기시간 45초',
        steps:['습득 (주위 광역 화염 + 6초 50% 감속)'],
        fmt: () => `즉시 주위에 화염 파동을 방출해 범위 내 모든 적에게 화염 피해를 입히고 6초 동안 이동 속도를 50% 감소(멍해짐)시킵니다.` },
      { r:6, c:3, base:0, cur:0, max:3, key:'화염 마법 강화', icon:'spell_fire_immolation', en:'Fire Power',
        steps:['화염 효과당 +1% (최대 +4%)','효과당 +2% (최대 +8%)','효과당 +3% (최대 +12%)'],
        fmt: r => `대상에 걸린 자신의 화염 효과 1개당 화염 주문 공격력이 ${r}% 증가합니다(최대 ${r*4}% · 이중 학파 효과 제외). 불태우기 취약+작열+불작 DoT 등으로 상시 극대화!` },
      { r:7, c:2, base:0, cur:0, max:1, key:'발화', icon:'spell_fire_sealoffire', en:'Combustion',
        req:{ r:5, c:2 },
        cost: '즉시 시전 | 재사용 대기시간 3분',
        steps:['습득 (화염 적중당 치명 +10%, 3치명 유지)'],
        fmt: () => `활성화 시 화염 주문이 적중할 때마다 화염 극대화 적중률이 10%씩 누적 증가하며, 비주기적 화염 극대화 3회 달성 시 종료됩니다.` }
    ]
  },
  frost: {
    name: '냉기 (Frost)', pts: 0, icon: 'spell_frost_frostbolt02', bg: 'bg-frost',
    arrows: [
      { r1: 3, c1: 3, r2: 5, c2: 3 }, // 얼음 창 -> 서리의 손가락
      { r1: 5, c1: 2, r2: 7, c2: 2 }  // 매서운 한파 -> 얼음 보호막
    ],
    nodes: [
      { r:1, c:1, base:0, cur:0, max:2, key:'얼음 방어', icon:'spell_frost_frostward', en:'Frost Warding',
        steps:['갑옷 +15% · 수호 무효 10% · 흡수 +10%','+30% · 20% · +20%'],
        fmt: r => `냉기·얼음 갑옷의 방어도와 저항력이 ${r*15}% 증가하고, 냉기계 수호가 ${r*10}% 확률로 주문을 무효화하며, 얼음 보호막과 냉기계 수호의 피해 흡수량이 ${r*10}% 증가합니다.` },
      { r:1, c:2, base:0, cur:0, max:5, key:'얼음 화살 연마', icon:'spell_frost_frostbolt02', en:'Improved Frostbolt',
        steps:['시전 -0.1초','-0.2초','-0.3초','-0.4초','-0.5초'],
        fmt: r => `얼음 화살의 시전 시간을 ${(r*0.1).toFixed(1)}초 단축합니다.` },
      { r:1, c:3, base:0, cur:0, max:3, key:'정밀함', icon:'spell_ice_magicdamage', en:'Precision',
        steps:['모든 주문 적중 +2%','+4%','+6%'],
        fmt: r => `비전·화염·냉기 모든 주문의 적중률이 ${r*2}% 증가합니다. (동렙 4% / +2렙 6% 만적중)` },
      { r:2, c:1, base:0, cur:0, max:5, key:'얼음 파편', icon:'spell_frost_iceshard', en:'Ice Shards',
        steps:['냉기 치명피해 +20%','+40%','+60%','+80%','+100%'],
        fmt: r => `냉기 주문의 극대화 피해 보너스가 ${r*20}% 증가합니다. (최종 냉기 치명 배율 ${150 + r*10}%)` },
      { r:2, c:2, base:0, cur:0, max:3, key:'동상', icon:'spell_frost_frostarmor', en:'Frostbite',
        steps:['5초 빙결 5%','10%','15%'],
        fmt: r => `냉기 감속 효과 적용 시 ${r*5}% 확률로 대상을 5초 동안 제자리에 얼립니다.` },
      { r:2, c:3, base:0, cur:0, max:2, key:'얼음 회오리 연마', icon:'spell_frost_freezingbreath', en:'Improved Frost Nova',
        steps:['쿨 -2초','-4초'],
        fmt: r => `얼음 회오리의 재사용 대기시간이 ${r*2}초 단축됩니다.` },
      { r:2, c:4, base:0, cur:0, max:3, key:'영구 결빙', icon:'spell_frost_wisp', en:'Permafrost',
        steps:['지속 +11% · 감속 +3%','+22% · +7%','+33% · +10%'],
        fmt: r => `냉기 감속 효과의 지속 시간이 ${r*11}% 증가하고, 대상의 이동 속도를 추가로 ${[0,3,7,10][r]}% 더 감소시킵니다.` },
      { r:3, c:1, base:0, cur:0, max:3, key:'냉기 집중', icon:'spell_frost_stun', en:'Frost Channeling',
        steps:['냉기 마나 -5% · 위협 -10%','-10% · -20%','-15% · -30%'],
        fmt: r => `냉기 주문의 마나 소모량이 ${r*5}% 감소하고, 냉기 주문으로 발생하는 위협 수준이 ${r*10}% 감소합니다.` },
      { r:3, c:2, base:0, cur:0, max:3, key:'눈보라 연마', icon:'spell_frost_icestorm', en:'Improved Blizzard',
        steps:['1.5초 감속 15%','25%','40%'],
        fmt: r => `눈보라에 냉기 감속 효과를 추가해 1.5초 동안 대상의 이동 속도를 ${[0,15,25,40][r]}% 감소시킵니다.` },
      { r:3, c:3, base:0, cur:0, max:1, key:'얼음 창', icon:'spell_frost_frostblast', en:'Ice Lance',
        cost: '마나 45+ | 사거리 30m | 즉시 시전 | 쿨 8초',
        steps:['습득 (빙결 대상 피해 +300% · 서손 선행)'],
        fmt: () => `대상에게 즉시 냉기 피해를 입힙니다. 얼어붙은 대상(또는 서리의 손가락 발동 시)에게는 피해가 300% 증가합니다.` },
      { r:4, c:1, base:0, cur:0, max:2, key:'혹한의 손길', icon:'spell_shadow_darkritual', en:'Arctic Reach',
        steps:['사거리·반경 +10%','+20%'],
        fmt: r => `얼음 화살·얼음 창·눈보라의 사거리와 얼음 회오리·냉기 돌풍의 반경이 ${r*10}% 증가합니다.` },
      { r:4, c:2, base:0, cur:0, max:1, key:'얼음 방패', icon:'spell_frost_frost', en:'Ice Block',
        cost: '마나 15 | 즉시 시전 | 재사용 대기시간 5분',
        steps:['습득 (10초 모든 물리·마법 피해 완전 면역)'],
        fmt: () => `10초 동안 얼음 속에 갇혀 모든 물리 공격과 주문으로부터 완전 면역이 됩니다. 지속 중 이동·공격·시전 불가.` },
      { r:4, c:4, base:0, cur:0, max:3, key:'산산조각', icon:'spell_frost_frostshock', en:'Shatter',
        steps:['빙결 대상 치명 +17%','+33%','+50%'],
        fmt: r => `얼어붙은 대상에 대한 모든 주문의 극대화 적중률이 ${[0,17,33,50][r]}% 증가합니다.` },
      { r:5, c:1, base:0, cur:0, max:3, key:'냉기 돌풍 연마', icon:'spell_frost_glacier', en:'Improved Cone of Cold',
        steps:['냉기 돌풍 +12%','+23%','+35%'],
        fmt: r => `냉기 돌풍으로 입히는 피해가 ${[0,12,23,35][r]}% 증가합니다.` },
      { r:5, c:2, base:0, cur:0, max:1, key:'매서운 한파', icon:'spell_frost_wizardmark', en:'Cold Snap',
        cost: '즉시 시전 | 재사용 대기시간 10분',
        steps:['습득 (다른 모든 냉기 주문 쿨타임 초기화)'],
        fmt: () => `활성화 시 다른 모든 냉기 주문의 남은 재사용 대기시간을 즉시 초기화합니다. (얼음 보호막 선행 특성)` },
      { r:5, c:3, base:0, cur:0, max:2, key:'서리의 손가락', icon:'ability_mage_wintersgrasp', en:'Fingers of Frost',
        req:{ r:3, c:3 },
        steps:['감속 시 15% 확률로 다음 1회 빙결 판정','다음 2회 빙결 판정 (15초)'],
        fmt: r => `냉기 감속 효과 적용 시 15% 확률로 서리의 손가락이 발동해, 15초 동안 다음 ${r}회의 주문을 대상이 얼어붙은 상태(산산조각·얼음 창 +300%)로 판정합니다.` },
      { r:6, c:3, base:0, cur:0, max:5, key:'혹한의 추위', icon:'spell_frost_chillingblast', en:"Winter's Chill",
        steps:['발동 20%','40%','60%','80%','100% (최대 5중첩)'],
        fmt: r => `얼음 화살 및 서리의 손가락 강화 얼음 창 시전 시 ${r*20}% 확률로 혹한의 추위를 부여해, 다음 냉기 돌풍 피해를 중첩당 20% + 주문력 계수 +7% 증폭시킵니다. (최대 5중첩)` },
      { r:7, c:2, base:0, cur:0, max:1, key:'얼음 보호막', icon:'spell_ice_lament', en:'Ice Barrier',
        req:{ r:5, c:2 },
        cost: '마나 305 | 즉시 시전 | 재사용 대기시간 30초',
        steps:['습득 (피해 흡수 + 냉기 +15%, 유지 중 +5%·밀림 방지)'],
        fmt: () => `1분 동안 피해를 흡수하는 보호막을 두르고 냉기 공격력을 15% 증가시킵니다. 보호막 유지 중 냉기 공격력이 추가로 5% 증가하고 피격 시전 밀림에 완전 저항합니다.` }
    ]
  }
};

const TALENT_PRESETS = {
  actual: {
    id: 'actual',
    label: '🟣🔥 내 Lv.52 비화법 (27/16/0)',
    focusSpec: 'arcane',
    note: '현재 실측 Lv.52 (43pt · 27/16/0 · 비전 27 + 화염 열기/작열/화작연마 16 · 계시 마부 시너지)',
    ranks: null // restores node.base
  },
  arcanefire60: {
    id: 'arcanefire60',
    label: '⚡ Lv.60 완성 비화법 (32/16/3)',
    focusSpec: 'arcane',
    note: 'Lv.53~60 추천 로드맵: 정밀함 3/3(+6% 만적중) → 신비한 불안정성 3/3 + 신비의 마법 강화 1/1 → 신비한 충돌 3/3 완성!',
    ranks: {
      arcane: { '정신 집중 연마': 5, '신비한 미묘함': 2, '신비한 정신집중': 5, '화살 탄막': 2, '신비한 충돌': 3, '비전 작렬': 1, '신비한 명상': 3, '비전 격노': 1, '냉정': 1, '신비한 정신': 5, '신비한 불안정성': 3, '신비의 마법 강화': 1 },
      fire: { '소각': 5, '작열': 5, '불타는 영혼': 2, '불덩이 작렬': 1, '화염 작렬 연마': 2, '열기': 1 },
      frost: { '정밀함': 3 }
    }
  },
  scorch60: {
    id: 'scorch60',
    label: '🔥 스코치 메이지 Lv.60 (18/30/3)',
    focusSpec: 'fire',
    note: '이중특성 연구 빌드: 18/30/3 (51pt · 불태우기+화작+열기 불작+비작/탄막 하이브리드)',
    ranks: {
      arcane: { '정신 집중 연마': 5, '신비한 미묘함': 2, '신비한 정신집중': 5, '화살 탄막': 2, '비전 작렬': 1, '신비한 명상': 3 },
      fire: { '소각': 5, '작열': 5, '불타는 영혼': 3, '불덩이 작렬': 1, '화염 작렬 연마': 2, '불태우기 연마': 3, '열기': 1, '원소 마법의 대가': 3, '화염 결집': 3, '화염 폭풍': 1, '화염 마법 강화': 3 },
      frost: { '정밀함': 3 }
    }
  },
  scorch52: {
    id: 'scorch52',
    label: '🔥 스코치 메이지 Lv.52 (10/30/3)',
    focusSpec: 'fire',
    note: 'Lv.52(43pt) 즉시 이중특성 체험: 화염 30pt 본체 + 정밀함 3/3(6% 만적중) + 정신 집중 연마 5/5 + 번뜩임 5/5',
    ranks: {
      arcane: { '정신 집중 연마': 5, '신비한 정신집중': 5 },
      fire: { '소각': 5, '작열': 5, '불타는 영혼': 3, '불덩이 작렬': 1, '화염 작렬 연마': 2, '불태우기 연마': 3, '열기': 1, '원소 마법의 대가': 3, '화염 결집': 3, '화염 폭풍': 1, '화염 마법 강화': 3 },
      frost: { '정밀함': 3 }
    }
  }
};

const SIM_SPELLS = {
  aw: {
    id: 'aw', short: '비격3', name: '비전 격노(3 레벨)', wowKey: '비전 격노', icon: 'ability_mage_arcanebarrage',
    mana: 305, cast: 3.5, baseDmg: 720.9, coeff: 1.01, school: 'arcane',
    note: 'Lv.48 3등급 · 전학파 SP +263 + 최대 마나 5%(+180.8 SP) × 불안정 1.01 = ~721 (계시 200% 치명 시 ~1,442 🔥)'
  },
  ab: {
    id: 'ab', short: '비작4', name: '비전 작렬(4 레벨)', wowKey: '비전 작렬', icon: 'spell_arcane_blast',
    mana: 145, cast: 1.5, baseDmg: 260.3, coeff: 0.4329, school: 'arcane', stacksAB: true,
    note: 'Lv.50 4등급 · 중첩당 전학파 +22.4 SP · 소각+충돌로 노버프 치명 18.0%!'
  },
  am: {
    id: 'am', short: '신화6', name: '신비한 화살(6 레벨)', wowKey: '신비한 화살', icon: 'spell_nature_starfall',
    mana: 500, cast: 5.0, baseDmg: 964.6, coeff: 1.01, school: 'arcane', isMissiles: true,
    note: 'Lv.48 6등급 · 탄막 시 마나 0 · 2.5초 385.8 DPS 🔥 (주의: 계시 프록을 신화 첫 틱에 버리지 말 것!)'
  },
  fbl: {
    id: 'fbl', short: '화작6', name: '화염 작렬(6 레벨)', wowKey: '화염 작렬', icon: 'spell_fire_fireball',
    mana: 280, cast: 1.5, baseDmg: 492.6, coeff: 0.4329, school: 'fire',
    note: 'Lv.46 6등급 · 6초 쿨 · 35m! 즉시 시전 · 열기 확정 +1중 (계시 1순위 소비: 치명+작열 ~1,035 + 열기 +2중 🔥)'
  },
  pyro: {
    id: 'pyro', short: '불작6', name: '불덩이 작렬(6 레벨 · 열기3)', wowKey: '불덩이 작렬', icon: 'spell_fire_fireball02',
    mana: 335, cast: 1.5, baseDmg: 1021.2, coeff: 1.717, school: 'fire',
    note: 'Lv.48 6등급 · 열기 3중첩 시 6초→1.5초! 즉발 ~682 + 12초 DoT ~339 = ~1,021 (계시 치명+작열 ~1,771 🔥)'
  },
  sc: {
    id: 'sc', short: '불태6', name: '불태우기(6 레벨)', wowKey: '불태우기', icon: 'spell_fire_soulburn',
    mana: 135, cast: 1.5, baseDmg: 271.4, coeff: 0.4329, school: 'fire',
    note: 'Lv.52 6등급 · 1.5초 · 소각 치명 +10% (열기 2중 시 불작 가속 필러)'
  },
  ffb: {
    id: 'ffb', short: '냉화1', name: '냉기화염 화살(1 레벨)', wowKey: '냉기화염 화살', icon: 'ability_mage_frostfirebolt',
    mana: 205, cast: 3.0, baseDmg: 355.9, coeff: 0.8657, school: 'frostfire',
    note: '35m 원거리 오프닝 · 40% 감속 + DoT (열기 치명 트리거 호환)'
  },
  fb1: {
    id: 'fb1', short: '얼화1', name: '얼음 화살(1 레벨)', wowKey: '얼음 화살(1 레벨)', icon: 'spell_frost_frostshock',
    mana: 25, cast: 1.5, baseDmg: 107.4, coeff: 0.3333, school: 'frost',
    note: '마나 25 · 1.5초 감속(-40%, 5초) · 전학파 SP +263 적용'
  },
  wd: {
    id: 'wd', short: '법봉', name: '마법의 샛별 마법봉', wowKey: '마법의 샛별 마법봉', icon: 'inv_wand_07',
    mana: 0, cast: 1.5, baseDmg: 75.0, coeff: 0, school: 'wand',
    note: '마나 0 · 5SR 유지 · 전문화 0/2 실측 52-98 (평균 75.0 · 50.0 DPS · 기존 황천 46.7 DPS보다 +3.3↑)'
  }
};

const DEFAULT_COMBOS = [
  {
    id: 'c_boss', label: '① 비화법 핵심',
    tipTitle: '① Lv.52 비화법(27/16/0) + 계시 정석 보스 루프 🔥',
    tipBody: '<strong>비작4 ×2</strong>(소각 18% 치명 · 탄막 40% 노림) &rarr; <strong>화작6</strong>(6초 쿨·35m · 계시 1순위 소비 시 열기 +2중!) &rarr; <strong>신화6</strong>(탄막 무료 2.5초!) &rarr; <strong>열기 3중 불작6</strong>(1.5초 · 계시 치명+작열 ~1,771)! 바닐라 <strong>2,999 (273 DPS)</strong> / 탄막 시 <strong>353 DPS 🔥</strong>!',
    seq: ['ab', 'ab', 'fbl', 'am', 'pyro'], barrage: false, clearcast: false, abStackOn: false, startStack: 0
  },
  {
    id: 'c_aw', label: '② 비격 선공',
    tipTitle: '② 필드 원거리 폭딜 — 비격3 선공 + 화작6 · 신화6 마무리 ⭐',
    tipBody: '30m에서 <strong>비전 격노(3)</strong>(~721 · 계시 치명 1,442!) 선공 후 <strong>비작4</strong> &rarr; <strong>화작6</strong>(35m) &rarr; <strong>신화6</strong>으로 정리합니다. 바닐라 <strong>2,438</strong> · 탄막 체크 시 <strong>287 DPS</strong>!',
    seq: ['aw', 'ab', 'fbl', 'am'], barrage: false, clearcast: false, abStackOn: false, startStack: 0
  },
  {
    id: 'c_burst', label: '③ 계시 핵폭딜',
    tipTitle: '③ 3분 쿨 냉정 + 계시 초단기 핵폭딜 (열기 3중 → 5초 컷!)',
    tipBody: '<strong>화작6</strong>(열기+2) &rarr; <strong>열기 불작6</strong>(1.5초) &rarr; <strong>냉정 비격3</strong>(즉시!) &rarr; <strong>탄막 신화6</strong>(2.5초). 바닐라 <strong>3,199</strong> · 계시+작열 발동 시 5~7초 만에 <strong>4,500+</strong> 폭파!',
    seq: ['fbl', 'pyro', 'aw', 'am'], barrage: false, clearcast: false, abStackOn: false, startStack: 0
  },
  {
    id: 'c_fb1', label: '④ 필드 절약',
    tipTitle: '④ 필드 5SR 절약 + 카이팅 (얼화1 → 비작4 → 화작6 → 법봉)',
    tipBody: '1레벨 얼음 화살(25마나) 감속 후 <strong>비작4</strong> &rarr; <strong>화작6</strong> &rarr; <strong>샛별 마법봉</strong>(50.0 DPS · 0마나) 2타로 마나 450만 쓰고 깔끔하게 마무리합니다.',
    seq: ['fb1', 'ab', 'fbl', 'wd', 'wd'], barrage: false, clearcast: false, abStackOn: false, startStack: 0
  }
];

const SCORCH_SIM_SPELLS = {
  sc: {
    id: 'sc', short: '불태6', name: '불태우기(6 레벨)', wowKey: '불태우기', icon: 'spell_fire_soulburn',
    mana: 135, cast: 1.5, baseRaw: 156, coeff: 0.4286, school: 'fire', critBonus: 16,
    note: 'Lv.52 6등급 · 기본 평균 156 · 치명 +16% · 화염 취약 +15%'
  },
  fbl: {
    id: 'fbl', short: '화작6', name: '화염 작렬(6 레벨)', wowKey: '화염 작렬', icon: 'spell_fire_fireball',
    mana: 280, cast: 1.5, baseRaw: 375, coeff: 0.4286, school: 'fire', critBonus: 16,
    note: 'Lv.46 6등급 · 6초 쿨 · 사거리 35m! 즉시 시전 · 열기 확정 +1중 (계시 치명 +2중)'
  },
  pyro: {
    id: 'pyro', short: '불작6', name: '불덩이 작렬(6 레벨)', wowKey: '불덩이 작렬', icon: 'spell_fire_fireball02',
    mana: 335, cast: 1.5, baseCast: 6.0, baseRaw: 564, directRaw: 412, coeff: 1.70, directCoeff: 1.00, school: 'fire', critBonus: 6,
    note: 'Lv.48 6등급 · 즉발 412 + 12초 DoT 152 (열기 3중첩 시 6초 → 1.5초!)'
  },
  ffb: {
    id: 'ffb', short: '냉화1', name: '냉기화염 화살(1 레벨)', wowKey: '냉기화염 화살', icon: 'ability_mage_frostfirebolt',
    mana: 205, cast: 3.0, baseRaw: 127, coeff: 0.8571, school: 'frostfire', critBonus: 6,
    note: '35m 원거리 오프닝 · 40% 감속 + DoT (이중 학파라 화마강 제외)'
  },
  bw: {
    id: 'bw', short: '화폭3', name: '화염 폭풍(3 레벨)', wowKey: '화염 폭풍', icon: 'spell_holy_excorcism_02',
    mana: 355, cast: 1.5, baseRaw: 295, coeff: 0.1357, school: 'fire', critBonus: 6, isAoe: true,
    note: 'Lv.44 3등급 · 즉시 시전(45초 쿨) · 광역 화염 + 6초 50% 감속'
  },
  fs: {
    id: 'fs', short: '불기둥5', name: '불기둥(5 레벨)', wowKey: '불기둥', icon: 'spell_fire_selfdestruct',
    mana: 815, cast: 3.0, baseRaw: 556, coeff: 0.3571, school: 'fire', critBonus: 6, isAoe: true,
    note: 'Lv.48 5등급 · 즉발 + 8초 DoT 광역 오프닝'
  },
  ae: {
    id: 'ae', short: '신폭5', name: '신비한 폭발(5 레벨)', wowKey: '신비한 폭발', icon: 'spell_nature_wispsplode',
    mana: 315, cast: 1.5, baseRaw: 195, coeff: 0.1429, school: 'arcane', critBonus: 0, isAoe: true,
    note: 'Lv.46 5등급 · 반경 10m 즉시 광역 마무리 · 전학파 SP +263 적용'
  },
  ab: {
    id: 'ab', short: '비작4', name: '비전 작렬(4 레벨)', wowKey: '비전 작렬', icon: 'spell_arcane_blast',
    mana: 145, cast: 1.5, baseRaw: 145, coeff: 0.4286, school: 'arcane', critBonus: 10,
    note: 'Lv.57+ 18/30/3 번뜩임(마나 0)으로 소비 · 전학파 +22.4 SP + 탄막 40% 프록'
  },
  am: {
    id: 'am', short: '신화6', name: '신비한 화살(6 레벨)', wowKey: '신비한 화살', icon: 'spell_nature_starfall',
    mana: 500, cast: 2.5, baseRaw: 692, coeff: 1.00, school: 'arcane', critBonus: 0,
    note: 'Lv.48 6등급 · 화살 탄막 프록 시 마나 0 · 2.5초 고속 발사 (전학파 SP +263 적용)'
  }
};

const SCORCH_DEFAULT_COMBOS = [
  {
    id: 's_field', label: '① 필드 기본',
    tipTitle: '① 필드 오프닝 + 열기 3중첩 불작 (Lv.52 10/30/3 즉시 가동)',
    tipBody: '35m <strong>냉기화염 화살</strong> 감속 선공 후 <strong>화염 작렬(6)</strong>(열기+1) &rarr; <strong>불태우기(6)</strong> 2연타로 치명·화염 취약 누적 &rarr; <strong>열기 3중첩 불덩이 작렬(6)</strong>(1.5초 🔥)로 마무리합니다.',
    steps: [
      { sid: 'ffb', tag: '감속 선공' },
      { sid: 'fbl', tag: '열기+1', tagKind: 'fire' },
      { sid: 'sc', tag: '취약' },
      { sid: 'sc', tag: '치명+16%' },
      { sid: 'pyro', tag: '열기3 · 1.5s', tagKind: 'fire' }
    ]
  },
  {
    id: 's_boss', label: '② 보스 6초 루프',
    tipTitle: '② 보스 표준 6초 화작 루프 (전학파 +263 100% 풀적용 🔥)',
    tipBody: '<strong>화염 작렬(6 · 6초 쿨)</strong>을 쿨마다 눌러 열기 확정 +1중(계시 치명 시 +2중!)을 공급하고, 남는 구간을 1.5초 <strong>불태우기(6)</strong>로 채워 <strong>열기 3중첩 불덩이 작렬(6)</strong>을 고속 회전합니다.',
    steps: [
      { sid: 'fbl', tag: '6초쿨·열기+1', tagKind: 'fire' },
      { sid: 'sc', tag: '1.5s' },
      { sid: 'sc', tag: '1.5s' },
      { sid: 'sc', tag: '1.5s' },
      { sid: 'pyro', tag: '열기3 · 1.5s', tagKind: 'fire' }
    ]
  },
  {
    id: 's_hybrid', label: '③ 18/30/3 완성',
    tipTitle: '③ Lv.55~60 완성형 하이브리드 (번뜩임 비작4 → 탄막 신화6 연계!)',
    tipBody: '화염 루프 중 <strong>번뜩임</strong>이 뜨면 마나 0으로 <strong>비전 작렬(4)</strong>(+22.4 SP 전학파 증뎀 + 40% 탄막 프록)을 꽂고, <strong>화살 탄막</strong> 발동 시 2.5초 무료 <strong>신비한 화살(6)</strong>까지 털어 화력과 연비를 동시에 끌어올립니다.',
    steps: [
      { sid: 'fbl', tag: '열기+1', tagKind: 'fire' },
      { sid: 'sc', tag: '취약' },
      { sid: 'ab', free: true, tag: '번뜩임 0', tagKind: 'free' },
      { sid: 'am', free: true, tag: '탄막 2.5s', tagKind: 'free' },
      { sid: 'pyro', tag: '열기3 · 1.5s', tagKind: 'fire' }
    ]
  },
  {
    id: 's_aoe', label: '④ 단기 광역 폭딜',
    tipTitle: '④ 던전 무리 단기 광역 폭딜 (대상당 수치 · 4마리 시 ×4 폭발!)',
    tipBody: '탱커 풀링 직후 <strong>불기둥(5)</strong> &rarr; 즉시 <strong>화염 폭풍(3)</strong>(광역 + 6초 50% 감속) &rarr; <strong>신비한 폭발(5)</strong> 2연타로 짧은 시간에 폭발적인 광역 피해를 뽑습니다. (표 수치는 1타겟 기준)',
    steps: [
      { sid: 'fs', tag: '광역 선공', tagKind: 'fire' },
      { sid: 'bw', tag: '즉시·감속', tagKind: 'fire' },
      { sid: 'ae', tag: '10m 광역' },
      { sid: 'ae', tag: '10m 광역' }
    ],
    isAoeCombo: true
  }
];

/* 캐릭터 주요 마일스톤 성장 이력 (Lv.26 ~ Lv.52 실측 · 성장 꺾은선 그래프용) */
const CHARACTER_GROWTH_HISTORY = [
  {
    lv: 'Lv.26', date: '11/19', spec: '17/0/0', weapon: '벌목기 칼날',
    event: '비전 17pt 기초 세팅 · 화살 탄막/비전 작렬 입문',
    genSp: 56, arcSp: 121, hp: 642, mp: 1380, sta: 48, intel: 82, spi: 54, armor: 350,
    amDmg: 376, awDmg: 260, comboDps: 92, wandDps: 29.0, pendingCe: false
  },
  {
    lv: 'Lv.30', date: '11/21', spec: '21/0/0', weapon: '묘비의 홀',
    event: '신비한 명상 3/3 마스터 · 비작2 · 화작4 습득',
    genSp: 67, arcSp: 142, hp: 905, mp: 1833, sta: 69, intel: 100, spi: 67, armor: 434,
    amDmg: 437, awDmg: 358, comboDps: 112, wandDps: 36.3, pendingCe: false
  },
  {
    lv: 'Lv.34', date: '11/25', spec: '24/0/1', weapon: '몰락한 용의 홀',
    event: '기가볼트 · 마법사 갑옷(시전 재생 100%) · 정밀함 1/3',
    genSp: 86, arcSp: 160, hp: 863, mp: 2262, sta: 57, intel: 122, spi: 99, armor: 466,
    amDmg: 575, awDmg: 398, comboDps: 128, wandDps: 36.3, pendingCe: false
  },
  {
    lv: 'Lv.36', date: '11/28', spec: '26/0/1', weapon: '몰락한 용의 홀',
    event: '달라란 졸업(역병잎 밧줄) · 비전 격노(2) · 일반 SP 100 돌파',
    genSp: 108, arcSp: 158, hp: 878, mp: 2604, sta: 54, intel: 142, spi: 102, armor: 464,
    amDmg: 573, awDmg: 413, comboDps: 134, wandDps: 36.3, pendingCe: false
  },
  {
    lv: 'Lv.40', date: '12/02', spec: '30/0/1', weapon: '혈기가시 지팡이',
    event: '혈기가시(+46) · 황천 마법봉 · 12/02 체력 +50% 패치 · 신화5',
    genSp: 128, arcSp: 168, hp: 1460, mp: 2973, sta: 74, intel: 160, spi: 108, armor: 436,
    amDmg: 776, awDmg: 519, comboDps: 163, wandDps: 46.7, pendingCe: false
  },
  {
    lv: 'Lv.41', date: '12/05', spec: '31/0/1', weapon: '혈기가시 지팡이',
    event: '신비의 마법 강화(1/1) 궁극기 · 흙점쟁이+방어구 키트 4부위',
    genSp: 139, arcSp: 179, hp: 1573, mp: 3129, sta: 80, intel: 169, spi: 111, armor: 479,
    amDmg: 787, awDmg: 538, comboDps: 168, wandDps: 46.7, pendingCe: false
  },
  {
    lv: 'Lv.43', date: '12/08', spec: '31/1/2', weapon: '혈기가시 지팡이',
    event: '자선가의 반지 · 검은안개 장갑 · 정밀함 2/3 동렙 만적중',
    genSp: 152, arcSp: 181, hp: 1632, mp: 3396, sta: 80, intel: 184, spi: 115, armor: 488,
    amDmg: 789, awDmg: 554, comboDps: 174, wandDps: 46.7, pendingCe: false
  },
  {
    lv: 'Lv.52', date: '12/31', spec: '27/16/0 (비화법)', weapon: '여마력사의 첨탑 [계시]',
    event: '비화법(27/16/0) 전환 · 첨탑[계시] · 전학파 SP +263 · 신화6/비작4/불작6/화작6 완성!',
    genSp: 263, arcSp: 263, hp: 1847, mp: 3615, sta: 73, intel: 187, spi: 138, armor: 614,
    amDmg: 965, awDmg: 721, comboDps: 273, wandDps: 50.0, pendingCe: false
  }
];

const RECENTLY_UPDATED_TABS = {
  'tab-talent': {
    v: '2026-12-31-v2',
    text: '12/31 19:26 Lv.52 /ce 실측 완전 반영 ✅ (27/16/0 비화법 · 첨탑[계시] · 노버프 1,847/3,615 · 방어 614 · 전학파 +263 · 성장 그래프 4종 확정!)'
  },
  'tab-gear': {
    v: '2026-12-08-v1',
    text: '12/08 Lv.43 3부위 교체 완료 ✅ ([영롱한 망토] · [마법의 검은안개 장갑](+14+키트4) · [자선가의 반지](도서관 20권 · 지5/주10) · +12.75 EP!)'
  },
  'tab-skills': {
    v: '2026-12-31-v2',
    text: '12/31 19:26 Lv.52 비화법(27/16/0) + 계시 마부 최적 딜사이클·프록 1→4순위·신화6/비작4/불작6/화작6 시뮬 & Lv.53~60 8pt 로드맵 반영 🔥'
  },
  'tab-prof': {
    v: '2026-12-31-v2',
    text: '12/31 19:26 /ce 전문기술 최신화 ✅ (마법부여 141/225 전문·계시 돌파 · 무두질 264/300 대가 승급 완료!) + 오염된 식물 정확한 수치'
  },
  'tab-ah': {
    v: '2026-12-30-v1',
    text: '12/30 20:10 Auctionator 최신 경매가 6개 카테고리(86종) 전체 갱신 ✅ (방어 4.9s · 상급방어 19.9s · 하급신비 8.9s · 고급키트 18s · 계시 22.3G)'
  },
  'tab-quests': {
    v: '2026-12-30-v2',
    text: '12/30 던전&퀘스트 전수 교정 ✅ (보스·퀘스트 분리: 울다만 8/10·줄파락 6/10·알카즈 1/10·가시덩굴 구릉 4/5 + 01.죽음의 폐광~16.마라우돈 순차 정렬 & 마법사 파밍 도감 완비!)'
  },
  'tab-rules': {
    v: '2026-12-10-v1',
    text: '12/10 [인게임 규칙] 9대 직업 고유 색상표(RAID_CLASS_COLORS) & 색약 유형별 구별 팁·인게임 해결 설정 추가 🎨'
  },
  'tab-zones': {
    v: '2026-12-31-v1',
    text: '12/31 Lv.52 -2레벨 최적 필드 사냥터 TOP 4 추가 ✅ (악령의 숲 마른가지·비취불꽃 · 서부 역병 펠스톤 · 운고로 송진괴물 + 인던 13레벨 차 XP 0 규칙)'
  },
  'tab-macro': {
    v: '2026-12-07-v2',
    text: '12/07 소비템 7종(체력의 두루마리 III 포함!) 1칸 통합 도핑 매크로 완성 ✅ (30분/60분/15분 100% 정렬 · 250자)'
  },
  'tab-maps': {
    v: '2026-12-30-v1',
    text: '12/30 지도 & NPC 고도화 ✅ — 통합 실시간 검색·카테고리/대륙 필터·1클릭 /way 복사·즐겨찾기 핀 고정·에메랄드 성소/알카즈 감옥/가라앉은 사원 등 Lv.45~60 핀 확장!'
  },
  'tab-addons': {
    v: '2026-12-30-v1',
    text: '12/30 02:15 RangeDisplay_ForeverFix 분리형 영구 애드온 신설 — 본가 업데이트 면역 + GetSpellInfo(spellIdx) 버그 수정 + 5~45m 병렬 프리로드/자동 격리 ✅'
  },
  'tab-patches': {
    v: '2026-12-02-v1',
    text: '12/02 KST 대격변 핫픽스 반영 — 체력 20+당 HP +15 상향 · 음료/붕대/음식/물약 +25% · 필드 몹 +20%(50미만 던전 미적용!) · 마법사 눈보라/서손 수정'
  },
  'tab-agy': {
    v: '2026-11-25-v1',
    text: '11/25 대시보드 Zero-Build 11개 모듈 전면 분리 (아이템·스킬·특성 DB 세분화 & META 단일 통합)'
  }
};
