/* WoW Forever Dashboard Runtime — Navigation, Search, Simulators, Maps, Charts & Boot */
/* ===== SAFE STORAGE (PREVENT iOS file:// / SANDBOXED WEBVIEW SecurityError) ===== */
(function(){ var n = document.getElementById('jsBlockedNotice'); if (n) n.style.display = 'none'; })();

function safeStorageGet(key, fallback) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      var v = window.localStorage.getItem(key);
      return v !== null ? v : fallback;
    }
  } catch (e) {}
  return fallback;
}
function safeStorageSet(key, val) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, val);
    }
  } catch (e) {}
}

/* ===== NAVIGATION & LAYOUT ===== */
function isDrawerMode() {
  return window.innerWidth <= 1140;
}

function openTab(id, btn, opts) {
  const silent = Boolean(opts && opts.silent);
  const legacyTabMap = {
    'tab-stats': 'tab-talent',
    'tab-books': 'tab-talent',
    'tab-agy': 'tab-patches',
    'tab-bis': 'tab-gear',
    'tab-mech': 'tab-rules',
    'tab-settings': 'tab-macro'
  };
  if (legacyTabMap[id]) id = legacyTabMap[id];
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.q-pill').forEach(p => p.classList.toggle('active', p.getAttribute('data-tab') === id));
  document.querySelectorAll('#searchMatches .hub-chip').forEach(c => c.classList.toggle('active', c.getAttribute('data-tab') === id));

  const target = document.getElementById(id);
  if (!target) return;
  target.classList.add('active');

  if (!btn) btn = document.querySelector(`.nav-btn[data-tab="${id}"]`);
  if (btn) {
    btn.classList.add('active');
    const group = btn.getAttribute('data-group') || '';
    const title = btn.getAttribute('data-title') || btn.innerText;
    document.getElementById('pageCrumb').textContent = `${group} › ${title}`;
    document.getElementById('pageTitle').textContent = title;
  }

  safeStorageSet('wowf_active_tab_v2', id);
  if (!silent && typeof dismissNavUpdatedBadge === 'function') dismissNavUpdatedBadge(id);
  document.getElementById('stickyHeaderShell')?.classList.remove('header-hidden');
  if (isDrawerMode()) closeDrawer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const bd = document.getElementById('sidebarBackdrop');
  const fab = document.getElementById('mobileMenuFab');
  if (isDrawerMode()) {
    const opening = !sb.classList.contains('open');
    sb.classList.toggle('open', opening);
    bd.classList.toggle('show', opening);
    if (fab) fab.classList.toggle('drawer-open', opening);
  } else {
    document.body.classList.toggle('sidebar-collapsed');
    safeStorageSet('wowf_sidebar_collapsed', document.body.classList.contains('sidebar-collapsed') ? '1' : '0');
  }
}

function closeDrawer() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebarBackdrop')?.classList.remove('show');
  document.getElementById('mobileMenuFab')?.classList.remove('drawer-open');
}

function forceReloadDashboard() {
  try {
    const url = window.location.pathname + '?v=' + Date.now();
    window.location.replace(url);
  } catch (e) {
    window.location.reload();
  }
}

/* Auto data-label injector for responsive card-tables + 3-way view toggle (auto / card / table) */
let tableMode = safeStorageGet('wowf_table_mode_v2', 'auto');

function injectTableLabels() {
  document.querySelectorAll('.table-wrap table').forEach(tbl => {
    const headers = Array.from(tbl.querySelectorAll('thead th')).map(th => th.textContent.trim());
    tbl.querySelectorAll('tbody tr').forEach(tr => {
      Array.from(tr.children).forEach((td, idx) => {
        if (headers[idx]) td.setAttribute('data-label', headers[idx]);
        if (idx === 0) return;
        const txt = (td.textContent || '').replace(/\u00a0/g, ' ').trim();
        const isEmptyPlaceholder = !txt || txt === '—' || txt === '-' || txt === '–' || txt === '/';
        td.classList.toggle('cell-empty', isEmptyPlaceholder);
        if (!td.querySelector(':scope > .td-val')) {
          const wrap = document.createElement('div');
          wrap.className = 'td-val';
          while (td.firstChild) wrap.appendChild(td.firstChild);
          td.appendChild(wrap);
        }
      });
    });
  });
}

function syncMobileHeaderHeight() {
  const shell = document.getElementById('stickyHeaderShell');
  if (!shell) return;
  if (isDrawerMode()) {
    const h = Math.ceil(shell.getBoundingClientRect().height || 136);
    document.documentElement.style.setProperty('--mobile-header-h', h + 'px');
  } else {
    document.documentElement.style.removeProperty('--mobile-header-h');
  }
}

function initAutoHideHeader() {
  const shell = document.getElementById('stickyHeaderShell');
  if (!shell || window.__wowfAutoHideBound) return;
  window.__wowfAutoHideBound = true;
  syncMobileHeaderHeight();

  let lastY = window.scrollY || 0;
  let ticking = false;

  const update = () => {
    ticking = false;
    const y = Math.max(0, window.scrollY || 0);
    if (!isDrawerMode()) {
      shell.classList.remove('header-hidden');
      lastY = y;
      return;
    }
    const drawerOpen = document.getElementById('sidebar')?.classList.contains('open');
    const searchFocused = document.activeElement && document.activeElement.id === 'globalSearch';
    if (drawerOpen || searchFocused || y <= 16) {
      shell.classList.remove('header-hidden');
      lastY = y;
      return;
    }
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (maxScroll > 0 && y >= maxScroll - 14) {
      lastY = y;
      return;
    }
    const delta = y - lastY;
    if (delta >= 4 && y > 36) {
      shell.classList.add('header-hidden');
      lastY = y;
    } else if (delta <= -3) {
      shell.classList.remove('header-hidden');
      lastY = y;
    }
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', () => {
    syncMobileHeaderHeight();
    if (!isDrawerMode()) shell.classList.remove('header-hidden');
  }, { passive: true });
}

function jumpToTabAnchor(tabId, anchorId) {
  openTab(tabId);
  setTimeout(() => {
    const el = document.getElementById(anchorId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.add('jump-highlight');
    setTimeout(() => el.classList.remove('jump-highlight'), 1800);
  }, 70);
}

function applyTableMode() {
  document.body.classList.remove('force-card-tables', 'force-classic-tables');
  const lbl = document.getElementById('tableModeLabel');
  const btn = document.getElementById('tableModeBtn');
  if (tableMode === 'card') {
    document.body.classList.add('force-card-tables');
    if (lbl) lbl.textContent = '표: 카드형';
    if (btn) btn.classList.add('active');
  } else if (tableMode === 'table') {
    document.body.classList.add('force-classic-tables');
    if (lbl) lbl.textContent = '표: 가로표';
    if (btn) btn.classList.add('active');
  } else {
    if (lbl) lbl.textContent = '표: 자동';
    if (btn) btn.classList.remove('active');
  }
}

function toggleTableMode() {
  tableMode = tableMode === 'auto' ? 'card' : (tableMode === 'card' ? 'table' : 'auto');
  safeStorageSet('wowf_table_mode_v2', tableMode);
  applyTableMode();
}

function syncFilterDrawersForWidth() {
  const narrow = window.innerWidth <= 960;
  ['macroFilterDrawer', 'microFilterDrawer'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.open = !narrow;
  });
}

function copyCode(id, btn) {
  const text = document.getElementById(id).innerText;
  navigator.clipboard.writeText(text).then(() => {
    if (!btn) return;
    const prev = btn.textContent;
    btn.textContent = '복사됨 ✓';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = prev;
      btn.classList.remove('copied');
    }, 1300);
  });
}

/* ===== SIMULATORS ===== */
function applyIntPreset(val) {
  const el = document.getElementById('calcInt');
  if (el) { el.value = val; updateCalc(); }
}

function updateCalc() {
  const hasteEl = document.getElementById('calcHaste');
  if (!hasteEl) return;
  const haste = hasteEl.checked;
  const oil = document.getElementById('calcOil').checked;
  const stacks = parseInt(document.getElementById('calcStacks').value, 10) || 0;
  const intel = parseInt(document.getElementById('calcInt').value, 10) || 0;

  const baseSp = 168 + (oil ? 16 : 0);
  const stackBonus = Math.round(intel * 0.12 * stacks);
  const totalSp = baseSp + stackBonus;
  const nextMana = 104 * (1 + stacks);

  document.getElementById('outSp').textContent = totalSp;
  document.getElementById('outSpDetail').textContent = `기본 ${baseSp}${oil ? '(오일+8)' : ''} + 중첩 보너스 ${stackBonus}`;
  document.getElementById('outMana').textContent = nextMana;

  if (haste) {
    document.getElementById('outWand').textContent = '0.96초';
    document.getElementById('outWandDetail').textContent = '하늘부름 1.10초 ÷ 1.15 (가속 15% 버프)';
  } else {
    document.getElementById('outWand').textContent = '1.10초';
    document.getElementById('outWandDetail').textContent = '하늘부름 1.60초 - 선딜 0.50초 (기본)';
  }
}

function updateStatCalc() {
  const staEl = document.getElementById('stSta');
  if (!staEl) return;
  const sta = parseFloat(staEl.value) || 0;
  const intl = parseFloat(document.getElementById('stInt').value) || 0;
  const spi = parseFloat(document.getElementById('stSpi').value) || 0;
  const haste = Math.max(0, parseFloat(document.getElementById('stHaste').value) || 0);
  const med = parseFloat(document.getElementById('stMed').value) || 0;
  const armorOn = document.getElementById('stMageArmor').checked;

  const hp = Math.round(sta * 10);
  const mp = Math.round(intl * 15);
  document.getElementById('outStaInt').textContent = `+${hp.toLocaleString()} HP / +${mp.toLocaleString()} MP`;
  document.getElementById('outStaIntSub').textContent = `체력 ${sta}×10 · 지능 ${intl}×15 기준`;

  const sp1 = intl * 0.12;
  const sp4 = intl * 0.48;
  const crit60 = (intl / 59.5).toFixed(2);
  document.getElementById('outIntScale').textContent = `+${Math.round(sp1)} ~ +${Math.round(sp4)} 주문력`;
  document.getElementById('outIntCritSub').textContent = `1중첩 +${sp1.toFixed(1)} / 4중첩 +${sp4.toFixed(1)} (Lv.60 치명 +${crit60}%)`;

  const tick2s = 13 + (spi / 4);
  const mp5 = tick2s * 2.5;
  const keepRatio = Math.min(1, med + (armorOn ? 0.5 : 0));
  const combatMp5 = Math.round(mp5 * keepRatio);
  document.getElementById('outSpiRegen').textContent = `2초당 ${tick2s.toFixed(1)} (MP5 ${Math.round(mp5)})`;
  document.getElementById('outSpiCombat').textContent = `시전 중 유지 ${Math.round(keepRatio * 100)}% → 전투 MP5 ${combatMp5}`;

  const gcd = Math.max(1.0, 1.5 / (1 + haste / 100));
  const wandCd = 1.1 / (1 + haste / 100);
  document.getElementById('outHasteGcd').textContent = `GCD ${gcd.toFixed(2)}s`;
  document.getElementById('outHasteCap').textContent = `법봉 ${wandCd.toFixed(2)}s · 최소 GCD 하한 1.00s`;
}

/* ===== MULTI-TAB SAFE SEARCH ===== */
function escapeHtml(str) {
  return str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function filterCards(query) {
  const q = query.trim().toLowerCase();
  const banner = document.getElementById('searchBanner');
  const summary = document.getElementById('searchSummary');
  const matchesWrap = document.getElementById('searchMatches');
  const buttons = document.querySelectorAll('.nav-btn');

  document.querySelectorAll('main .card, main details.fold-card').forEach(c => c.classList.remove('search-hit'));

  if (!q) {
    banner.classList.remove('show');
    matchesWrap.innerHTML = '';
    buttons.forEach(b => b.style.display = 'flex');
    return;
  }

  let matchedTabs = [];
  document.querySelectorAll('main .tab').forEach(tab => {
    const cards = Array.from(tab.querySelectorAll('.card'));
    const folds = Array.from(tab.querySelectorAll('details.fold-card'));
    let hitCount = 0;
    cards.forEach(c => {
      if (c.innerText.toLowerCase().includes(q)) {
        c.classList.add('search-hit');
        hitCount++;
      }
    });
    folds.forEach(f => {
      if (f.innerText.toLowerCase().includes(q)) {
        f.classList.add('search-hit');
        f.open = true;
        hitCount++;
      }
    });
    const textHit = tab.innerText.toLowerCase().includes(q);
    const btn = document.querySelector(`.nav-btn[data-tab="${tab.id}"]`);
    if (textHit) {
      matchedTabs.push({ id: tab.id, title: btn ? btn.getAttribute('data-title') : tab.id, hits: Math.max(1, hitCount) });
      if (btn) btn.style.display = 'flex';
    } else {
      if (btn) btn.style.display = 'none';
    }
  });

  banner.classList.add('show');
  const safeQ = escapeHtml(query);
  if (matchedTabs.length > 0) {
    summary.innerHTML = `"<strong>${safeQ}</strong>" 검색 결과: <strong>${matchedTabs.length}개 섹션</strong> 일치`;
    const activeId = document.querySelector('main .tab.active')?.id;
    const targetId = matchedTabs.some(m => m.id === activeId) ? activeId : matchedTabs[0].id;
    matchesWrap.innerHTML = matchedTabs.map(m =>
      `<button class="hub-chip ${m.id === targetId ? 'active' : ''}" data-tab="${m.id}" onclick="openTab('${m.id}')">${escapeHtml(m.title)} (${m.hits})</button>`
    ).join('');
    if (targetId !== activeId) openTab(targetId);
  } else {
    summary.innerHTML = `"<strong>${safeQ}</strong>"와 일치하는 항목이 없습니다.`;
    matchesWrap.innerHTML = '';
  }
}

function clearSearch() {
  const input = document.getElementById('globalSearch');
  input.value = '';
  filterCards('');
}

/* ===== VERIFIED AZEROTH ATLAS DATA ===== */

let mapState = {
  scale: 1, tx: 0, ty: 0, dragging: false, moved: false, startX: 0, startY: 0,
  layers: { flight: true, ekhub: true, kalimdor: true, dungeon: true, book: true, npc: true },
  selectedId: 'stockade'
};

function createWowMarkerGlyph(node, color, isSel) {
  const ns = 'http://www.w3.org/2000/svg';
  const wrap = document.createElementNS(ns, 'g');
  const aura = document.createElementNS(ns, 'circle');
  aura.setAttribute('class', 'pin-hover-ring');
  aura.setAttribute('r', isSel ? '13.5' : '10');
  aura.setAttribute('fill', isSel ? 'rgba(255,244,200,0.32)' : 'transparent');
  aura.setAttribute('stroke', isSel ? '#fff6cf' : 'transparent');
  aura.setAttribute('stroke-width', isSel ? '2' : '0');
  wrap.appendChild(aura);

  if (node.isCity) {
    const house = document.createElementNS(ns, 'path');
    house.setAttribute('d', 'M-7,-2 L0,-8 L7,-2 L6,6 L-6,6 Z');
    house.setAttribute('fill', '#c7b89c'); house.setAttribute('stroke', '#2a1808'); house.setAttribute('stroke-width', '1.4');
    const roof = document.createElementNS(ns, 'path');
    roof.setAttribute('d', 'M-8.5,-1 L0,-9 L8.5,-1 L6.8,0.8 L0,-5.5 L-6.8,0.8 Z');
    roof.setAttribute('fill', '#695239'); roof.setAttribute('stroke', '#2a1808'); roof.setAttribute('stroke-width', '1');
    const door = document.createElementNS(ns, 'rect');
    door.setAttribute('x', '-2.2'); door.setAttribute('y', '0.5'); door.setAttribute('width', '4.4'); door.setAttribute('height', '5.5'); door.setAttribute('fill', '#3e2712');
    wrap.appendChild(house); wrap.appendChild(roof); wrap.appendChild(door);
    if (node.layer === 'flight') {
      const wing = document.createElementNS(ns, 'path');
      wing.setAttribute('d', 'M4,-5 C8,-8 11,-6 10,-2 C9,1 6,3 4,2 Z');
      wing.setAttribute('fill', '#3ce05c'); wing.setAttribute('stroke', '#113a18'); wing.setAttribute('stroke-width', '1.1');
      wrap.appendChild(wing);
    }
    return wrap;
  }
  if (node.layer === 'flight' || node.layer === 'ekhub' || node.layer === 'kalimdor' || node.layer === 'transit') {
    const wingFill = (node.layer === 'flight' || node.layer === 'transit') ? '#3de05d' : (node.isNeutral ? '#f5c242' : '#4da8ff');
    const wingStroke = (node.layer === 'flight' || node.layer === 'transit') ? '#0e3615' : (node.isNeutral ? '#4a3004' : '#0f2848');
    const wing = document.createElementNS(ns, 'path');
    wing.setAttribute('d', 'M-5,6 C-5,0 -1,-6 6,-8 C7,-4 5,0 3,2 L6,3 C2,5 -1,7 -5,6 Z');
    wing.setAttribute('fill', wingFill); wing.setAttribute('stroke', wingStroke); wing.setAttribute('stroke-width', '1.35'); wing.setAttribute('stroke-linejoin', 'round');
    const mid = document.createElementNS(ns, 'path');
    mid.setAttribute('d', 'M-3,4 C-1,0 2,-3 5,-6'); mid.setAttribute('stroke', '#eaffea'); mid.setAttribute('stroke-width', '0.9'); mid.setAttribute('fill', 'none');
    wrap.appendChild(wing); wrap.appendChild(mid);
    return wrap;
  }
  if (node.layer === 'dungeon' || node.layer === 'poi') {
    const dia = document.createElementNS(ns, 'path');
    dia.setAttribute('d', 'M0,-7.5 L7,0 L0,7.5 L-7,0 Z'); dia.setAttribute('fill', '#9e6fff'); dia.setAttribute('stroke', '#250e4d'); dia.setAttribute('stroke-width', '1.4');
    const core = document.createElementNS(ns, 'circle');
    core.setAttribute('r', '2.3'); core.setAttribute('fill', '#f4ebff');
    wrap.appendChild(dia); wrap.appendChild(core);
    return wrap;
  }
  if (node.layer === 'book' || node.layer === 'quest') {
    const bg = document.createElementNS(ns, 'circle');
    bg.setAttribute('r', '6.2'); bg.setAttribute('fill', '#f2b846'); bg.setAttribute('stroke', '#402604'); bg.setAttribute('stroke-width', '1.4');
    const mark = document.createElementNS(ns, 'text');
    mark.setAttribute('x', '0'); mark.setAttribute('y', '3.5'); mark.setAttribute('text-anchor', 'middle'); mark.setAttribute('font-size', '9.5'); mark.setAttribute('font-weight', '800'); mark.setAttribute('fill', '#2a1804');
    mark.textContent = node.layer === 'quest' ? '!' : '책';
    wrap.appendChild(bg); wrap.appendChild(mark);
    return wrap;
  }
  const dot = document.createElementNS(ns, 'circle');
  dot.setAttribute('r', '5.5'); dot.setAttribute('fill', color || '#39d0d8'); dot.setAttribute('stroke', '#10343a'); dot.setAttribute('stroke-width', '1.4');
  const inner = document.createElementNS(ns, 'circle');
  inner.setAttribute('r', '2'); inner.setAttribute('fill', '#e9ffff');
  wrap.appendChild(dot); wrap.appendChild(inner);
  return wrap;
}

function calcVisualTextWidth(str) {
  let w = 0;
  for (const ch of str) {
    if (/[가-힣]/.test(ch)) w += 9.5;
    else if (ch === ' ') w += 3.0;
    else if (/[()\[\].:·+\-\/,]/.test(ch)) w += 3.8;
    else if (/[A-Z]/.test(ch)) w += 6.8;
    else w += 5.4;
  }
  return w;
}

function drawLeaderCallout(g, labelText, callout, isSel) {
  const ns = 'http://www.w3.org/2000/svg';
  const fontSize = 10.2;
  if (!callout) {
    const tBg = document.createElementNS(ns, 'text');
    tBg.setAttribute('x', '10'); tBg.setAttribute('y', '3.5'); tBg.setAttribute('font-size', fontSize);
    tBg.setAttribute('stroke', 'rgba(246, 233, 200, 0.92)'); tBg.setAttribute('stroke-width', '3.4'); tBg.setAttribute('stroke-linejoin', 'round');
    tBg.textContent = labelText;
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('x', '10'); t.setAttribute('y', '3.5'); t.setAttribute('font-size', fontSize);
    t.setAttribute('fill', isSel ? '#7b190f' : '#241406'); t.textContent = labelText;
    g.appendChild(tBg); g.appendChild(t);
    return;
  }
  const dir = callout.shelf >= 0 ? 1 : -1;
  const rawDx = callout.dx || (dir * 16);
  const dx = dir * Math.min(20, Math.max(12, Math.abs(rawDx)));
  const dy = callout.dy || -16;

  const lineHalo = document.createElementNS(ns, 'polyline');
  lineHalo.setAttribute('fill', 'none'); lineHalo.setAttribute('stroke', 'rgba(248, 237, 210, 0.78)'); lineHalo.setAttribute('stroke-width', '3'); lineHalo.setAttribute('stroke-linejoin', 'round'); lineHalo.setAttribute('stroke-linecap', 'round');
  const line = document.createElementNS(ns, 'polyline');
  line.setAttribute('fill', 'none'); line.setAttribute('stroke', isSel ? '#8c1d12' : '#3a220c'); line.setAttribute('stroke-width', isSel ? '1.8' : '1.3'); line.setAttribute('stroke-linejoin', 'round'); line.setAttribute('stroke-linecap', 'round');

  const tBg = document.createElementNS(ns, 'text');
  tBg.setAttribute('text-anchor', 'middle'); tBg.setAttribute('font-size', fontSize);
  tBg.setAttribute('stroke', 'rgba(248, 236, 206, 0.94)'); tBg.setAttribute('stroke-width', '3.5'); tBg.setAttribute('stroke-linejoin', 'round'); tBg.textContent = labelText;
  const t = document.createElementNS(ns, 'text');
  t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', fontSize);
  t.setAttribute('fill', isSel ? '#82180e' : '#1e1005'); t.textContent = labelText;

  g.appendChild(lineHalo); g.appendChild(line); g.appendChild(tBg); g.appendChild(t);

  let measuredW = 0;
  try { measuredW = t.getComputedTextLength(); } catch (err) { measuredW = 0; }
  const textW = measuredW > 1 ? measuredW : calcVisualTextWidth(labelText);
  const shelfW = Math.ceil(textW) + 6;
  const endX = dx + dir * shelfW;
  const pts = `0,0 ${dx},${dy} ${endX},${dy}`;
  const textX = dx + dir * (shelfW / 2);
  const textY = dy - 4.5;
  lineHalo.setAttribute('points', pts); line.setAttribute('points', pts);
  tBg.setAttribute('x', textX); tBg.setAttribute('y', textY);
  t.setAttribute('x', textX); t.setAttribute('y', textY);
}

function renderMacroZones() {
  const zoneWrap = document.getElementById('macroZones');
  if (!zoneWrap) return;
  const ns = 'http://www.w3.org/2000/svg';
  zoneWrap.innerHTML = '';
  MACRO_ZONES.forEach(z => {
    const g = document.createElementNS(ns, 'g');
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', z.d); p.setAttribute('fill', z.color); p.setAttribute('fill-opacity', '0.9');
    p.setAttribute('stroke', '#472d14'); p.setAttribute('stroke-width', '1.35'); p.setAttribute('stroke-linejoin', 'round');
    p.setAttribute('class', 'zone-poly');
    const title = document.createElementNS(ns, 'title');
    title.textContent = z.hubId ? `${z.name} — 클릭 시 마이크로 맵 열기` : `${z.name} — 클릭 시 거점 정보 보기`;
    p.appendChild(title);
    p.addEventListener('click', e => {
      e.stopPropagation();
      if (mapState.moved) return;
      const autoJump = document.getElementById('autoJumpMicro');
      if (z.hubId && MICRO_MAPS[z.hubId]) {
        if (autoJump && autoJump.checked) { openMicroMap(z.hubId); return; }
        const hubNode = MAP_NODES.find(n => n.id === z.hubId);
        if (hubNode) selectMapNode(hubNode);
        return;
      }
      if (z.nodeId) {
        const node = MAP_NODES.find(n => n.id === z.nodeId);
        if (node) selectMapNode(node);
      }
    });
    const zLbl = document.createElementNS(ns, 'text');
    zLbl.setAttribute('x', z.lx); zLbl.setAttribute('y', z.ly); zLbl.setAttribute('text-anchor', 'middle');
    zLbl.setAttribute('font-size', '8.8'); zLbl.setAttribute('font-weight', '700'); zLbl.setAttribute('fill', 'rgba(34, 19, 6, 0.72)'); zLbl.setAttribute('pointer-events', 'none');
    zLbl.textContent = z.name;
    g.appendChild(p); g.appendChild(zLbl); zoneWrap.appendChild(g);
  });
}

function applyMapTransform() {
  const world = document.getElementById('mapWorld');
  if (!world) return;
  world.setAttribute('transform', `translate(${mapState.tx}, ${mapState.ty}) scale(${mapState.scale})`);
  const lbl = document.getElementById('mapZoomLabel');
  if (lbl) lbl.textContent = `${Math.round(mapState.scale * 100)}%`;
  renderMapMarkers();
}

function renderMapMarkers() {
  const container = document.getElementById('mapMarkers');
  if (!container) return;
  const inv = 1 / Math.sqrt(mapState.scale);
  container.innerHTML = '';
  MAP_NODES.forEach(node => {
    if (!mapState.layers[node.layer]) return;
    const color = LAYER_COLORS[node.layer];
    const isSel = mapState.selectedId === node.id;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'map-pin');
    g.setAttribute('transform', `translate(${node.x}, ${node.y}) scale(${inv})`);
    container.appendChild(g);
    g.appendChild(createWowMarkerGlyph(node, color, isSel));
    drawLeaderCallout(g, node.name, node.callout, isSel);
    g.addEventListener('click', e => {
      e.stopPropagation();
      if (mapState.moved) return;
      const autoJump = document.getElementById('autoJumpMicro');
      if (node.layer === 'flight' && MICRO_MAPS[node.id] && autoJump && autoJump.checked) {
        openMicroMap(node.id); return;
      }
      selectMapNode(node);
    });
  });
}

function renderHubQuickList() {
  const wrap = document.getElementById('hubQuickList');
  if (!wrap) return;
  const groups = [
    { label: '해금 비행 (칼림 5)', filter: n => n.layer === 'flight' && ['ruttheran', 'auberdine', 'stonetalon', 'nijel', 'ratchet'].includes(n.id) },
    { label: '해금 비행 (동부 10)', filter: n => n.layer === 'flight' && !['ruttheran', 'auberdine', 'stonetalon', 'nijel', 'ratchet'].includes(n.id) },
    { label: '기타 거점', filter: n => ['ekhub', 'kalimdor'].includes(n.layer) },
    { label: '던전 · 책 · NPC', filter: n => ['dungeon', 'book', 'npc'].includes(n.layer) }
  ];
  wrap.innerHTML = groups.map(grp => {
    const items = MAP_NODES.filter(grp.filter).map(n =>
      `<button class="hub-chip ${mapState.selectedId === n.id ? 'active' : ''}" onclick="focusMapNode('${n.id}')">${n.name}</button>`
    ).join('');
    return `<div class="hub-row"><span class="hub-row-label">${grp.label}</span>${items}</div>`;
  }).join('');
}

function selectMapNode(node) {
  mapState.selectedId = node.id;
  document.getElementById('inspType').textContent = node.badge;
  document.getElementById('inspTitle').textContent = node.name;
  document.getElementById('inspRegion').textContent = node.region;
  document.getElementById('inspSummary').innerHTML = `<strong>어떤 곳인가:</strong><br>${node.summary}`;
  document.getElementById('inspRoute').innerHTML = `<strong>가는 방법 &amp; 위치:</strong><br>${node.route}`;
  document.getElementById('inspMemo').innerHTML = `<strong>핵심 NPC · 퀘스트 팁:</strong><br>${node.memo}`;
  const microBtn = document.getElementById('inspMicroBtn');
  if (microBtn) {
    if (node.layer === 'flight' && MICRO_MAPS[node.id]) {
      microBtn.style.display = 'block';
      microBtn.textContent = `${node.name} 마이크로 맵 열기 →`;
      microBtn.onclick = () => openMicroMap(node.id);
    } else {
      microBtn.style.display = 'none';
    }
  }
  if (typeof syncInspectorActions === 'function') syncInspectorActions('macro', node);
  renderMapMarkers();
  renderHubQuickList();
}

function focusMapNode(id) {
  const node = MAP_NODES.find(n => n.id === id);
  if (!node) return;
  if (!mapState.layers[node.layer]) {
    mapState.layers[node.layer] = true;
    const cb = document.querySelector(`input[data-layer="${node.layer}"]`);
    if (cb) cb.checked = true;
  }
  const targetScale = Math.max(mapState.scale, 1.85);
  mapState.scale = targetScale;
  mapState.tx = 500 - node.x * targetScale;
  mapState.ty = 310 - node.y * targetScale;
  applyMapTransform();
  selectMapNode(node);
}

function setMapPreset(preset, btn) {
  if (btn) {
    document.querySelectorAll('#mapViewMacro .map-toolbar .map-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  if (preset === 'all') { mapState.scale = 1; mapState.tx = 0; mapState.ty = 0; }
  else if (preset === 'kalimdor') { mapState.scale = 1.65; mapState.tx = 85; mapState.ty = -45; }
  else if (preset === 'ek') { mapState.scale = 1.62; mapState.tx = -680; mapState.ty = -65; }
  applyMapTransform();
}

function zoomMap(factor, cx = 500, cy = 310) {
  const nextScale = Math.min(4.5, Math.max(0.8, mapState.scale * factor));
  const ratio = nextScale / mapState.scale;
  mapState.tx = cx - (cx - mapState.tx) * ratio;
  mapState.ty = cy - (cy - mapState.ty) * ratio;
  mapState.scale = nextScale;
  applyMapTransform();
}

function toggleMapLayer(layer, checked) {
  mapState.layers[layer] = checked;
  const activeCount = Object.values(mapState.layers).filter(Boolean).length;
  const sum = document.querySelector('#macroFilterDrawer summary');
  if (sum) sum.textContent = `레이어 필터 & 범례 (${activeCount}개 활성)`;
  renderMapMarkers();
}

function initInteractiveMap() {
  const vp = document.getElementById('mapViewport');
  const svg = document.getElementById('azerothSvg');
  if (!vp || !svg) return;

  vp.addEventListener('wheel', e => {
    e.preventDefault();
    const rect = svg.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * 1000;
    const cy = ((e.clientY - rect.top) / rect.height) * 620;
    zoomMap(e.deltaY < 0 ? 1.18 : 0.85, cx, cy);
  }, { passive: false });

  vp.addEventListener('pointerdown', e => {
    if (e.target.closest('.map-float-controls')) return;
    mapState.dragging = true; mapState.moved = false;
    mapState.startX = e.clientX; mapState.startY = e.clientY;
  });
  window.addEventListener('pointermove', e => {
    if (!mapState.dragging) return;
    const rect = svg.getBoundingClientRect();
    const dx = ((e.clientX - mapState.startX) / rect.width) * 1000;
    const dy = ((e.clientY - mapState.startY) / rect.height) * 620;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) mapState.moved = true;
    mapState.tx += dx; mapState.ty += dy;
    mapState.startX = e.clientX; mapState.startY = e.clientY;
    applyMapTransform();
  });
  window.addEventListener('pointerup', () => { mapState.dragging = false; });

  renderMacroZones();
  applyMapTransform();
  renderHubQuickList();
}

/* ===== MICRO MAP ===== */

let microState = {
  cityId: 'sw', scale: 1, tx: 0, ty: 0, dragging: false, moved: false, startX: 0, startY: 0,
  layers: { transit: true, npc: true, quest: true, poi: true, hunting: true }, selectedId: null
};

function switchMapMode(mode) {
  document.getElementById('btnModeMacro').classList.toggle('active', mode === 'macro');
  document.getElementById('btnModeMicro').classList.toggle('active', mode === 'micro');
  document.getElementById('mapViewMacro').classList.toggle('active', mode === 'macro');
  document.getElementById('mapViewMicro').classList.toggle('active', mode === 'micro');
  if (mode === 'micro') { renderMicroCityBar(); renderMicroMap(); }
}

function openMicroMap(cityId) {
  if (!MICRO_MAPS[cityId]) return;
  microState.cityId = cityId;
  microState.selectedId = MICRO_MAPS[cityId].items[0].id;
  resetMicroView();
  switchMapMode('micro');
}

function renderMicroCityBar() {
  const bar = document.getElementById('microCityBar');
  if (!bar) return;
  const ekIds = Object.keys(MICRO_MAPS).filter(k => MICRO_MAPS[k].continent === 'ek');
  const kalIds = Object.keys(MICRO_MAPS).filter(k => MICRO_MAPS[k].continent === 'kalimdor');
  const makeBtns = ids => ids.map(cid => `<button class="hub-chip ${cid === microState.cityId ? 'active' : ''}" onclick="openMicroMap('${cid}')">${MICRO_MAPS[cid].name}</button>`).join('');
  bar.innerHTML = `<div class="micro-hub-group"><span class="micro-hub-label">동부왕국 (10)</span>${makeBtns(ekIds)}</div><div class="micro-hub-group"><span class="micro-hub-label">칼림도어 (5)</span>${makeBtns(kalIds)}</div>`;
}

function applyMicroTransform() {
  const world = document.getElementById('microWorld');
  if (!world) return;
  world.setAttribute('transform', `translate(${microState.tx}, ${microState.ty}) scale(${microState.scale})`);
  const lbl = document.getElementById('microZoomLabel');
  if (lbl) lbl.textContent = `${Math.round(microState.scale * 100)}%`;
  renderMicroMarkers();
}

function renderMicroMap() {
  const city = MICRO_MAPS[microState.cityId];
  if (!city) return;
  document.getElementById('microHubBadge').textContent = `${city.name} — ${city.zone}`;
  const bg = document.getElementById('microBackdrop');
  if (bg) {
    let html = `<path d="${city.shape}" fill="${city.fill || '#a9945d'}" stroke="#482e14" stroke-width="2.2" stroke-linejoin="round" />`;
    if (city.terrain) {
      city.terrain.forEach(t => {
        html += `<path d="${t.d}" fill="${t.fill || 'none'}" stroke="${t.stroke || '#4a3017'}" stroke-width="${t.strokeWidth || 1.4}" ${t.strokeDasharray ? `stroke-dasharray="${t.strokeDasharray}"` : ''} opacity="${t.opacity || 0.75}" stroke-linecap="round" stroke-linejoin="round"/>`;
      });
    }
    for (let i = 10; i <= 90; i += 10) {
      html += `<text x="${i * 10}" y="16" fill="rgba(46,27,10,0.62)" font-size="10" font-weight="700" text-anchor="middle">${i}</text>`;
      html += `<text x="12" y="${i * 6.2 + 3}" fill="rgba(46,27,10,0.62)" font-size="10" font-weight="700">${i}</text>`;
    }
    city.labels.forEach(lb => {
      html += `<text x="${lb.x * 10}" y="${lb.y * 6.2}" fill="rgba(40,22,8,0.65)" font-size="12.5" font-weight="800" text-anchor="middle" pointer-events="none">${lb.text}</text>`;
    });
    if (city.exits) {
      city.exits.forEach(ex => {
        const w = Math.ceil(calcVisualTextWidth(ex.label)) + 28;
        html += `<g class="micro-exit-badge" onclick="openMicroMap('${ex.targetHub}')"><rect x="${ex.x - w / 2}" y="${ex.y - 12}" width="${w}" height="24" rx="12" fill="rgba(36,22,10,0.88)" stroke="#d9b672" stroke-width="1.3"/><text x="${ex.x}" y="${ex.y + 4}" fill="#f7e7be" font-size="10.8" font-weight="700" text-anchor="middle">${ex.label}</text></g>`;
      });
    }
    bg.innerHTML = html;
  }
  if (!microState.selectedId || !city.items.some(i => i.id === microState.selectedId)) {
    microState.selectedId = city.items[0].id;
  }
  const selItem = city.items.find(i => i.id === microState.selectedId);
  if (selItem) updateMicroInspector(selItem);
  renderMicroHuntingZones();
  renderMicroMarkers();
  renderMicroQuickList();
}

function renderMicroMarkers() {
  const container = document.getElementById('microMarkers');
  const city = MICRO_MAPS[microState.cityId];
  if (!container || !city) return;
  const inv = 1 / Math.sqrt(microState.scale);
  container.innerHTML = '';
  city.items.forEach(item => {
    if (!microState.layers[item.layer]) return;
    const color = MICRO_COLORS[item.layer];
    const isSel = microState.selectedId === item.id;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'map-pin');
    g.setAttribute('transform', `translate(${item.cx * 10}, ${item.cy * 6.2}) scale(${inv})`);
    container.appendChild(g);
    g.appendChild(createWowMarkerGlyph(item, color, isSel));
    let effCallout = item.callout;
    if (!effCallout) {
      if (item.cx > 72) effCallout = { dx: -16, dy: item.cy < 25 ? 18 : -16, shelf: -1 };
      else if (item.cx < 18) effCallout = { dx: 16, dy: -16, shelf: 1 };
    }
    drawLeaderCallout(g, item.name, effCallout, isSel);
    g.addEventListener('click', e => {
      e.stopPropagation();
      if (microState.moved) return;
      selectMicroItem(item);
    });
  });
}

function renderMicroQuickList() {
  const wrap = document.getElementById('microQuickList');
  const city = MICRO_MAPS[microState.cityId];
  if (!wrap || !city) return;
  const groups = [
    { label: '비행 · 항구 · 포탈', filter: i => i.layer === 'transit' },
    { label: 'NPC · 교관', filter: i => i.layer === 'npc' },
    { label: '퀘스트 (Lv.12+)', filter: i => i.layer === 'quest' },
    { label: '던전 · 책', filter: i => i.layer === 'poi' }
  ];
  wrap.innerHTML = groups.map(grp => {
    const matched = city.items.filter(grp.filter);
    if (matched.length === 0) return '';
    const items = matched.map(i => `<button class="hub-chip ${microState.selectedId === i.id ? 'active' : ''}" onclick="focusMicroItem('${i.id}')">${i.name}</button>`).join('');
    return `<div class="hub-row"><span class="hub-row-label">${grp.label}</span>${items}</div>`;
  }).join('');
}

function updateMicroInspector(item) {
  document.getElementById('microInspType').textContent = item.badge;
  document.getElementById('microInspTitle').textContent = item.name;
  document.getElementById('microInspCoord').textContent = `인게임 좌표: (${item.cx.toFixed(1)}, ${item.cy.toFixed(1)})`;
  document.getElementById('microInspRole').innerHTML = `<strong>어떤 곳 / 누구인가:</strong><br>${item.role}`;
  document.getElementById('microInspDetail').innerHTML = `<strong>수행 목표 / 기능:</strong><br>${item.detail}`;
  document.getElementById('microInspReward').innerHTML = `<strong>보상 / 마법사 팁:</strong><br>${item.reward}`;
  if (typeof syncInspectorActions === 'function') syncInspectorActions('micro', item);
}

function selectMicroItem(item) {
  microState.selectedId = item.id;
  updateMicroInspector(item);
  renderMicroMarkers();
  renderMicroQuickList();
}

function focusMicroItem(id) {
  const city = MICRO_MAPS[microState.cityId];
  const item = city && city.items.find(i => i.id === id);
  if (!item) return;
  microState.layers[item.layer] = true;
  const cb = document.querySelector(`input[data-micro-layer="${item.layer}"]`);
  if (cb) cb.checked = true;
  const targetScale = Math.max(microState.scale, 1.75);
  microState.scale = targetScale;
  microState.tx = 500 - (item.cx * 10) * targetScale;
  microState.ty = 310 - (item.cy * 6.2) * targetScale;
  applyMicroTransform();
  selectMicroItem(item);
}

function zoomMicro(factor, cx = 500, cy = 310) {
  const nextScale = Math.min(4.5, Math.max(0.8, microState.scale * factor));
  const ratio = nextScale / microState.scale;
  microState.tx = cx - (cx - microState.tx) * ratio;
  microState.ty = cy - (cy - microState.ty) * ratio;
  microState.scale = nextScale;
  applyMicroTransform();
}

function resetMicroView() {
  microState.scale = 1; microState.tx = 0; microState.ty = 0;
  applyMicroTransform();
}

function toggleMicroLayer(layer, checked) {
  microState.layers[layer] = checked;
  renderMicroHuntingZones();
  renderMicroMarkers();
}

function initMicroMap() {
  const vp = document.getElementById('microViewport');
  const svg = document.getElementById('microSvg');
  if (!vp || !svg) return;

  vp.addEventListener('wheel', e => {
    e.preventDefault();
    const rect = svg.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * 1000;
    const cy = ((e.clientY - rect.top) / rect.height) * 620;
    zoomMicro(e.deltaY < 0 ? 1.18 : 0.85, cx, cy);
  }, { passive: false });

  vp.addEventListener('pointerdown', e => {
    if (e.target.closest('.map-float-controls')) return;
    microState.dragging = true; microState.moved = false;
    microState.startX = e.clientX; microState.startY = e.clientY;
  });
  window.addEventListener('pointermove', e => {
    if (!microState.dragging) return;
    const rect = svg.getBoundingClientRect();
    const dx = ((e.clientX - microState.startX) / rect.width) * 1000;
    const dy = ((e.clientY - microState.startY) / rect.height) * 620;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) microState.moved = true;
    microState.tx += dx; microState.ty += dy;
    microState.startX = e.clientX; microState.startY = e.clientY;
    applyMicroTransform();
  });
  window.addEventListener('pointerup', () => { microState.dragging = false; });

  renderMicroCityBar();
  renderMicroMap();
}

/* ===== QUEST CHECKLIST ===== */
function toggleQuestCheck(cb) {
  const key = cb.getAttribute('data-qcheck');
  let saved = {}; try { saved = JSON.parse(safeStorageGet('wowf_quest_checks', '{}') || '{}'); } catch (e) {}
  saved[key] = cb.checked;
  safeStorageSet('wowf_quest_checks', JSON.stringify(saved));
  cb.closest('.quest-check').classList.toggle('done', cb.checked);
}

function initQuestChecks() {
  let saved = {}; try { saved = JSON.parse(safeStorageGet('wowf_quest_checks', '{}') || '{}'); } catch (e) {}
  document.querySelectorAll('input[data-qcheck]').forEach(cb => {
    const key = cb.getAttribute('data-qcheck');
    if (key in saved) {
      cb.checked = !!saved[key];
    } else if (cb.defaultChecked) {
      cb.checked = true;
    }
    cb.closest('.quest-check')?.classList.toggle('done', cb.checked);
  });
}

/* ===== KEYBOARD SHORTCUTS & INIT ===== */


/* ===== WOW FOREVER IN-GAME ICON & HOVER TOOLTIP DATABASE ===== */


/* ===== UPGRADE v2.1: MEMPHIS DARK THEME, IN-GAME 3-TREE TALENTS, ROTATION CALC & HUNTING ZONES ===== */
function initMemphisTheme() {
  const btn = document.getElementById('themeToggleBtn');
  if (!btn) return;
  const saved = safeStorageGet('wowf_memphis_theme', 'light');
  applyMemphisTheme(saved);
}
function applyMemphisTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const lbl = document.getElementById('themeToggleLabel');
  if (lbl) lbl.textContent = theme === 'dark' ? '☀️ 라이트' : '🌙 다크';
}
function toggleMemphisTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  const next = cur === 'dark' ? 'light' : 'dark';
  safeStorageSet('wowf_memphis_theme', next);
  applyMemphisTheme(next);
}

/* --- IN-GAME 3-TREE TALENT DATA & INTERACTIVE SIMULATOR (Lv.35 25/0/1 · 신비한 정신 3/5 · 정밀함 1/3) --- */

const TALENT_SIM_STATE = {
  simMode: false,
  unlimited: false,
  clickDir: 1, // 1: +찍기, -1: -빼기
  maxTotal: 51,
  activeSpec: 'arcane',
  activePreset: 'actual'
};

function getTreePoints(specId) {
  return IG_TALENT_TREES[specId].nodes.reduce((sum, n) => sum + n.cur, 0);
}

function getTreePointsBeforeRow(specId, row) {
  return IG_TALENT_TREES[specId].nodes.reduce((sum, n) => sum + (n.r < row ? n.cur : 0), 0);
}

function getTotalTalentPoints() {
  return getTreePoints('arcane') + getTreePoints('fire') + getTreePoints('frost');
}

function findTalentNode(specId, key) {
  return IG_TALENT_TREES[specId]?.nodes.find(n => n.key === key) || null;
}

function getTalentRank(key) {
  for (const specId of Object.keys(IG_TALENT_TREES)) {
    const n = findTalentNode(specId, key);
    if (n) return n.cur;
  }
  return 0;
}

function getTalentLockReason(specId, node) {
  if (TALENT_SIM_STATE.simMode && TALENT_SIM_STATE.unlimited) return '';
  const reasons = [];
  const reqPts = (node.r - 1) * 5;
  const curBefore = getTreePointsBeforeRow(specId, node.r);
  if (curBefore < reqPts) {
    reasons.push(`${IG_TALENT_TREES[specId].name.split(' ')[0]} ${reqPts}pt 필요 (현재 ${curBefore}pt)`);
  }
  if (node.req) {
    const parent = IG_TALENT_TREES[specId].nodes.find(x => x.r === node.req.r && x.c === node.req.c);
    if (parent && parent.cur < parent.max) {
      reasons.push(`선행: ${parent.key} ${parent.max}/${parent.max} 필요`);
    }
  }
  return reasons.join(' · ');
}

function isTalentUnlocked(specId, node) {
  return getTalentLockReason(specId, node) === '';
}

function canDecrementTalent(specId, node) {
  if (node.cur <= 0) return false;
  if (TALENT_SIM_STATE.unlimited) return true;
  const nodes = IG_TALENT_TREES[specId].nodes;
  // Check child prerequisite dependency
  const child = nodes.find(x => x.req && x.req.r === node.r && x.req.c === node.c && x.cur > 0);
  if (child && node.cur - 1 < node.max) return false;
  // Check higher-row tier point integrity
  const maxInvestedRow = nodes.reduce((m, x) => (x.cur > 0 ? Math.max(m, x.r) : m), 0);
  for (let row = node.r + 1; row <= maxInvestedRow; row++) {
    const hasInRow = nodes.some(x => x.r === row && x.cur > 0);
    if (!hasInRow) continue;
    if (getTreePointsBeforeRow(specId, row) - 1 < (row - 1) * 5) return false;
  }
  return true;
}

function syncTalentEntryToWowDb(specId, node) {
  const tree = IG_TALENT_TREES[specId];
  const lockReason = getTalentLockReason(specId, node);
  const unlocked = lockReason === '';
  const statusTxt = node.cur >= node.max
    ? '마스터 완료 ★'
    : (node.cur > 0 ? '투자 중' : (unlocked ? '투자 가능' : `잠김 (${lockReason})`));
  const rows = [
    [`등급: ${node.cur} / ${node.max}`, statusTxt],
    [`위치: ${tree.name}`, `${node.r}티어 ${node.c}열`]
  ];
  if (node.cost) {
    rows.push([node.cost, '액티브 스킬']);
  }
  const effects = [];
  if (node.cur > 0) {
    effects.push(`현재 (${node.cur}/${node.max}): ${node.fmt(node.cur)}`);
  }
  if (node.cur < node.max) {
    effects.push(`다음 (${node.cur + 1}/${node.max}): ${node.fmt(node.cur + 1)}`);
  }
  const stepsSummary = (node.steps && node.steps.length > 1)
    ? '등급별 변화: ' + node.steps.map((s, idx) => (idx + 1 === node.cur ? `[${idx+1}:${s}]` : `${idx+1}:${s}`)).join(' → ')
    : '';
  const simHint = TALENT_SIM_STATE.simMode
    ? (TALENT_SIM_STATE.unlimited ? '🔓 무제한 편집 ON — 클릭 +1 / 우클릭·Shift클릭 -1' : '🧪 편집 ON — 클릭 +1 / 우클릭·Shift클릭 -1')
    : '💡 클릭하면 즉시 편집 모드로 전환되어 포인트 조절 가능! (우클릭 -1)';

  WOW_DB[node.key] = {
    en: node.en || node.key,
    kind: `${tree.name} · ${node.r}티어 ${node.c}열`,
    quality: 'talent',
    icon: node.icon,
    rows,
    effects,
    desc: stepsSummary,
    note: simHint
  };
}

function getActiveTalentMods() {
  const rSubtlety = getTalentRank('신비한 미묘함');
  const rResil = getTalentRank('신비한 인내');
  const rWand = getTalentRank('마법봉 전문화');
  const rAbsorb = getTalentRank('마법 흡수');
  const rClear = getTalentRank('신비한 정신집중');
  const rBarrage = getTalentRank('화살 탄막');
  const rImpact = getTalentRank('신비한 충돌');
  const rMed = getTalentRank('신비한 명상');
  const rMind = getTalentRank('신비한 정신');
  const rInstab = getTalentRank('신비한 불안정성');
  const rAP = getTalentRank('신비의 마법 강화');
  const rPoM = getTalentRank('냉정');

  const rIncin = getTalentRank('소각');
  const rAccel = getTalentRank('촉진제');
  const rIgnite = getTalentRank('작열');
  const rBurnSoul = getTalentRank('불타는 영혼');
  const rPyro = getTalentRank('불덩이 작렬');
  const rImpFbl = getTalentRank('화염 작렬 연마');
  const rImpScorch = getTalentRank('불태우기 연마');
  const rHeatUp = getTalentRank('열기');
  const rMasterElem = getTalentRank('원소 마법의 대가');
  const rCritMass = getTalentRank('화염 결집');
  const rBlastWave = getTalentRank('화염 폭풍');
  const rFirePow = getTalentRank('화염 마법 강화');
  const rCombust = getTalentRank('발화');

  const rImpFb = getTalentRank('얼음 화살 연마');
  const rElemHit = getTalentRank('정밀함');
  const rIceShards = getTalentRank('얼음 파편');
  const rIceLance = getTalentRank('얼음 창');
  const rShatter = getTalentRank('산산조각');
  const rFoF = getTalentRank('서리의 손가락');
  const rIceBar = getTalentRank('얼음 보호막');

  return {
    rSubtlety, rResil, rWand, rAbsorb, rClear, rBarrage, rImpact, rMed, rMind, rInstab, rAP, rPoM,
    rIncin, rAccel, rIgnite, rBurnSoul, rPyro, rImpFbl, rImpScorch, rHeatUp, rMasterElem, rCritMass, rBlastWave, rFirePow, rCombust,
    rImpFb, rElemHit, rIceShards, rIceLance, rShatter, rFoF, rIceBar,
    intPct: rMind * 0.02,
    arcaneCritBonus: 0.50 * (1 + rMind * 0.20),
    frostCritBonus: 0.50 * (1 + rIceShards * 0.20),
    armorFromIntPct: rResil * 0.25,
    spellPen: [0, 8, 15][rSubtlety] || 0,
    allRes: rAbsorb * 5,
    meditation: [0, 0.17, 0.33, 0.50][rMed] || 0,
    wandPct: [0, 13, 25][rWand] || 0,
    allDmgPct: rInstab * 0.01,
    allCritPct: rInstab * 1.0,
    arcaneExtraCrit: rImpact * 2.0,
    abFblExtraCrit: rIncin * 2.0,
    fireExtraCrit: rCritMass * 2.0,
    fireDmgPct: rFirePow * 0.04, // 최대 4중첩(효과당 1/2/3%, 최대 4/8/12%)
    fireBlastCd: 8.0 - rImpFbl * 1.0,
    fireBlastRange: 20 + ([0, 8, 15][rImpFbl] || 0),
    wrathCastReduce: rAccel * 0.1,
    frostCastReduce: rImpFb * 0.1,
    frostDmgPct: rIceBar ? 0.15 : 0,
    elemHitPct: rElemHit * 2.0,
    shatterPct: [0, 17, 33, 50][rShatter] || 0
  };
}

function renderTalentImpactSummary() {
  const grid = document.getElementById('talentImpactGrid');
  const tags = document.getElementById('talentActiveTags');
  const badge = document.getElementById('talentImpactBadge');
  if (!grid || !tags) return;

  const m = getActiveTalentMods();
  const baseInt = Number(document.getElementById('stInt')?.value) || 215;
  const baseSpi = Number(document.getElementById('stSpi')?.value) || 135;
  const baseGenSp = Number(document.getElementById('stGenSp')?.value) || 333;
  const baseArcSp = Number(document.getElementById('stArcSp')?.value) || 0;
  const baseCrit = Number(document.getElementById('stCrit')?.value) || 6.48;
  const mageArmor = document.getElementById('stMageArmor')?.checked ? 0.50 : 0;

  // Baseline Lv.53 (2027-01-02 02:20 /ce 순수 노버프 실측: HP 1,822 / MP 4,056 · 체 69 · 지 215 · 정 135 · 방어 650 · 전학파 SP +333 · 치명 6.48% · 27/16/1)
  const rawIntBase = baseInt / 1.10;
  const effInt = Math.round(rawIntBase * (1 + m.intPct));
  const intDelta = effInt - baseInt;
  const effMp = 4056 + (effInt - 215) * 15;
  const baseMp = 4056 + (baseInt - 215) * 15;
  const armorBonus = Math.round(effInt * m.armorFromIntPct);
  const effArmor = 650 + armorBonus;

  const outCastMp5 = Math.round(((13 + baseSpi / 4) * 2.5) * 10) / 10;
  const combatKeep = Math.min(1, m.meditation + mageArmor);
  const baseCombatKeep = Math.min(1, 0.50 + mageArmor);
  const combatMp5 = outCastMp5 * combatKeep + 14; // 장비 고정 MP5 +14 (수도두건 8 + 데카 6)
  const baseCombatMp5 = outCastMp5 * baseCombatKeep + 14;

  const critFromInt = intDelta * 0.03;
  const effAllCrit = baseCrit + (m.allCritPct - 1.0) + critFromInt;
  const effAbCrit = effAllCrit + m.abFblExtraCrit + m.arcaneExtraCrit;
  const effArcCritMult = 1 + m.arcaneCritBonus;

  const totalArcSp = baseGenSp + baseArcSp;
  const deltaArc = totalArcSp - 333;
  const deltaGen = baseGenSp - 333;
  const allMul = 1 + m.allDmgPct;
  const abStep = effInt * 0.12;
  const ab0 = (287.7 + deltaArc * 0.4286) * allMul;
  const ab0Base = (287.7 + deltaArc * 0.4286) * 1.01;
  const ab0Exp = ab0 * (1 + (effAbCrit / 100) * m.arcaneCritBonus);
  const ab0BaseExp = ab0Base * (1 + ((baseCrit + 12.0) / 100) * 1.00);

  const awDmg = ((603.0 + deltaArc) + effMp * 0.05) * allMul;
  const awBase = ((603.0 + deltaArc) + baseMp * 0.05) * 1.01;
  const awCast = Math.max(1.0, 3.5 - m.wrathCastReduce);

  const wandAvg = 75.0 * (1 + m.wandPct / 100);
  const fblDmg = (517.7 + deltaGen * 0.4286) * allMul * (1 + m.fireDmgPct);
  const fblBase = (517.7 + deltaGen * 0.4286) * 1.01;

  const dBadge = (diff, unit, digits = 0) => {
    if (Math.abs(diff) < 0.05) return '';
    const sign = diff > 0 ? '+' : '';
    return `<span class="ti-delta ${diff > 0 ? 'up' : 'down'}">${sign}${diff.toFixed(digits)}${unit}</span>`;
  };

  if (badge) {
    if (!TALENT_SIM_STATE.simMode) {
      badge.textContent = '실제 Lv.53 기준 (27/16/1)';
      badge.className = 'badge verified';
    } else if (TALENT_SIM_STATE.unlimited) {
      badge.textContent = '🔓 무제한 시뮬레이션 반영 중';
      badge.className = 'badge warn';
    } else {
      badge.textContent = '🧪 시뮬레이션 실시간 반영 중';
      badge.className = 'badge arcane';
    }
  }

  const cards = [
    {
      lbl: '지능 / 최대 마나',
      val: `${effInt} 지능 · ${Math.round(effMp).toLocaleString()} MP`,
      delta: dBadge(intDelta, ' 지능'),
      sub: `신비한 정신 +${Math.round(m.intPct*100)}% (비작4 +${abStep.toFixed(1)} SP/중첩)`,
      changed: intDelta !== 0
    },
    {
      lbl: '전투 시전 MP5 (장비 +14 포함)',
      val: `${combatMp5.toFixed(1)} MP5 (${Math.round(combatKeep*100)}%)`,
      delta: dBadge(combatMp5 - baseCombatMp5, '', 1),
      sub: `정신력 ${Math.round(outCastMp5 * combatKeep * 10) / 10} + 수도두건 8 + 데카 6`,
      changed: Math.abs(combatMp5 - baseCombatMp5) >= 0.05
    },
    {
      lbl: '비작 치명타율 & 적중',
      val: `${effAbCrit.toFixed(1)}% · 적중 +${m.elemHitPct}%`,
      delta: dBadge(m.elemHitPct - 2.0, '%적중'),
      sub: `공용 ${effAllCrit.toFixed(2)}% · 배율 ×${Math.round(effArcCritMult*100)}% · 정밀함 ${m.rElemHit}/3`,
      changed: Math.abs(effAbCrit - (baseCrit + 12.0)) >= 0.05 || Math.abs(m.elemHitPct - 2.0) >= 0.1 || Math.abs(effArcCritMult - 2.0) >= 0.01
    },
    {
      lbl: '비전 작렬(4) (0중 기대값)',
      val: `~${Math.round(ab0)} (기대 ${Math.round(ab0Exp)})`,
      delta: dBadge(ab0Exp - ab0BaseExp, ' dmg'),
      sub: `주문 피해 +${Math.round(m.allDmgPct*100)}%${m.rAP ? ' · 신마강 ON 시 +30%' : ''}`,
      changed: Math.abs(ab0Exp - ab0BaseExp) >= 0.5
    },
    {
      lbl: '비전 격노(3) (시전 · 피해)',
      val: `~${Math.round(awDmg)} (${awCast.toFixed(1)}초)`,
      delta: dBadge(awDmg - awBase, ' dmg'),
      sub: `최대 마나 5% (+${Math.round(effMp*0.05)} SP)${m.wrathCastReduce ? ' · 촉진제 단축!' : ''}`,
      changed: Math.abs(awDmg - awBase) >= 0.5 || m.wrathCastReduce > 0
    },
    {
      lbl: '관통 · 방어 · 샛별 법봉 · 화작6',
      val: `관통 ${m.spellPen} · 방어 ${effArmor}`,
      delta: dBadge(armorBonus, ' 방어'),
      sub: `법봉 ~${wandAvg.toFixed(1)}(+${m.wandPct}%) · 화작6 ~${Math.round(fblDmg)}(쿨 ${m.fireBlastCd.toFixed(0)}s · ${m.fireBlastRange}m)`,
      changed: m.spellPen !== 15 || armorBonus !== 0 || m.wandPct !== 0 || Math.abs(fblDmg - fblBase) >= 0.5 || m.fireBlastCd !== 6.0
    }
  ];

  grid.innerHTML = cards.map(c => `
    <div class="ti-card ${c.changed ? 'changed' : ''}">
      <div class="ti-lbl">${c.lbl}</div>
      <div class="ti-val">${c.val}${c.delta}</div>
      <div class="ti-sub">${c.sub}</div>
    </div>
  `).join('');

  const activeEffects = [];
  if (m.rPoM) activeEffects.push('⚡ 냉정 (Off-GCD 즉시 시전)');
  if (m.rAP) activeEffects.push('🔥 신비의 마법 강화 (+30% 피해 / 15초)');
  if (m.rClear) activeEffects.push(`✨ 정신집중(번뜩임) ${m.rClear*2}%`);
  if (m.rBarrage) activeEffects.push(`☄️ 화살 탄막 (비작 ${m.rBarrage*20}% / 기타 ${m.rBarrage*10}%)`);
  if (m.allRes) activeEffects.push(`🛡️ 모든 저항 +${m.allRes}`);
  if (m.elemHitPct) activeEffects.push(`🎯 모든 주문 적중 +${m.elemHitPct}% (동렙 빗나감 ${Math.max(0, 4 - m.elemHitPct)}%)`);
  if (m.rIncin) activeEffects.push(`🔥 소각 (불태·화작·비작·얼창 치명 +${m.rIncin*2}%)`);
  if (m.fireExtraCrit) activeEffects.push(`💥 화염 결집 (화염 치명 +${m.fireExtraCrit}%)`);
  if (m.rIgnite) activeEffects.push(`🌋 작열 (+${m.rIgnite*8}% 4초 DoT)`);
  if (m.rHeatUp) activeEffects.push('🔥 열기 (불작 -25%/중 · 화작 확정 +1중)');
  if (m.rImpFbl) activeEffects.push(`⚡ 화염 작렬 연마 (쿨 ${m.fireBlastCd}초 · ${m.fireBlastRange}m)`);
  if (m.rImpScorch) activeEffects.push(`🔥 불태우기 연마 (화염 취약 +15%)`);
  if (m.rBurnSoul) activeEffects.push(`🛡️ 불타는 영혼 (밀림 ${[0,23,47,70][m.rBurnSoul]}% · 위협 -${m.rBurnSoul*10}%)`);
  if (m.rMasterElem) activeEffects.push(`💧 원소 마법의 대가 (치명 마나 ${m.rMasterElem*10}% 환급)`);
  if (m.fireDmgPct) activeEffects.push(`🔥 화염 마법 강화 (최대 +${Math.round(m.fireDmgPct*100)}%)`);
  if (m.rBlastWave) activeEffects.push('💥 화염 폭풍 (즉시 광역 + 6초 감속)');
  if (m.rCombust) activeEffects.push('☀️ 발화 (3분 쿨 치명 누적)');
  if (m.frostDmgPct) activeEffects.push(`❄️ 얼음 보호막 (냉기 +15~20%)`);
  if (m.rIceShards) activeEffects.push(`🧊 냉기 치명배율 ${150 + m.rIceShards*10}%`);
  if (m.rIceLance) activeEffects.push('❄️ 얼음 창 (빙결 +300%)');
  if (m.rFoF) activeEffects.push(`🧊 서리의 손가락 (다음 ${m.rFoF}회 빙결 판정)`);
  if (m.shatterPct) activeEffects.push(`❄️ 산산조각 (빙결 치명 +${m.shatterPct}%)`);
  if (m.frostCastReduce) activeEffects.push(`⏱️ 얼음 화살 -${m.frostCastReduce.toFixed(1)}초`);

  tags.innerHTML = activeEffects.map(t => `<span class="ti-tag ${TALENT_SIM_STATE.simMode ? 'boost' : ''}">${t}</span>`).join('');
}

function updateTalentChromeUI() {
  const aPts = getTreePoints('arcane');
  const fPts = getTreePoints('fire');
  const frPts = getTreePoints('frost');
  const total = aPts + fPts + frPts;
  const reqLv = total > 0 ? total + 9 : 10;

  const sumEl = document.getElementById('igBuildSummary');
  if (sumEl) sumEl.textContent = `${aPts} / ${fPts} / ${frPts}`;
  const setPts = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setPts('specTabPts-arcane', aPts);
  setPts('specTabPts-fire', fPts);
  setPts('specTabPts-frost', frPts);

  const modeBadge = document.getElementById('igModeBadge');
  const simBar = document.getElementById('talentSimBar');
  const ptsTxt = document.getElementById('talentSimPtsText');
  const legendTip = document.getElementById('igLegendTip');

  if (simBar) {
    simBar.classList.toggle('active', TALENT_SIM_STATE.simMode);
    simBar.classList.toggle('unlim-on', TALENT_SIM_STATE.simMode && TALENT_SIM_STATE.unlimited);
  }
  if (modeBadge) {
    if (!TALENT_SIM_STATE.simMode) {
      modeBadge.textContent = '✅ Lv.53 (44pt · 27/16/1)';
      modeBadge.className = 'badge verified';
    } else if (TALENT_SIM_STATE.unlimited) {
      modeBadge.textContent = `🔓 무제한 (${total}pt)`;
      modeBadge.className = 'badge warn';
    } else {
      const pInfo = (typeof TALENT_PRESETS !== 'undefined' && TALENT_SIM_STATE.activePreset && TALENT_PRESETS[TALENT_SIM_STATE.activePreset])
        ? TALENT_PRESETS[TALENT_SIM_STATE.activePreset] : null;
      modeBadge.textContent = pInfo && pInfo.id !== 'actual'
        ? `🧪 ${pInfo.label}`
        : `🧪 시뮬레이션 (요구 Lv.${reqLv})`;
      modeBadge.className = 'badge arcane';
    }
  }
  if (ptsTxt) {
    ptsTxt.innerHTML = TALENT_SIM_STATE.unlimited
      ? `무제한 투자: <strong>${total}pt</strong> <small>(트리 순서·포인트 한도 해제됨)</small>`
      : `투자: <strong>${total}</strong> / ${TALENT_SIM_STATE.maxTotal}pt &middot; 요구 <strong>Lv.${reqLv}</strong> <small>(현재 실제 Lv.53 · 27/16/1 비화법)</small>`;
  }
  if (legendTip) {
    legendTip.textContent = TALENT_SIM_STATE.simMode
      ? '좌클릭 +1 · 우클릭/Shift클릭 -1 · 호버 시 실시간 등급 툴팁!'
      : '노드 클릭 시 자동 편집 ON · 호버 시 인게임(1.60.1) 등급별 툴팁!';
  }

  document.querySelectorAll('.talent-preset-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.preset === TALENT_SIM_STATE.activePreset);
  });

  // Sync Char Stat Lab stMed dropdown when simulating
  const medSel = document.getElementById('stMed');
  if (medSel) {
    const m = getActiveTalentMods();
    const targetVal = m.meditation === 0 ? '0' : m.meditation.toFixed(2);
    if (medSel.value !== targetVal) medSel.value = targetVal;
  }

  renderTalentImpactSummary();
  if (typeof updateCharStatLab === 'function') updateCharStatLab();
}

function renderInGameTalentTrees() {
  const mount = document.getElementById('igTalentMount');
  if (!mount) return;
  let html = '';
  Object.entries(IG_TALENT_TREES).forEach(([specId, tree]) => {
    tree.pts = getTreePoints(specId);
    tree.nodes.forEach(n => syncTalentEntryToWowDb(specId, n));

    const cellX = c => (c - 0.5) * 25;
    const cellY = r => (r - 0.5) * (100 / 7);
    const arrowSvg = tree.arrows.map(a => {
      const parent = tree.nodes.find(n => n.r === a.r1 && n.c === a.c1);
      const child = tree.nodes.find(n => n.r === a.r2 && n.c === a.c2);
      const isActive = TALENT_SIM_STATE.unlimited || (parent && parent.cur >= parent.max && child && isTalentUnlocked(specId, child));
      const x1 = cellX(a.c1);
      const y1 = cellY(a.r1) + 4.8;
      const y2 = cellY(a.r2) - 5.2;
      const stroke = isActive ? '#ffd100' : 'rgba(180,190,210,0.45)';
      const head = `${x1-1.9},${y2-2.2} ${x1+1.9},${y2-2.2} ${x1},${y2+0.6}`;
      return `<line x1="${x1}" y1="${y1}" x2="${x1}" y2="${y2-1.4}" stroke="${stroke}" stroke-width="1.35" stroke-linecap="round"/>
              <polygon points="${head}" fill="${stroke}"/>`;
    }).join('');

    const slotsHtml = tree.nodes.map(n => {
      const unlocked = isTalentUnlocked(specId, n);
      const state = n.cur >= n.max ? 'maxed' : (n.cur > 0 ? 'partial' : (unlocked ? 'available' : 'locked'));
      const safeKey = escapeHtml(n.key);
      const jsKey = n.key.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      return `<div class="ig-slot ${state} sim-clickable" style="grid-column:${n.c};grid-row:${n.r};" data-wow="${safeKey}" data-spec="${specId}" tabindex="0" aria-label="${safeKey} ${n.cur}/${n.max}" onclick="onTalentSlotClick('${specId}','${jsKey}',event)" oncontextmenu="return onTalentSlotContext('${specId}','${jsKey}',event)">
        <img src="${WOW_ICON_BASE}${n.icon}.jpg" alt="${safeKey}" loading="lazy" onerror="this.style.display='none'">
        <span class="ig-rank">${n.cur}/${n.max}</span>
      </div>`;
    }).join('');

    html += `<div class="ig-talent-panel ${TALENT_SIM_STATE.activeSpec === specId ? 'active' : ''}" id="igTree-${specId}">
      <div class="ig-talent-frame ${tree.bg}">
        <div class="ig-tree-header">
          <span class="tree-title-left"><img src="${WOW_ICON_BASE}${tree.icon}.jpg" alt=""><span>${tree.name}</span></span>
          <span class="tree-hdr-right">
            <span><strong style="color:#ffd100;">${tree.pts}</strong>pt</span>
            ${tree.pts > 0 ? `<button type="button" class="tree-reset-btn" onclick="clearSingleTalentTree('${specId}')" title="${tree.name} 트리 초기화">↺</button>` : ''}
          </span>
        </div>
        <div class="ig-tree-stage">
          <svg class="ig-arrows-svg" viewBox="0 0 100 100" preserveAspectRatio="none">${arrowSvg}</svg>
          <div class="ig-talent-grid">${slotsHtml}</div>
        </div>
      </div>
    </div>`;
  });
  mount.innerHTML = html;
  updateTalentChromeUI();
}

function ensureTalentSimEnabled() {
  if (!TALENT_SIM_STATE.simMode) {
    TALENT_SIM_STATE.simMode = true;
    const sEl = document.getElementById('talentSimToggle');
    if (sEl) sEl.checked = true;
  }
}

function adjustTalentRank(specId, key, delta, ev) {
  ensureTalentSimEnabled();
  const node = findTalentNode(specId, key);
  if (!node) return false;
  let changed = false;
  if (delta > 0) {
    if (node.cur < node.max && isTalentUnlocked(specId, node)) {
      if (TALENT_SIM_STATE.unlimited || getTotalTalentPoints() < TALENT_SIM_STATE.maxTotal) {
        node.cur += 1;
        changed = true;
      }
    }
  } else if (delta < 0) {
    if (canDecrementTalent(specId, node)) {
      node.cur -= 1;
      changed = true;
    }
  }
  if (changed) {
    TALENT_SIM_STATE.activePreset = 'custom';
    renderInGameTalentTrees();
    const entry = resolveWowEntry(key);
    const updatedSlot = document.querySelector(`.ig-slot[data-spec="${specId}"][data-wow="${CSS.escape ? CSS.escape(key) : key}"]`);
    if (entry && updatedSlot) {
      activeWowTarget = updatedSlot;
      renderWowTooltip(entry);
      if (ev && typeof ev.clientX === 'number' && ev.clientX > 0) {
        positionWowTooltip(ev.clientX, ev.clientY, updatedSlot.getBoundingClientRect());
      } else {
        positionWowTooltip(null, null, updatedSlot.getBoundingClientRect());
      }
    }
  }
  return changed;
}

function onTalentSlotClick(specId, key, ev) {
  if (ev) ev.stopPropagation();
  const delta = (ev && ev.shiftKey) ? -1 : TALENT_SIM_STATE.clickDir;
  const changed = adjustTalentRank(specId, key, delta, ev);
  if (!changed) {
    const entry = resolveWowEntry(key);
    const slot = ev?.currentTarget;
    if (entry && slot) {
      activeWowTarget = slot;
      renderWowTooltip(entry);
      positionWowTooltip(null, null, slot.getBoundingClientRect());
    }
  }
}

function onTalentSlotContext(specId, key, ev) {
  if (ev) ev.preventDefault();
  adjustTalentRank(specId, key, -1, ev);
  return false;
}

function clearSingleTalentTree(specId) {
  ensureTalentSimEnabled();
  if (!IG_TALENT_TREES[specId]) return;
  IG_TALENT_TREES[specId].nodes.forEach(n => { n.cur = 0; });
  TALENT_SIM_STATE.activePreset = 'custom';
  renderInGameTalentTrees();
}

function applyTalentPreset(presetId) {
  if (typeof TALENT_PRESETS === 'undefined' || !TALENT_PRESETS[presetId]) return;
  const preset = TALENT_PRESETS[presetId];
  if (presetId === 'actual' || !preset.ranks) {
    TALENT_SIM_STATE.simMode = false;
    TALENT_SIM_STATE.unlimited = false;
    TALENT_SIM_STATE.activePreset = 'actual';
    const sEl = document.getElementById('talentSimToggle'); if (sEl) sEl.checked = false;
    const uEl = document.getElementById('talentUnlimToggle'); if (uEl) uEl.checked = false;
    restoreActualTalentsDataOnly();
  } else {
    ensureTalentSimEnabled();
    TALENT_SIM_STATE.unlimited = false;
    const uEl = document.getElementById('talentUnlimToggle'); if (uEl) uEl.checked = false;
    TALENT_SIM_STATE.activePreset = presetId;
    Object.entries(IG_TALENT_TREES).forEach(([specId, tree]) => {
      const specMap = preset.ranks[specId] || {};
      tree.nodes.forEach(n => { n.cur = specMap[n.key] || 0; });
    });
  }
  if (preset.focusSpec) {
    TALENT_SIM_STATE.activeSpec = preset.focusSpec;
    document.querySelectorAll('.spec-tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.spec === preset.focusSpec);
    });
  }
  renderInGameTalentTrees();
}

function jumpToTalentPreset(presetId, focusSpec) {
  openTab('tab-talent');
  applyTalentPreset(presetId);
  if (focusSpec) {
    TALENT_SIM_STATE.activeSpec = focusSpec;
    renderInGameTalentTrees();
  }
  const el = document.getElementById('talentEditorCard');
  if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}

function copyTalentBuildText(btn) {
  const aPts = getTreePoints('arcane');
  const fPts = getTreePoints('fire');
  const frPts = getTreePoints('frost');
  const total = aPts + fPts + frPts;
  const reqLv = total > 0 ? total + 9 : 10;
  const lines = [`[WoW Forever 1.60.1 마법사 특성: ${aPts}/${fPts}/${frPts} (총 ${total}pt · 요구 Lv.${reqLv})]`];
  Object.entries(IG_TALENT_TREES).forEach(([specId, tree]) => {
    const picked = tree.nodes.filter(n => n.cur > 0).map(n => `${n.key}(${n.cur}/${n.max})`);
    if (picked.length) lines.push(`- ${tree.name} ${tree.pts}pt: ${picked.join(', ')}`);
  });
  const text = lines.join('\n');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      if (btn) { const old = btn.textContent; btn.textContent = '✅ 복사됨!'; setTimeout(() => { btn.textContent = old; }, 1400); }
    }).catch(() => {});
  }
}

function toggleTalentSim(on) {
  TALENT_SIM_STATE.simMode = Boolean(on);
  if (!TALENT_SIM_STATE.simMode) {
    TALENT_SIM_STATE.unlimited = false;
    TALENT_SIM_STATE.activePreset = 'actual';
    const uEl = document.getElementById('talentUnlimToggle');
    if (uEl) uEl.checked = false;
    restoreActualTalentsDataOnly();
  }
  renderInGameTalentTrees();
}

function toggleTalentUnlimited(on) {
  TALENT_SIM_STATE.unlimited = Boolean(on);
  if (TALENT_SIM_STATE.unlimited && !TALENT_SIM_STATE.simMode) {
    TALENT_SIM_STATE.simMode = true;
    const sEl = document.getElementById('talentSimToggle');
    if (sEl) sEl.checked = true;
  }
  renderInGameTalentTrees();
}

function setTalentClickDir(dir) {
  TALENT_SIM_STATE.clickDir = dir < 0 ? -1 : 1;
  document.getElementById('simDirAdd')?.classList.toggle('active', TALENT_SIM_STATE.clickDir > 0);
  document.getElementById('simDirSub')?.classList.toggle('active', TALENT_SIM_STATE.clickDir < 0);
}

function restoreActualTalentsDataOnly() {
  Object.values(IG_TALENT_TREES).forEach(tree => {
    tree.nodes.forEach(n => { n.cur = n.base; });
  });
}

function resetTalentSimToActual() {
  applyTalentPreset('actual');
}

function clearTalentSimAll() {
  ensureTalentSimEnabled();
  Object.values(IG_TALENT_TREES).forEach(tree => {
    tree.nodes.forEach(n => { n.cur = 0; });
  });
  TALENT_SIM_STATE.activePreset = 'custom';
  renderInGameTalentTrees();
}

function switchTalentTree(specId, btn) {
  TALENT_SIM_STATE.activeSpec = specId;
  document.querySelectorAll('.spec-tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.ig-talent-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById('igTree-' + specId);
  if (panel) panel.classList.add('active');
  hideWowTooltip();
}

/* --- LIVE ROTATION DAMAGE & DPS CALCULATOR (Lv.28 Grounded) --- */

/* --- MICRO MAP HUNTING ZONE OVERLAYS & ONE-CLICK JUMPS --- */

let highlightedHuntZoneId = null;

function renderMicroHuntingZones() {
  const wrap = document.getElementById('microHuntingZones');
  if (!wrap) return;
  wrap.innerHTML = '';
  if (microState.layers.hunting === false) return;
  const zones = MICRO_HUNTING_ZONES[microState.cityId] || [];
  const ns = 'http://www.w3.org/2000/svg';
  zones.forEach(z => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'micro-hunt-zone' + (highlightedHuntZoneId === z.id ? ' highlighted' : ''));
    const cx = z.cx * 10, cy = z.cy * 6.2, rx = z.rx * 10, ry = z.ry * 6.2;

    const el = document.createElementNS(ns, 'ellipse');
    el.setAttribute('cx', cx); el.setAttribute('cy', cy);
    el.setAttribute('rx', rx); el.setAttribute('ry', ry);
    el.setAttribute('fill', z.color); el.setAttribute('fill-opacity', '0.24');
    el.setAttribute('stroke', z.color); el.setAttribute('stroke-width', '2.5');
    el.setAttribute('stroke-dasharray', '8,5');
    g.appendChild(el);

    const label = `${z.name} (${z.lv})`;
    const w = Math.max(118, label.length * 7.8 + 18);
    const pill = document.createElementNS(ns, 'rect');
    pill.setAttribute('x', cx - w / 2); pill.setAttribute('y', cy - 11);
    pill.setAttribute('width', w); pill.setAttribute('height', 22);
    pill.setAttribute('rx', 11);
    pill.setAttribute('fill', 'rgba(18, 12, 8, 0.86)');
    pill.setAttribute('stroke', z.color); pill.setAttribute('stroke-width', '1.6');
    g.appendChild(pill);

    const txt = document.createElementNS(ns, 'text');
    txt.setAttribute('x', cx); txt.setAttribute('y', cy + 4);
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('fill', '#fff9eb');
    txt.setAttribute('font-size', '10.6');
    txt.setAttribute('font-weight', '800');
    txt.textContent = label;
    g.appendChild(txt);

    g.addEventListener('click', e => {
      e.stopPropagation();
      if (microState.moved) return;
      focusMicroHuntZone(z);
    });
    wrap.appendChild(g);
  });
}

function focusMicroHuntZone(z) {
  highlightedHuntZoneId = z.id;
  document.getElementById('microInspType').textContent = `사냥터 영역 · ${z.lv}`;
  document.getElementById('microInspTitle').textContent = z.name;
  document.getElementById('microInspCoord').textContent = `핵심 영역 좌표: (${z.cx.toFixed(1)}, ${z.cy.toFixed(1)}) 주변`;
  document.getElementById('microInspRole').innerHTML = `<strong>사냥터 위치 &amp; 특징:</strong><br>${z.role}`;
  document.getElementById('microInspDetail').innerHTML = `<strong>전투 &amp; 파밍 포인트:</strong><br>${z.detail}`;
  document.getElementById('microInspReward').innerHTML = `<strong>보상 / 비전 마법사 팁:</strong><br>${z.reward}`;
  const targetScale = Math.max(microState.scale, 1.55);
  microState.scale = targetScale;
  microState.tx = 500 - (z.cx * 10) * targetScale;
  microState.ty = 310 - (z.cy * 6.2) * targetScale;
  applyMicroTransform();
  renderMicroHuntingZones();
}

function jumpToMicroZone(cityId, zoneId) {
  openTab('tab-maps');
  if (!MICRO_MAPS[cityId]) return;
  microState.layers.hunting = true;
  const cb = document.querySelector('input[data-micro-layer="hunting"]');
  if (cb) cb.checked = true;
  openMicroMap(cityId);
  const z = (MICRO_HUNTING_ZONES[cityId] || []).find(item => item.id === zoneId);
  if (z) {
    setTimeout(() => focusMicroHuntZone(z), 40);
  }
}

function jumpToMicroItem(cityId, itemId) {
  openTab('tab-maps');
  if (!MICRO_MAPS[cityId]) return;
  openMicroMap(cityId);
  setTimeout(() => focusMicroItem(itemId), 40);
}

function jumpToMacroNode(nodeId) {
  openTab('tab-maps');
  switchMapMode('macro');
  setTimeout(() => {
    focusMapNode(nodeId);
    const vp = document.getElementById('mapViewport');
    if (vp) vp.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 40);
}

function jumpAtlasMicroItem(cityId, itemId) {
  openTab('tab-maps');
  if (!MICRO_MAPS[cityId]) return;
  openMicroMap(cityId);
  setTimeout(() => {
    focusMicroItem(itemId);
    const vp = document.getElementById('microViewport');
    if (vp) vp.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 40);
}

/* ===== UNIFIED ATLAS SEARCH, /WAY COPY & FAVORITES (2026-12-30) ===== */
let atlasIndex = [];
let atlasSearchState = { query: '', cat: 'all', cont: 'all', showAll: false };

const ATLAS_SYNONYMS = {
  '마부': '마법부여 안노라 키타 코델',
  '마법부여': '마부 안노라 키타 코델',
  '무두': '무두질 마리스 드라크',
  '무두질': '무두 마리스 드라크',
  '응급': '응급치료 데네브 쇼이나',
  '요리': '산드리나 스티븐',
  '낚시': '헤밍 리랜드',
  '오염': '오염된 식물 세나리온 등불 고약 노래꽃 채찍뿌리 어둠용풀 바람꽃 아라탄드리스 에메랄드 성소 악령의 숲',
  '노래꽃': '오염된 식물 에메랄드 성소 아라탄드리스 악령의 숲',
  '채찍뿌리': '오염된 식물 에메랄드 성소 아라탄드리스 악령의 숲',
  '어둠용': '오염된 식물 에메랄드 성소 아라탄드리스 악령의 숲',
  '배': '부두 항구 선착장 선박 정기선',
  '항구': '배 부두 선착장 선박',
  '인던': '던전',
  '포탈': '차원문 지하철',
  '책': '도서관 사서 가리온',
  '경매': '경매장 은행',
  '말': '탈것 수습 타기 벌목지 랜들 케이티'
};

function extractFirstCoord(text) {
  if (!text) return '';
  const m = String(text).match(/(\d{1,2}(?:\.\d)?)\s*[,\s]\s*(\d{1,2}(?:\.\d)?)/);
  if (!m) return '';
  const x = parseFloat(m[1]), y = parseFloat(m[2]);
  if (isNaN(x) || isNaN(y) || x > 100 || y > 100) return '';
  return `${m[1]} ${m[2]}`;
}

function getAtlasFavs() {
  try {
    const arr = JSON.parse(safeStorageGet('wowf_map_favs_v1', '[]') || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}

function saveAtlasFavs(arr) {
  safeStorageSet('wowf_map_favs_v1', JSON.stringify(arr));
}

function copyWayText(coordStr, btnEl) {
  if (!coordStr) return;
  const cmd = `/way ${coordStr.replace(/,/g, ' ').replace(/\s+/g, ' ').trim()}`;
  const done = () => {
    if (!btnEl) return;
    const prev = btnEl.dataset.prevLabel || btnEl.textContent;
    btnEl.dataset.prevLabel = prev;
    btnEl.textContent = '✅ 복사됨!';
    btnEl.classList.add('copied');
    clearTimeout(btnEl._copyTimer);
    btnEl._copyTimer = setTimeout(() => {
      btnEl.textContent = btnEl.dataset.prevLabel || '📋 /way';
      btnEl.classList.remove('copied');
    }, 1400);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(cmd).then(done).catch(() => fallbackCopyText(cmd, done));
  } else {
    fallbackCopyText(cmd, done);
  }
}

function fallbackCopyText(text, cb) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    if (cb) cb();
  } catch (e) {}
}

function buildAtlasSearchIndex() {
  const list = [];
  const kalIds = new Set(['ruttheran', 'auberdine', 'stonetalon', 'nijel', 'ratchet']);
  const catColors = { transit: '#37d655', dungeon: '#b589ff', npc: '#39d0d8', quest: '#f0b449', book: '#f59e0b', hunting: '#ef4444' };
  const catLabels = { transit: '비행·선박', dungeon: '던전', npc: '교관·상인', quest: '퀘스트', book: '도서관 책', hunting: '사냥터' };

  if (typeof MAP_NODES !== 'undefined') {
    MAP_NODES.forEach(n => {
      const cont = (n.region && n.region.includes('칼림도어')) || n.layer === 'kalimdor' || kalIds.has(n.id) ? 'kalimdor' : 'ek';
      let cat = 'npc';
      if (n.layer === 'flight' || n.layer === 'ekhub' || n.layer === 'kalimdor') cat = 'transit';
      else if (n.layer === 'dungeon') cat = 'dungeon';
      else if (n.layer === 'book') cat = 'book';
      else if (n.layer === 'npc') cat = 'npc';
      const coord = extractFirstCoord(n.region) || extractFirstCoord(n.route) || extractFirstCoord(n.memo);
      list.push({
        uid: `macro:${n.id}`,
        kind: 'macro',
        nodeId: n.id,
        name: n.name,
        cat,
        catLabel: catLabels[cat],
        color: catColors[cat],
        cont,
        contLabel: cont === 'kalimdor' ? '칼림도어' : '동부왕국',
        zone: n.region || '',
        coord,
        coordDisp: coord ? coord.replace(' ', ', ') : '',
        desc: n.summary || n.memo || '',
        extra: `${n.badge || ''} ${n.route || ''} ${n.memo || ''}`,
        searchBlob: `${n.name} ${n.eng || ''} ${n.region || ''} ${n.badge || ''} ${n.summary || ''} ${n.route || ''} ${n.memo || ''}`.toLowerCase()
      });
    });
  }

  if (typeof MICRO_MAPS !== 'undefined') {
    Object.keys(MICRO_MAPS).forEach(cityId => {
      const city = MICRO_MAPS[cityId];
      const cont = city.continent === 'kalimdor' ? 'kalimdor' : 'ek';
      (city.items || []).forEach(it => {
        let cat = 'npc';
        if (it.layer === 'transit') cat = 'transit';
        else if (it.layer === 'quest') cat = 'quest';
        else if (it.layer === 'poi') {
          cat = (it.name.includes('책') || (it.badge && it.badge.includes('도서관'))) ? 'book' : 'dungeon';
        }
        const coord = `${it.cx.toFixed(1)} ${it.cy.toFixed(1)}`;
        list.push({
          uid: `micro:${cityId}:${it.id}`,
          kind: 'micro',
          cityId,
          itemId: it.id,
          name: it.name,
          cat,
          catLabel: catLabels[cat],
          color: catColors[cat],
          cont,
          contLabel: cont === 'kalimdor' ? '칼림도어' : '동부왕국',
          zone: `${city.name} (${it.cx.toFixed(1)}, ${it.cy.toFixed(1)})`,
          coord,
          coordDisp: `${it.cx.toFixed(1)}, ${it.cy.toFixed(1)}`,
          desc: it.role || it.detail || '',
          extra: `${it.badge || ''} ${it.detail || ''} ${it.reward || ''}`,
          searchBlob: `${it.name} ${it.eng || ''} ${city.name} ${city.zone || ''} ${it.badge || ''} ${it.role || ''} ${it.detail || ''} ${it.reward || ''}`.toLowerCase()
        });
      });
    });
  }

  if (typeof MICRO_HUNTING_ZONES !== 'undefined') {
    Object.keys(MICRO_HUNTING_ZONES).forEach(cityId => {
      const city = (typeof MICRO_MAPS !== 'undefined' && MICRO_MAPS[cityId]) ? MICRO_MAPS[cityId] : null;
      const cont = city && city.continent === 'kalimdor' ? 'kalimdor' : 'ek';
      (MICRO_HUNTING_ZONES[cityId] || []).forEach(hz => {
        const coord = `${Number(hz.cx).toFixed(1)} ${Number(hz.cy).toFixed(1)}`;
        list.push({
          uid: `hunt:${cityId}:${hz.id}`,
          kind: 'hunt',
          cityId,
          zoneId: hz.id,
          name: `${hz.name} (${hz.lv})`,
          cat: 'hunting',
          catLabel: '사냥터',
          color: catColors.hunting,
          cont,
          contLabel: cont === 'kalimdor' ? '칼림도어' : '동부왕국',
          zone: `${city ? city.name : cityId} 인근 (${Number(hz.cx).toFixed(1)}, ${Number(hz.cy).toFixed(1)})`,
          coord,
          coordDisp: `${Number(hz.cx).toFixed(1)}, ${Number(hz.cy).toFixed(1)}`,
          desc: hz.role || hz.detail || '',
          extra: `${hz.detail || ''} ${hz.reward || ''}`,
          searchBlob: `${hz.name} ${hz.lv || ''} ${city ? city.name : ''} ${hz.role || ''} ${hz.detail || ''} ${hz.reward || ''}`.toLowerCase()
        });
      });
    });
  }

  atlasIndex = list;
  const cntBadge = document.getElementById('atlasIndexCount');
  if (cntBadge) cntBadge.textContent = `총 ${list.length}개 위치·NPC 인덱싱 ✅`;
}

function escapeHtmlSafe(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function matchesAtlasQuery(entry, q) {
  if (!q) return true;
  const tokens = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return tokens.every(tok => {
    if (entry.searchBlob.includes(tok)) return true;
    const syn = ATLAS_SYNONYMS[tok];
    if (syn) {
      return syn.split(/\s+/).some(s => entry.searchBlob.includes(s));
    }
    return false;
  });
}

function renderAtlasSearchResults() {
  const wrap = document.getElementById('atlasSearchResults');
  const sum = document.getElementById('atlasResultsSummary');
  const dirBtn = document.getElementById('atlasDirToggleBtn');
  if (!wrap || !sum) return;

  const { query, cat, cont, showAll } = atlasSearchState;
  const isActive = Boolean(query.trim()) || cat !== 'all' || cont !== 'all' || showAll;

  if (dirBtn) {
    dirBtn.textContent = showAll ? '📁 전체 목록 접기' : `📋 전체 목록 펼치기 (${atlasIndex.length})`;
  }

  if (!isActive) {
    wrap.hidden = true;
    wrap.innerHTML = '';
    sum.textContent = `총 ${atlasIndex.length}개 거점·던전·NPC·사냥터 인덱싱 완료 — 검색어 또는 필터를 선택하세요.`;
    return;
  }

  const matched = atlasIndex.filter(e => {
    if (cat !== 'all' && e.cat !== cat) return false;
    if (cont !== 'all' && e.cont !== cont) return false;
    return matchesAtlasQuery(e, query);
  });

  const favSet = new Set(getAtlasFavs());
  // Prioritize favorites, then name match over body match
  const qLow = query.trim().toLowerCase();
  matched.sort((a, b) => {
    const af = favSet.has(a.uid) ? 1 : 0;
    const bf = favSet.has(b.uid) ? 1 : 0;
    if (af !== bf) return bf - af;
    if (qLow) {
      const an = a.name.toLowerCase().includes(qLow) ? 1 : 0;
      const bn = b.name.toLowerCase().includes(qLow) ? 1 : 0;
      if (an !== bn) return bn - an;
    }
    return 0;
  });

  sum.innerHTML = `검색 결과 <strong>${matched.length}건</strong>` + (matched.length > 36 ? ' <span style="opacity:0.78;">(상위 36건 표시 · 검색어로 좁혀보세요)</span>' : '');
  wrap.hidden = false;

  if (matched.length === 0) {
    wrap.innerHTML = `<div class="atlas-empty">일치하는 위치나 NPC가 없습니다. 다른 키워드(예: <strong>마부</strong>, <strong>오염된 식물</strong>, <strong>알카즈</strong>, <strong>배</strong>)로 검색해 보세요.</div>`;
    return;
  }

  wrap.innerHTML = matched.slice(0, 36).map(e => {
    const isFav = favSet.has(e.uid);
    const wayBtn = e.coord
      ? `<button type="button" class="atlas-way-btn" onclick="copyWayText('${e.coord}', this)" title="/way ${e.coord} 복사">📋 /way</button>`
      : '';
    return `<div class="atlas-res-card">
      <div class="atlas-res-head">
        <span class="atlas-res-title"><span class="atlas-dot" style="background:${e.color};"></span><strong>${escapeHtmlSafe(e.name)}</strong></span>
        <span class="atlas-res-badges">
          <span class="atlas-mini-badge">${e.contLabel} · ${e.catLabel}</span>
          ${e.coordDisp ? `<span class="atlas-coord-pill">${e.coordDisp}</span>` : ''}
        </span>
      </div>
      <div class="atlas-res-zone">${escapeHtmlSafe(e.zone)}</div>
      <div class="atlas-res-desc">${escapeHtmlSafe(e.desc)}</div>
      <div class="atlas-res-actions">
        <button type="button" class="atlas-jump-btn" onclick="jumpAtlasEntry('${e.uid}')">🗺️ 지도에서 보기</button>
        ${wayBtn}
        <button type="button" class="atlas-fav-btn ${isFav ? 'active' : ''}" onclick="toggleAtlasFav('${e.uid}')" title="즐겨찾기 고정">${isFav ? '★' : '☆'}</button>
      </div>
    </div>`;
  }).join('');
}

function renderAtlasFavBar() {
  const bar = document.getElementById('atlasFavBar');
  if (!bar) return;
  const favs = getAtlasFavs().map(uid => atlasIndex.find(e => e.uid === uid)).filter(Boolean);
  if (favs.length === 0) {
    bar.hidden = true;
    bar.innerHTML = '';
    return;
  }
  bar.hidden = false;
  bar.innerHTML = `<span class="atlas-tag-lbl">★ 즐겨찾기 (${favs.length})</span>` + favs.map(e =>
    `<span class="atlas-fav-chip"><button type="button" class="atlas-fav-jump" onclick="jumpAtlasEntry('${e.uid}')">${escapeHtmlSafe(e.name)}${e.coordDisp ? ` (${e.coordDisp})` : ''}</button><button type="button" class="atlas-fav-del" onclick="toggleAtlasFav('${e.uid}')" title="즐겨찾기 해제">&times;</button></span>`
  ).join('');
}

function jumpAtlasEntry(uid) {
  const entry = atlasIndex.find(e => e.uid === uid);
  if (!entry) return;
  if (entry.kind === 'macro') {
    switchMapMode('macro');
    setTimeout(() => {
      focusMapNode(entry.nodeId);
      const vp = document.getElementById('mapViewport');
      if (vp) vp.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 30);
  } else if (entry.kind === 'micro') {
    jumpAtlasMicroItem(entry.cityId, entry.itemId);
  } else if (entry.kind === 'hunt') {
    jumpToMicroZone(entry.cityId, entry.zoneId);
    setTimeout(() => {
      const vp = document.getElementById('microViewport');
      if (vp) vp.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }
}

function toggleAtlasFav(uid) {
  const favs = getAtlasFavs();
  const idx = favs.indexOf(uid);
  if (idx >= 0) favs.splice(idx, 1);
  else favs.unshift(uid);
  saveAtlasFavs(favs);
  renderAtlasFavBar();
  renderAtlasSearchResults();
  // Sync inspector star buttons if visible
  if (mapState.selectedId) {
    const n = MAP_NODES.find(x => x.id === mapState.selectedId);
    if (n) syncInspectorActions('macro', n);
  }
  const city = MICRO_MAPS[microState.cityId];
  if (city && microState.selectedId) {
    const it = city.items.find(x => x.id === microState.selectedId);
    if (it) syncInspectorActions('micro', it);
  }
}

function syncInspectorActions(mode, obj) {
  const favSet = new Set(getAtlasFavs());
  if (mode === 'macro') {
    const uid = `macro:${obj.id}`;
    const coord = extractFirstCoord(obj.region) || extractFirstCoord(obj.route) || extractFirstCoord(obj.memo);
    const wBtn = document.getElementById('inspWayBtn');
    const fBtn = document.getElementById('inspFavBtn');
    if (wBtn) {
      wBtn.hidden = !coord;
      wBtn.dataset.coord = coord || '';
      wBtn.textContent = '📋 /way';
      wBtn.classList.remove('copied');
    }
    if (fBtn) {
      fBtn.dataset.uid = uid;
      const isF = favSet.has(uid);
      fBtn.textContent = isF ? '★' : '☆';
      fBtn.classList.toggle('active', isF);
    }
  } else if (mode === 'micro') {
    const uid = `micro:${microState.cityId}:${obj.id}`;
    const coord = `${obj.cx.toFixed(1)} ${obj.cy.toFixed(1)}`;
    const wBtn = document.getElementById('microInspWayBtn');
    const fBtn = document.getElementById('microInspFavBtn');
    if (wBtn) {
      wBtn.hidden = false;
      wBtn.dataset.coord = coord;
      wBtn.textContent = '📋 /way';
      wBtn.classList.remove('copied');
    }
    if (fBtn) {
      fBtn.dataset.uid = uid;
      const isF = favSet.has(uid);
      fBtn.textContent = isF ? '★' : '☆';
      fBtn.classList.toggle('active', isF);
    }
  }
}

function copyCurrentInspectorWay(mode) {
  const btn = document.getElementById(mode === 'macro' ? 'inspWayBtn' : 'microInspWayBtn');
  if (btn && btn.dataset.coord) copyWayText(btn.dataset.coord, btn);
}

function toggleCurrentInspectorFav(mode) {
  const btn = document.getElementById(mode === 'macro' ? 'inspFavBtn' : 'microInspFavBtn');
  if (btn && btn.dataset.uid) toggleAtlasFav(btn.dataset.uid);
}

function onAtlasSearchInput(val) {
  atlasSearchState.query = val || '';
  const clr = document.getElementById('atlasSearchClear');
  if (clr) clr.hidden = !atlasSearchState.query.trim();
  renderAtlasSearchResults();
}

function clearAtlasSearch() {
  const inp = document.getElementById('atlasSearchInput');
  if (inp) { inp.value = ''; inp.focus(); }
  atlasSearchState.query = '';
  const clr = document.getElementById('atlasSearchClear');
  if (clr) clr.hidden = true;
  renderAtlasSearchResults();
}

function quickAtlasSearch(term) {
  const inp = document.getElementById('atlasSearchInput');
  if (inp) inp.value = term;
  atlasSearchState.cat = 'all';
  atlasSearchState.cont = 'all';
  document.querySelectorAll('#atlasCatPills .atlas-fpill').forEach(b => b.classList.toggle('active', b.dataset.cat === 'all'));
  document.querySelectorAll('#atlasContPills .atlas-cpill').forEach(b => b.classList.toggle('active', b.dataset.cont === 'all'));
  onAtlasSearchInput(term);
}

function setAtlasCatFilter(cat, btn) {
  atlasSearchState.cat = cat;
  document.querySelectorAll('#atlasCatPills .atlas-fpill').forEach(b => b.classList.toggle('active', b === btn));
  renderAtlasSearchResults();
}

function setAtlasContFilter(cont, btn) {
  atlasSearchState.cont = cont;
  document.querySelectorAll('#atlasContPills .atlas-cpill').forEach(b => b.classList.toggle('active', b === btn));
  renderAtlasSearchResults();
}

function toggleAtlasAllResults() {
  atlasSearchState.showAll = !atlasSearchState.showAll;
  renderAtlasSearchResults();
}

function initAtlasSearch() {
  buildAtlasSearchIndex();
  renderAtlasFavBar();
  renderAtlasSearchResults();
  const defNode = MAP_NODES.find(n => n.id === 'alcaz') || MAP_NODES[0];
  if (defNode && !mapState.selectedId) {
    selectMapNode(defNode);
  }
}


/* ===== UPGRADE v2.2: LIVE REALTIME DPS & INTERACTIVE COMBO SIMULATOR ===== */

let comboList = DEFAULT_COMBOS.map(c => ({ ...c, seq: [...c.seq] }));
let customComboCounter = 5;

function getSimEnv() {
  const haste = document.getElementById('rotHasteCb')?.checked ? 1.15 : 1.0;
  const oil = document.getElementById('rotOilCb')?.checked ? 16 : 0;
  const food = document.getElementById('rotFoodCb')?.checked ? 22 : 0;
  const abStackGlobal = !!document.getElementById('rotAbStackCb')?.checked;
  return { haste, oil, food, extraSp: oil + food, abStackGlobal, wrathMpExtra: 0, abStepSp: 25.80 };
}

function calcComboMetrics(combo, env) {
  const useAbStack = !!(env.abStackGlobal || combo.abStackOn);
  let stacks = 0;
  let totalMana = 0;
  let totalDmg = 0;
  let totalTime = 0;
  let usedBarrage = false;

  // Determine which step receives Clearcasting (highest non-free mana spell)
  let ccIdx = -1;
  if (combo.clearcast) {
    let bestMana = -1;
    let simSt = stacks;
    let simBar = false;
    combo.seq.forEach((sid, idx) => {
      const sp = SIM_SPELLS[sid];
      if (!sp) return;
      let m = (sp.stacksAB && useAbStack) ? sp.mana * (1 + simSt) : sp.mana;
      if (sp.isMissiles && combo.barrage && !simBar) { m = 0; simBar = true; }
      if (m > bestMana) { bestMana = m; ccIdx = idx; }
      if (sp.stacksAB && useAbStack) simSt = Math.min(4, simSt + 1);
    });
  }

  const steps = combo.seq.map((sid, idx) => {
    const sp = SIM_SPELLS[sid];
    if (!sp) return null;
    const curStack = useAbStack ? stacks : 0;
    // Verified in-game (2026-11-20): Arcane Blast Spell Damage stacks apply to ALL spell schools (Fire/Frost/Arcane), excluding wand.
    const extraSp = env.extraSp + (sp.school !== 'wand' ? curStack * env.abStepSp : 0);
    let dmg = sp.baseDmg + extraSp * sp.coeff;
    if (sid === 'aw') dmg += env.wrathMpExtra;

    let time = sp.cast / env.haste;
    let mana = (sp.stacksAB && useAbStack) ? sp.mana * (1 + curStack) : sp.mana;
    let tag = '';
    let tagFree = false;

    if (sp.isMissiles && combo.barrage && !usedBarrage) {
      usedBarrage = true;
      time = (sp.cast * 0.5) / env.haste;
      mana = 0;
      tag = `탄막 ${time.toFixed(1)}s`;
      tagFree = true;
    } else if (idx === ccIdx && mana > 0) {
      mana = 0;
      tag = '정집 0';
      tagFree = true;
    } else if (curStack > 0 && sp.school !== 'wand') {
      tag = `${curStack}중`;
    }

    if (sp.stacksAB && useAbStack) stacks = Math.min(4, stacks + 1);

    totalMana += mana;
    totalDmg += dmg;
    totalTime += time;
    return { sid, sp, dmg: Math.round(dmg), mana, time, tag, tagFree };
  }).filter(Boolean);

  const dps = totalTime > 0 ? totalDmg / totalTime : 0;
  const dpm = totalMana > 0 ? totalDmg / totalMana : (totalDmg > 0 ? Infinity : 0);
  return { steps, totalMana, totalDmg: Math.round(totalDmg), totalTime, dps, dpm, endStacks: stacks, useAbStack };
}

function formatSpellDpm(dmg, mana, suffix = '') {
  if (mana <= 0) return dmg > 0 ? '<strong style="color:var(--verified);">∞ (무료)</strong>' : '—';
  const val = (dmg / mana).toFixed(2);
  return suffix ? `${val} DPM ${suffix}` : `<strong>${val} DPM</strong>`;
}

function renderSingleSpellTable() {
  const tbody = document.getElementById('rotSpellTableBody');
  if (!tbody) return;
  const env = getSimEnv();
  const pill = document.getElementById('rotEffectivePill');
  if (pill) {
    const hStr = env.haste > 1 ? '가속 +15% · ' : '';
    const buffs = [];
    if (env.oil > 0) buffs.push('오일+16');
    if (env.food > 0) buffs.push('놀래기+22');
    const bStr = buffs.length ? ` (${buffs.join('+')})` : ' (바닐라)';
    pill.textContent = `${hStr}전학파 SP +${333 + env.extraSp}${bStr} · Lv.53 비화법(27/16/1) + 주문 작렬(+65 SP) 실측 ✅`;
  }

  const mkToggle = (key) => {
    const st = ROW_AB_STACKS[key] || 0;
    return `<button class="ab-stack-toggle ${st > 0 ? 'on' : ''}" onclick="cycleRowAbStack('${key}')" title="클릭하여 비전 작렬 중첩(0~4) 전환">비작 ${st === 0 ? 'OFF' : st + '중'}</button>`;
  };

  const stAb = ROW_AB_STACKS.ab || 0;
  const stAw = ROW_AB_STACKS.aw || 0;
  const stAm = ROW_AB_STACKS.am || 0;
  const stAmb = ROW_AB_STACKS.amb || 0;
  const stFbl = ROW_AB_STACKS.fbl || 0;
  const stPyro = ROW_AB_STACKS.pyro || 0;
  const stSc = ROW_AB_STACKS.sc || 0;
  const stFfb = ROW_AB_STACKS.ffb || 0;
  const stAe = ROW_AB_STACKS.ae || 0;
  const stFb1 = ROW_AB_STACKS.fb1 || 0;

  const abMana = 145 * (1 + stAb);
  const abDmg = Math.round(290.6 + (env.extraSp + stAb * env.abStepSp) * 0.4329);
  const fblDmg = Math.round(522.9 + (env.extraSp + stFbl * env.abStepSp) * 0.4329);
  const pyroDmg = Math.round(1141.4 + (env.extraSp + stPyro * env.abStepSp) * 1.717);
  const pyroDirect = Math.round((745 + (env.extraSp + stPyro * env.abStepSp)) * 1.01);
  const amDmg = 1035.3 + (env.extraSp + stAm * env.abStepSp) * 1.01;
  const ambDmg = 1035.3 + (env.extraSp + stAmb * env.abStepSp) * 1.01;
  const awDmg = Math.round(813.9 + (env.extraSp + stAw * env.abStepSp) * 1.01);
  const scDmg = Math.round(301.7 + (env.extraSp + stSc * env.abStepSp) * 0.4329);
  const aeDmg = Math.round(245.0 + (env.extraSp + stAe * env.abStepSp) * 0.1443);
  const ffbDmg = Math.round(416.5 + (env.extraSp + stFfb * env.abStepSp) * 0.8657);
  const fb1Dmg = Math.round(130.7 + (env.extraSp + stFb1 * env.abStepSp) * 0.3333);

  const rows = [
    {
      name: `<code>불덩이 작렬</code> <em>(6 레벨 · <code>열기</code> 3중 🔥)</em> ${mkToggle('pyro')}`,
      mana: '335',
      time: `<strong>${(1.5 / env.haste).toFixed(2)}초</strong> <em>(기본 6초)</em>`,
      coeff: '<span class="coeff-pill fire-only">170%</span> <em style="font-size:11px;">+65 SP 최대 수혜 (+120↑!)</em>',
      dmg: `<strong>~${pyroDmg}</strong> <em>(즉발 ~${pyroDirect} + DoT ~${pyroDmg - pyroDirect} · 치명+작열 ~${Math.round(pyroDirect * 2.1 + (pyroDmg - pyroDirect))} 🔥)</em>`,
      dps: `<strong style="color:#dc2626;">${(pyroDmg / (1.5 / env.haste)).toFixed(1)} DPS 🔥</strong>`,
      dpm: formatSpellDpm(pyroDmg, 335)
    },
    {
      name: `<code>신비한 화살</code> <em>(6 레벨 · <code>화살 탄막</code>)</em> ${mkToggle('amb')}`,
      mana: '<strong style="color:var(--verified);">0 (무료)</strong>',
      time: `<strong>${(2.5 / env.haste).toFixed(2)}초</strong>`,
      coeff: '<span class="coeff-pill">100%</span> <em style="font-size:11px;">계시 제약 해방 → 즉시 발사!</em>',
      dmg: `<strong>${Math.round(ambDmg).toLocaleString()}</strong> <em>(발당 ~${(ambDmg/5).toFixed(1)} &times; 5 · 1,000 돌파!)</em>`,
      dps: `<strong style="color:var(--arcane);">${(ambDmg / (2.5 / env.haste)).toFixed(1)} DPS 🔥</strong>`,
      dpm: formatSpellDpm(ambDmg, 0)
    },
    {
      name: `<code>화염 작렬</code> <em>(6 레벨 · 6초 쿨 · 35m)</em> ${mkToggle('fbl')}`,
      mana: '280',
      time: '즉시 (' + (1.5 / env.haste).toFixed(2) + 's GCD)',
      coeff: '<span class="coeff-pill fire-only">42.9%</span> <em style="font-size:11px;">소각 치명 16.5% · 열기 확정 +1중</em>',
      dmg: `<strong>~${fblDmg}</strong> <em>(치명+작열 ~${Math.round(fblDmg * 2.1)} + 열기 +2중${stFbl > 0 ? ' · +' + Math.round(stFbl * env.abStepSp * 0.4329) : ''})</em>`,
      dps: `<strong style="color:#dc2626;">${(fblDmg / (1.5 / env.haste)).toFixed(1)} DPS</strong>`,
      dpm: formatSpellDpm(fblDmg, 280)
    },
    {
      name: `<code>비전 격노</code> <em>(3 레벨 · 6초 쿨)</em> ${mkToggle('aw')}`,
      mana: '305',
      time: (3.5 / env.haste).toFixed(2) + '초',
      coeff: '<span class="coeff-pill">100%</span> <em style="font-size:11px;">전학파 +333 + 마나5%(+203 SP!)</em>',
      dmg: `<strong>~${awDmg}</strong> <em>(Lv.52 대비 +93↑ · 200% 치명 ~${(awDmg * 2).toLocaleString()}!${stAw > 0 ? ' · +' + Math.round(stAw * env.abStepSp * 1.01) : ''})</em>`,
      dps: `<strong>${(awDmg / (3.5 / env.haste)).toFixed(1)} DPS</strong>`,
      dpm: formatSpellDpm(awDmg, 305)
    },
    {
      name: `<code>비전 작렬</code> <em>(4 레벨 · 주력)</em> ${mkToggle('ab')}`,
      mana: `<strong>~${abMana}</strong>` + (stAb > 0 ? ` <em>(${stAb}중 &times;${1+stAb})</em>` : ' <em>(기본마나 15%)</em>'),
      time: (1.5 / env.haste).toFixed(2) + '초',
      coeff: '<span class="coeff-pill">42.9%</span> <em style="font-size:11px;">전학파 +25.8 SP/중 · 치명 18.5%</em>',
      dmg: `<strong>~${abDmg}</strong>` + (stAb > 0 ? ` <em>(+${Math.round(stAb * env.abStepSp * 0.4329)})</em>` : ' <em>(탄막 40% · 4중 +103.2 SP!)</em>'),
      dps: `<strong>${(abDmg / (1.5 / env.haste)).toFixed(1)} DPS</strong>`,
      dpm: formatSpellDpm(abDmg, abMana)
    },
    {
      name: `<code>신비한 화살</code> <em>(6 레벨 · 일반)</em> ${mkToggle('am')}`,
      mana: '500',
      time: (5.0 / env.haste).toFixed(2) + '초',
      coeff: '<span class="coeff-pill">100%</span> <em style="font-size:11px;">전학파 +333 (밀림 100% 저항)</em>',
      dmg: `<strong>${Math.round(amDmg).toLocaleString()}</strong> <em>(발당 ~${(amDmg/5).toFixed(1)} &times; 5${stAm > 0 ? ' · +' + Math.round(stAm * env.abStepSp * 1.01) : ''})</em>`,
      dps: `<strong>${(amDmg / (5.0 / env.haste)).toFixed(1)} DPS</strong>`,
      dpm: formatSpellDpm(amDmg, 500)
    },
    {
      name: `<code>불태우기</code> <em>(6 레벨 · 열기 보조)</em> ${mkToggle('sc')}`,
      mana: '135',
      time: (1.5 / env.haste).toFixed(2) + '초',
      coeff: '<span class="coeff-pill fire-only">42.9%</span> <em style="font-size:11px;">소각 치명 16.5% · 열기 2중 마무리</em>',
      dmg: `<strong>~${scDmg}</strong>` + (stSc > 0 ? ` <em>(+${Math.round(stSc * env.abStepSp * 0.4329)})</em>` : ' <em>(치명 시 작열+열기 추가)</em>'),
      dps: `${(scDmg / (1.5 / env.haste)).toFixed(1)} DPS`,
      dpm: formatSpellDpm(scDmg, 135)
    },
    {
      name: '<code>마법의 샛별 마법봉</code> <em>(전문화 0/2 실측)</em>',
      mana: '<strong>0</strong> <em>(5SR 유지)</em>',
      time: (1.5 / env.haste).toFixed(2) + '초',
      coeff: '<span class="coeff-pill gen-only">0%</span> <em style="font-size:11px;">52-98 (전학파 주문력 +9)</em>',
      dmg: '<strong>~75.0 / 발</strong> <em>(전문화 0pt · 5SR 마나 절약)</em>',
      dps: `<strong>${(75.0 / (1.5 / env.haste)).toFixed(1)} DPS</strong>`,
      dpm: formatSpellDpm(75.0, 0)
    },
    {
      name: `<code>신비한 폭발</code> <em>(5 레벨 · 10m 광역)</em> ${mkToggle('ae')}`,
      mana: '315',
      time: '즉시 (' + (1.5 / env.haste).toFixed(2) + 's GCD)',
      coeff: '<span class="coeff-pill">14.3%</span> <em style="font-size:11px;">+65 SP 광역 전원 적용!</em>',
      dmg: `<strong>~${aeDmg} / 대상</strong>` + (stAe > 0 ? ` <em>(+${Math.round(stAe * env.abStepSp * 0.1443)})</em>` : ' <em>(4마리 시 ~' + (aeDmg * 4).toLocaleString() + ')</em>'),
      dps: `${(aeDmg / (1.5 / env.haste)).toFixed(1)} DPS (단일)`,
      dpm: formatSpellDpm(aeDmg, 315, '(단일)')
    },
    {
      name: `<code>냉기화염 화살</code> <em>(1 레벨 · 35m 감속)</em> ${mkToggle('ffb')}`,
      mana: '205',
      time: (3.0 / env.haste).toFixed(2) + '초',
      coeff: '<span class="coeff-pill gen-only">85.7%</span> <em style="font-size:11px;">이중 학파 · 40% 감속</em>',
      dmg: `<strong>~${ffbDmg}</strong>` + (stFfb > 0 ? ` <em>(+${Math.round(stFfb * env.abStepSp * 0.8657)})</em>` : ' <em>(즉발+9초 DoT · 원거리 선공)</em>'),
      dps: `${(ffbDmg / (3.0 / env.haste)).toFixed(1)} DPS`,
      dpm: formatSpellDpm(ffbDmg, 205)
    },
    {
      name: `<code>얼음 화살(1 레벨)</code> <em>(5초 감속 -40%)</em> ${mkToggle('fb1')}`,
      mana: '<strong>25</strong>',
      time: (1.5 / env.haste).toFixed(2) + '초',
      coeff: '<span class="coeff-pill gen-only">~33%</span> <em style="font-size:11px;">초저마나 카이팅 유틸</em>',
      dmg: `<strong>~${fb1Dmg}</strong>` + (stFb1 > 0 ? ` <em>(+${Math.round(stFb1 * env.abStepSp * 0.3333)})</em>` : ''),
      dps: `${(fb1Dmg / (1.5 / env.haste)).toFixed(1)} DPS`,
      dpm: formatSpellDpm(fb1Dmg, 25)
    }
  ];

  tbody.innerHTML = rows.map(r =>
    `<tr><td data-label="주문 (등급)">${r.name}</td><td data-label="마나">${r.mana}</td><td data-label="시전 시간">${r.time}</td><td data-label="주문력 계수">${r.coeff}</td><td data-label="기대 피해">${r.dmg}</td><td data-label="DPS">${r.dps}</td><td data-label="DPM">${r.dpm}</td></tr>`
  ).join('');
  if (typeof hydrateWowTooltipsIn === 'function') hydrateWowTooltipsIn(tbody);
}

/* === FEATURE: COMBO_EDITOR_START === */
let comboEditorEnabled = true;
let dragStepState = null;

function toggleComboEditorMode() {
  comboEditorEnabled = !comboEditorEnabled;
  const tbl = document.querySelector('table.sim-table');
  if (tbl) tbl.classList.toggle('combo-editor-off', !comboEditorEnabled);
  const btn = document.getElementById('comboEditorToggleBtn');
  if (btn) {
    btn.classList.toggle('editor-on', comboEditorEnabled);
    btn.textContent = comboEditorEnabled ? '✏️ 스킬 편집: ON' : '✏️ 스킬 편집: OFF';
  }
}

function moveComboStep(rIdx, sIdx, delta) {
  const c = comboList[rIdx];
  if (!c) return;
  const next = sIdx + delta;
  if (next < 0 || next >= c.seq.length) return;
  const tmp = c.seq[sIdx];
  c.seq[sIdx] = c.seq[next];
  c.seq[next] = tmp;
  renderComboSimTable();
}

function clearComboSteps(rIdx) {
  if (!comboList[rIdx]) return;
  comboList[rIdx].seq = [];
  renderComboSimTable();
}

function onChipDragStart(e, rIdx, sIdx) {
  if (!comboEditorEnabled) { e.preventDefault(); return; }
  dragStepState = { rIdx, sIdx };
  e.currentTarget.classList.add('dragging');
  try { e.dataTransfer.effectAllowed = 'move'; } catch (_) {}
}
function onChipDragOver(e) {
  if (!comboEditorEnabled || !dragStepState) return;
  e.preventDefault();
}
function onChipDrop(e, targetRIdx, targetSIdx) {
  if (!comboEditorEnabled || !dragStepState) return;
  e.preventDefault();
  if (dragStepState.rIdx !== targetRIdx) { dragStepState = null; return; }
  const c = comboList[targetRIdx];
  if (!c) return;
  const [moved] = c.seq.splice(dragStepState.sIdx, 1);
  c.seq.splice(targetSIdx, 0, moved);
  dragStepState = null;
  renderComboSimTable();
}
function onChipDragEnd(e) {
  e.currentTarget.classList.remove('dragging');
  dragStepState = null;
}

function renderComboSimTable() {
  const tbody = document.getElementById('comboSimBody');
  if (!tbody) return;
  const tbl = document.querySelector('table.sim-table');
  if (tbl) tbl.classList.toggle('combo-editor-off', !comboEditorEnabled);
  const env = getSimEnv();
  const addKeys = ['ab', 'fbl', 'pyro', 'am', 'aw', 'sc', 'fb1', 'wd'];

  tbody.innerHTML = comboList.map((c, rIdx) => {
    const m = calcComboMetrics(c, env);
    const chipsHtml = m.steps.length
      ? m.steps.map((st, sIdx) =>
          (sIdx > 0 ? '<span class="seq-arrow">→</span>' : '') +
          `<span class="seq-chip draggable" draggable="${comboEditorEnabled}" data-wow="${escapeHtml(st.sp.wowKey)}" tabindex="0"
            ondragstart="onChipDragStart(event,${rIdx},${sIdx})"
            ondragover="onChipDragOver(event)"
            ondrop="onChipDrop(event,${rIdx},${sIdx})"
            ondragend="onChipDragEnd(event)">
            <img src="${WOW_ICON_BASE}${st.sp.icon}.jpg" alt="">
            <span>${st.sp.short}</span>
            ${st.tag ? `<span class="chip-tag ${st.tagFree ? 'free' : ''}">${st.tag}</span>` : ''}
            ${sIdx > 0 ? `<button class="chip-mv" onclick="moveComboStep(${rIdx},${sIdx},-1); event.stopPropagation();" title="앞으로 이동">◀</button>` : ''}
            ${sIdx < m.steps.length - 1 ? `<button class="chip-mv" onclick="moveComboStep(${rIdx},${sIdx},1); event.stopPropagation();" title="뒤로 이동">▶</button>` : ''}
            <button class="chip-del" onclick="removeComboStep(${rIdx},${sIdx}); event.stopPropagation();" title="이 스킬 빼기">×</button>
          </span>`
        ).join('')
      : '<span style="font-size:11.5px; opacity:0.65;">아래 팔레트에서 스킬을 눌러 추가하세요</span>';

    const addBtns = addKeys.map(k =>
      `<button class="seq-add-btn" onclick="addComboStep(${rIdx},'${k}')" title="${escapeHtml(SIM_SPELLS[k].name)} 추가"><img src="${WOW_ICON_BASE}${SIM_SPELLS[k].icon}.jpg" alt="">+${SIM_SPELLS[k].short}</button>`
    ).join('');

    const isPinned = pinnedCycleId === c.id;
    const dpmLabel = m.totalMana > 0 ? `${m.dpm.toFixed(2)} DPM` : (m.totalDmg > 0 ? '∞ DPM (무료)' : '0.00 DPM');
    return `<tr>
      <td class="col-type" data-label="사이클 유형">
        <button class="cycle-type-btn ${isPinned ? 'pinned' : ''}" data-cycle-id="${c.id}"
          onmouseenter="hoverCycleTip(event, '${c.id}')"
          onmouseleave="leaveCycleTip()"
          onclick="togglePinCycleTip(event, '${c.id}')">
          <span>${escapeHtml(c.label)}</span>
          <span class="cycle-info-dot">i</span>
        </button>
      </td>
      <td class="col-seq" data-label="스킬 연계 순서">
        <div class="seq-chips">${chipsHtml}</div>
        <div class="seq-controls">
          <div class="seq-palette">${addBtns}</div>
          <div class="seq-opt-row">
            <label class="seq-opt" title="비전 작렬 중첩(+25.8 SP/중 &amp; 마나 ×2) 반영 ON/OFF"><input type="checkbox" ${(env.abStackGlobal || c.abStackOn) ? 'checked' : ''} onchange="toggleComboOpt(${rIdx},'abStackOn',this.checked)">비작중첩</label>
            <label class="seq-opt" title="신비한 화살 채널링 5.0초→2.5초 & 마나 0 (피해량 동일!)"><input type="checkbox" ${c.barrage ? 'checked' : ''} onchange="toggleComboOpt(${rIdx},'barrage',this.checked)">탄막</label>
            <label class="seq-opt" title="신비한 정신 집중: 가장 마나가 큰 주문 1회 무료"><input type="checkbox" ${c.clearcast ? 'checked' : ''} onchange="toggleComboOpt(${rIdx},'clearcast',this.checked)">정집</label>
            <button class="seq-row-clear" onclick="clearComboSteps(${rIdx})" title="스킬 모두 비우기">비우기</button>
            <button class="seq-row-del" onclick="removeComboRow(${rIdx})" title="이 콤보 행 삭제">행 삭제</button>
          </div>
        </div>
      </td>
      <td class="col-num" data-label="소모 마나"><strong>${m.totalMana}</strong><span class="mana-sub">${m.useAbStack ? `종료 비작 ${m.endStacks}중` : '바닐라 (미중첩)'}</span></td>
      <td class="col-num" data-label="기대 피해 (DPM)"><strong>${m.totalDmg.toLocaleString()}</strong><span class="dpm-pill">${dpmLabel}</span></td>
      <td class="col-num" data-label="총소요시간 (DPS)"><div>${m.totalTime.toFixed(1)}초</div><span class="dps-pill">${m.dps.toFixed(1)} DPS</span></td>
    </tr>`;
  }).join('');
}
/* === FEATURE: COMBO_EDITOR_END === */

function updateAllSim() {
  renderSingleSpellTable();
  renderComboSimTable();
  renderScorchSim();
}

function getScorchEnv() {
  const base = getSimEnv();
  const vulnOn = !!(document.getElementById('scorchVulnCb') && document.getElementById('scorchVulnCb').checked);
  const fpOn = !!(document.getElementById('scorchFpCb') && document.getElementById('scorchFpCb').checked);
  return {
    haste: base.haste,
    oil: base.oil,
    food: base.food,
    extraSp: base.extraSp,
    abStackGlobal: base.abStackGlobal,
    fireSp: 333 + base.extraSp,
    arcaneSp: 333 + base.extraSp,
    abStepSp: base.abStepSp,
    vulnOn,
    fpOn,
    vulnMult: vulnOn ? 1.15 : 1.0,
    fpMult: fpOn ? 1.09 : 1.0
  };
}

function calcScorchSpellDmg(sp, senv, extraSp = 0) {
  const spPool = (sp.school === 'arcane' ? senv.arcaneSp : senv.fireSp) + extraSp;
  const raw = sp.baseRaw + spPool * sp.coeff;
  if (sp.school === 'fire') return raw * senv.vulnMult * senv.fpMult;
  if (sp.school === 'frostfire') return raw * senv.vulnMult;
  return raw;
}

function renderScorchSpellTable(senv) {
  const tbody = document.getElementById('scorchSpellTableBody');
  if (!tbody || typeof SCORCH_SIM_SPELLS === 'undefined') return;

  const pill = document.getElementById('scorchEffectivePill');
  if (pill) {
    const hStr = senv.haste > 1 ? '가속 +15% · ' : '';
    const multPct = Math.round((senv.vulnMult * senv.fpMult - 1) * 100);
    const buffs = [];
    if (senv.oil > 0) buffs.push('오일+16');
    if (senv.food > 0) buffs.push('놀래기+22');
    const bStr = buffs.length ? ` (${buffs.join('+')})` : ' (바닐라)';
    pill.textContent = `${hStr}화염 SP +${senv.fireSp}${bStr} · 화염 증뎀 +${multPct}% · 불태/화작 치명 ~22.5%`;
  }

  const sc = SCORCH_SIM_SPELLS.sc;
  const fbl = SCORCH_SIM_SPELLS.fbl;
  const pyro = SCORCH_SIM_SPELLS.pyro;
  const ffb = SCORCH_SIM_SPELLS.ffb;
  const bw = SCORCH_SIM_SPELLS.bw;
  const fs = SCORCH_SIM_SPELLS.fs;
  const am = SCORCH_SIM_SPELLS.am;

  const scDmg = Math.round(calcScorchSpellDmg(sc, senv));
  const fblDmg = Math.round(calcScorchSpellDmg(fbl, senv));
  const pyroTotal = Math.round(calcScorchSpellDmg(pyro, senv));
  const pyroDirect = Math.round((pyro.directRaw + senv.fireSp * pyro.directCoeff) * senv.vulnMult * senv.fpMult);
  const ffbDmg = Math.round(calcScorchSpellDmg(ffb, senv));
  const bwDmg = Math.round(calcScorchSpellDmg(bw, senv));
  const fsDmg = Math.round(calcScorchSpellDmg(fs, senv));
  const amDmg = Math.round(calcScorchSpellDmg(am, senv));

  const t15 = 1.5 / senv.haste;
  const t25 = 2.5 / senv.haste;
  const t30 = 3.0 / senv.haste;
  const t60 = 6.0 / senv.haste;

  const rows = [
    {
      name: '<code>불태우기</code> <em>(6 레벨 · 주력)</em>',
      mana: '<strong>135</strong> <em>(치명 시 30% 환급)</em>',
      time: `${t15.toFixed(2)}초`,
      coeff: '<span class="coeff-pill fire-only">42.9%</span> <em style="font-size:11px;">치명 +16% · 취약 +15%</em>',
      dmg: `<strong>~${scDmg}</strong> <em>(비치명 · 치명+작열 별도)</em>`,
      dps: `<strong>${(scDmg / t15).toFixed(1)} DPS</strong>`,
      dpm: formatSpellDpm(scDmg, sc.mana)
    },
    {
      name: '<code>화염 작렬</code> <em>(6 레벨 · 6초 쿨 · 35m)</em>',
      mana: '280',
      time: `즉시 (${t15.toFixed(2)}s GCD)`,
      coeff: '<span class="coeff-pill fire-only">42.9%</span> <em style="font-size:11px;">열기 확정 +1중 (계시 치명 +2)</em>',
      dmg: `<strong>~${fblDmg}</strong> <em>(쿨마다 최우선 시전)</em>`,
      dps: `<strong>${(fblDmg / t15).toFixed(1)} DPS</strong>`,
      dpm: formatSpellDpm(fblDmg, fbl.mana)
    },
    {
      name: '<code>불덩이 작렬</code> <em>(6 레벨 · <code>열기</code> 3중)</em>',
      mana: '335',
      time: `<strong>${t15.toFixed(2)}초</strong> <em>(기본 ${t60.toFixed(1)}s)</em>`,
      coeff: '<span class="coeff-pill fire-only">170%</span> <em style="font-size:11px;">즉발 100% + 12초 DoT 70%</em>',
      dmg: `<strong>~${pyroTotal}</strong> <em>(즉발 ~${pyroDirect} + DoT ~${pyroTotal - pyroDirect})</em>`,
      dps: `<strong style="color:#dc2626;">${(pyroTotal / t15).toFixed(1)} DPS 🔥</strong>`,
      dpm: formatSpellDpm(pyroTotal, pyro.mana)
    },
    {
      name: '<code>냉기화염 화살</code> <em>(1 레벨 · 35m 선공)</em>',
      mana: '205',
      time: `${t30.toFixed(2)}초`,
      coeff: '<span class="coeff-pill gen-only">85.7%</span> <em style="font-size:11px;">40% 감속 · 화마강 제외</em>',
      dmg: `<strong>~${ffbDmg}</strong> <em>(필드 카이팅 오프닝)</em>`,
      dps: `${(ffbDmg / t30).toFixed(1)} DPS`,
      dpm: formatSpellDpm(ffbDmg, ffb.mana)
    },
    {
      name: '<code>화염 폭풍</code> <em>(3 레벨 · 45초 쿨 광역)</em>',
      mana: '355',
      time: `즉시 (${t15.toFixed(2)}s GCD)`,
      coeff: '<span class="coeff-pill fire-only">13.6%</span> <em style="font-size:11px;">광역 + 6초 50% 감속</em>',
      dmg: `<strong>~${bwDmg} / 대상</strong> <em>(4마리 시 ~${(bwDmg * 4).toLocaleString()})</em>`,
      dps: `${(bwDmg / t15).toFixed(1)} DPS (단일)`,
      dpm: formatSpellDpm(bwDmg, bw.mana, '(단일)')
    },
    {
      name: '<code>불기둥</code> <em>(5 레벨 · 광역 선공)</em>',
      mana: '815',
      time: `${t30.toFixed(2)}초`,
      coeff: '<span class="coeff-pill fire-only">35.7%</span> <em style="font-size:11px;">즉발 + 8초 DoT 광역</em>',
      dmg: `<strong>~${fsDmg} / 대상</strong> <em>(4마리 시 ~${(fsDmg * 4).toLocaleString()})</em>`,
      dps: `${(fsDmg / t30).toFixed(1)} DPS (단일)`,
      dpm: formatSpellDpm(fsDmg, fs.mana, '(단일)')
    },
    {
      name: '<code>신비한 화살</code> <em>(6 레벨 · <code>화살 탄막</code>)</em>',
      mana: '<strong style="color:var(--verified);">0 (무료)</strong>',
      time: `<strong>${t25.toFixed(2)}초</strong>`,
      coeff: '<span class="coeff-pill">100%</span> <em style="font-size:11px;">18/30/3 전학파 +263 풀적용!</em>',
      dmg: `<strong>~${amDmg}</strong> <em>(번뜩임 비작4 후 탄막 연계)</em>`,
      dps: `<strong style="color:var(--arcane);">${(amDmg / t25).toFixed(1)} DPS</strong>`,
      dpm: formatSpellDpm(amDmg, 0)
    }
  ];

  tbody.innerHTML = rows.map(r =>
    `<tr><td data-label="주문 (등급)">${r.name}</td><td data-label="마나">${r.mana}</td><td data-label="시전 시간">${r.time}</td><td data-label="주문력 계수">${r.coeff}</td><td data-label="기대 피해">${r.dmg}</td><td data-label="DPS">${r.dps}</td><td data-label="DPM">${r.dpm}</td></tr>`
  ).join('');
  if (typeof hydrateWowTooltipsIn === 'function') hydrateWowTooltipsIn(tbody);
}

function calcScorchCombo(combo, senv) {
  let totalMana = 0;
  let totalDmg = 0;
  let totalTime = 0;
  let abStacks = 0;
  const rendered = combo.steps.map(st => {
    const sp = SCORCH_SIM_SPELLS[st.sid];
    if (!sp) return null;
    const extraSp = senv.abStackGlobal ? abStacks * senv.abStepSp : 0;
    const dmg = calcScorchSpellDmg(sp, senv, extraSp);
    const mana = st.free ? 0 : sp.mana;
    const time = sp.cast / senv.haste;
    if (st.sid === 'ab' && senv.abStackGlobal) abStacks = Math.min(4, abStacks + 1);
    totalMana += mana;
    totalDmg += dmg;
    totalTime += time;
    return { sp, tag: st.tag || '', tagKind: st.tagKind || '', dmg: Math.round(dmg), mana, time };
  }).filter(Boolean);
  const dps = totalTime > 0 ? totalDmg / totalTime : 0;
  const dpm = totalMana > 0 ? totalDmg / totalMana : Infinity;
  return { rendered, totalMana, totalDmg: Math.round(totalDmg), totalTime, dps, dpm };
}

function renderScorchComboTable(senv) {
  const tbody = document.getElementById('scorchComboSimBody');
  if (!tbody || typeof SCORCH_DEFAULT_COMBOS === 'undefined') return null;

  const metricsMap = {};
  tbody.innerHTML = SCORCH_DEFAULT_COMBOS.map(c => {
    const m = calcScorchCombo(c, senv);
    metricsMap[c.id] = m;
    const chipsHtml = m.rendered.map((st, idx) =>
      (idx > 0 ? '<span class="seq-arrow">→</span>' : '') +
      `<span class="seq-chip" data-wow="${escapeHtml(st.sp.wowKey)}" tabindex="0">
        <img src="${WOW_ICON_BASE}${st.sp.icon}.jpg" alt="">
        <span>${st.sp.short}</span>
        ${st.tag ? `<span class="chip-tag ${st.tagKind}">${st.tag}</span>` : ''}
      </span>`
    ).join('');
    const isPinned = pinnedCycleId === c.id;
    const dpmLabel = `${m.dpm.toFixed(2)} DPM`;
    const subNote = c.isAoeCombo ? '1타겟 기준 (×N마리)' : (c.id === 's_hybrid' ? '번뜩임+탄막 발동 시' : '비치명 기준 (작열 별도)');
    return `<tr>
      <td class="col-type" data-label="사이클 유형">
        <button class="cycle-type-btn ${isPinned ? 'pinned' : ''}" data-cycle-id="${c.id}"
          onmouseenter="hoverCycleTip(event, '${c.id}')"
          onmouseleave="leaveCycleTip()"
          onclick="togglePinCycleTip(event, '${c.id}')">
          <span>${escapeHtml(c.label)}</span>
          <span class="cycle-info-dot">i</span>
        </button>
      </td>
      <td class="col-seq" data-label="스킬 연계 순서">
        <div class="seq-chips" style="margin-bottom:0;">${chipsHtml}</div>
      </td>
      <td class="col-num" data-label="소모 마나"><strong>${m.totalMana}</strong><span class="mana-sub">${subNote}</span></td>
      <td class="col-num" data-label="기대 피해 (DPM)"><strong>${m.totalDmg.toLocaleString()}</strong><span class="dpm-pill">${dpmLabel}</span></td>
      <td class="col-num" data-label="총소요시간 (DPS)"><div>${m.totalTime.toFixed(1)}초</div><span class="dps-pill">${m.dps.toFixed(1)} DPS</span></td>
    </tr>`;
  }).join('');
  if (typeof hydrateWowTooltipsIn === 'function') hydrateWowTooltipsIn(tbody);
  return metricsMap;
}

function renderSpecHeadToHeadKpi(senv, scorchMap) {
  const el = document.getElementById('specHeadToHeadKpi');
  if (!el || !scorchMap) return;
  const env = getSimEnv();
  const arcBoss = comboList.find(x => x.id === 'c_boss') || comboList[0];
  const arcM = arcBoss ? calcComboMetrics(arcBoss, env) : { dps: 201.7, dpm: 2.85, totalMana: 744 };
  const scBoss = scorchMap.s_boss || { dps: 0, dpm: 0, totalMana: 760 };
  const scHyb = scorchMap.s_hybrid || { dps: 0, dpm: 0, totalMana: 560 };

  el.innerHTML = `
    <div class="spec-kpi-card">
      <div class="spec-kpi-title">🎯 현재 Lv.53 실적용 주문력</div>
      <div class="spec-kpi-row arcane"><span class="k-lbl">🟣🔥 비화법 (27/16/1)</span><span class="k-val">+${333 + env.extraSp} (100%)</span></div>
      <div class="spec-kpi-row fire"><span class="k-lbl">🔥 스코치 메이지</span><span class="k-val">+${senv.fireSp} (100% 통합!)</span></div>
      <div class="spec-kpi-note">첨탑 주문 작렬(+65 SP) 포함 전학파 +333 어느 트리든 100% 풀적용 ✅</div>
    </div>
    <div class="spec-kpi-card">
      <div class="spec-kpi-title">⚔️ 대표 보스 사이클 DPS (현재 토글)</div>
      <div class="spec-kpi-row arcane"><span class="k-lbl">🟣🔥 비화법 (① 핵심)</span><span class="k-val">${arcM.dps.toFixed(1)} DPS</span></div>
      <div class="spec-kpi-row fire"><span class="k-lbl">🔥 스코치 메이지 (② 루프)</span><span class="k-val">${scBoss.dps.toFixed(1)} DPS</span></div>
      <div class="spec-kpi-note">비화법 탄막 ON 시 ~386 DPS (비작 2중 408 DPS 🔥) · 계시 제약 없음!</div>
    </div>
    <div class="spec-kpi-card">
      <div class="spec-kpi-title">💧 마나 효율 &amp; 전투 유지력</div>
      <div class="spec-kpi-row arcane"><span class="k-lbl">🟣🔥 비화법</span><span class="k-val">${arcM.dpm.toFixed(2)} DPM · 130.9 MP5</span></div>
      <div class="spec-kpi-row fire"><span class="k-lbl">🔥 스코치 메이지</span><span class="k-val">${scBoss.dpm.toFixed(2)} DPM (18/30/3 ${scHyb.dpm.toFixed(2)})</span></div>
      <div class="spec-kpi-note">마나 4,056 돌파 + 130.9 MP5로 장기전 안정성 압도!</div>
    </div>
    <div class="spec-kpi-card">
      <div class="spec-kpi-title">📈 현재 Lv.53 (44pt) 완성도</div>
      <div class="spec-kpi-row arcane"><span class="k-lbl">🟣🔥 비화법</span><span class="k-val">정밀함 1/3 착수 (27/16/1)</span></div>
      <div class="spec-kpi-row fire"><span class="k-lbl">🔥 스코치 메이지</span><span class="k-val">번뜩임 확보 (11/30/3)</span></div>
      <div class="spec-kpi-note">Lv.54~55 정밀함 3/3(+6% 만적중) 완성 후 Lv.56~58 신마강 복귀!</div>
    </div>
  `;
}

function renderScorchSim() {
  const senv = getScorchEnv();
  renderScorchSpellTable(senv);
  const scorchMap = renderScorchComboTable(senv);
  renderSpecHeadToHeadKpi(senv, scorchMap);
}
function addComboStep(rIdx, sid) {
  if (!comboList[rIdx]) return;
  comboList[rIdx].seq.push(sid);
  renderComboSimTable();
}
function removeComboStep(rIdx, sIdx) {
  if (!comboList[rIdx]) return;
  comboList[rIdx].seq.splice(sIdx, 1);
  renderComboSimTable();
}
function toggleComboOpt(rIdx, key, val) {
  if (!comboList[rIdx]) return;
  comboList[rIdx][key] = val;
  renderComboSimTable();
  renderScorchSim();
}
function setComboStack(rIdx, val) {
  if (!comboList[rIdx]) return;
  comboList[rIdx].startStack = Number(val) || 0;
  renderComboSimTable();
}
function addCustomCombo() {
  const id = 'c_custom_' + Date.now();
  comboList.push({
    id,
    label: `⑤ 커스텀 #${customComboCounter - 4}`,
    tipTitle: `커스텀 콤보 #${customComboCounter - 4}`,
    tipBody: '직접 구성한 실험용 딜 사이클입니다. 아래 +스킬 버튼과 탄막/정집/시작 비작 중첩을 바꿔가며 소모 마나·누적 기대 피해·DPS 변화를 실시간 비교해 보세요!',
    seq: ['aw', 'ab', 'am', 'fbl'],
    barrage: false,
    clearcast: false,
    startStack: 0
  });
  customComboCounter++;
  renderComboSimTable();
}
function removeComboRow(rIdx) {
  if (comboList.length <= 1) return;
  if (comboList[rIdx]?.id === pinnedCycleId) closeCycleTip(true);
  comboList.splice(rIdx, 1);
  renderComboSimTable();
}
function resetComboPresets() {
  closeCycleTip(true);
  comboList = DEFAULT_COMBOS.map(c => ({ ...c, seq: [...c.seq] }));
  customComboCounter = 5;
  renderComboSimTable();
}

/* --- PINNABLE CYCLE VERDICT TOOLTIP --- */
let pinnedCycleId = null;

function showCycleTip(anchorEl, cycleId, pin) {
  const pop = document.getElementById('cycleTipPop');
  const c = comboList.find(x => x.id === cycleId)
    || (typeof SCORCH_DEFAULT_COMBOS !== 'undefined' && SCORCH_DEFAULT_COMBOS.find(x => x.id === cycleId));
  if (!pop || !c) return;
  pop.innerHTML = `<div class="ctip-head">
      <span class="ctip-title">${escapeHtml(c.tipTitle)}</span>
      <span class="ctip-pin-tag">${pin ? '📌 고정됨' : '클릭 시 고정'}</span>
      <button class="ctip-close" onclick="closeCycleTip(true)" aria-label="툴팁 닫기">✕</button>
    </div>
    <div>${c.tipBody}</div>`;
  pop.classList.add('show');
  pop.classList.toggle('pinned', !!pin);

  const rect = anchorEl.getBoundingClientRect();
  const pad = 12;
  const pw = pop.offsetWidth || 320;
  const ph = pop.offsetHeight || 130;
  let x = rect.right + 10;
  let y = rect.top - 4;
  if (x + pw + pad > window.innerWidth) x = Math.max(pad, rect.left - pw - 10);
  if (x + pw + pad > window.innerWidth) x = Math.max(pad, window.innerWidth - pw - pad);
  if (y + ph + pad > window.innerHeight) y = Math.max(pad, window.innerHeight - ph - pad);
  pop.style.left = `${Math.round(x)}px`;
  pop.style.top = `${Math.round(y)}px`;
}

function hoverCycleTip(e, cycleId) {
  if (pinnedCycleId) return;
  showCycleTip(e.currentTarget, cycleId, false);
}
function leaveCycleTip() {
  if (pinnedCycleId) return;
  closeCycleTip(false);
}
function togglePinCycleTip(e, cycleId) {
  e.stopPropagation();
  if (pinnedCycleId === cycleId) {
    closeCycleTip(true);
    return;
  }
  pinnedCycleId = cycleId;
  renderComboSimTable();
  renderScorchSim();
  const btn = document.querySelector(`.cycle-type-btn[data-cycle-id="${cycleId}"]`);
  if (btn) showCycleTip(btn, cycleId, true);
}
function closeCycleTip(clearPin) {
  const pop = document.getElementById('cycleTipPop');
  if (clearPin && pinnedCycleId) {
    pinnedCycleId = null;
    document.querySelectorAll('.cycle-type-btn.pinned').forEach(b => b.classList.remove('pinned'));
  }
  if (pop) {
    pop.classList.remove('show', 'pinned');
  }
}

document.addEventListener('click', e => {
  if (!pinnedCycleId) return;
  if (e.target.closest('#cycleTipPop') || e.target.closest('.cycle-type-btn')) return;
  closeCycleTip(true);
});


/* ===== UPGRADE v2.4: INTERACTIVE MOB XP RULES CALCULATOR ===== */
function getZeroDiff(lv) {
  if (lv <= 7) return 5;
  if (lv <= 9) return 6;
  if (lv <= 11) return 7;
  if (lv <= 15) return 8;
  if (lv <= 19) return 9;
  if (lv <= 29) return 11;
  if (lv <= 39) return 12;
  if (lv <= 44) return 13;
  if (lv <= 49) return 14;
  if (lv <= 54) return 15;
  if (lv <= 59) return 16;
  return 17;
}

function getGrayLevel(lv) {
  if (lv <= 5) return 0;
  if (lv <= 39) return lv - Math.floor(lv / 10) - 5;
  return lv - Math.floor(lv / 5) - 1;
}

function setXpSimLv(lv) {
  const inp = document.getElementById('xpCharLvInput');
  if (inp) { inp.value = lv; renderXpRulesSim(); }
}

function renderXpRulesSim() {
  const inp = document.getElementById('xpCharLvInput');
  if (!inp) return;
  const lv = Math.max(6, Math.min(59, parseInt(inp.value, 10) || 28));
  const zd = getZeroDiff(lv);
  const gl = getGrayLevel(lv);
  const baseSame = 45 + 5 * lv;

  const pills = document.getElementById('xpSummaryPills');
  if (pills) {
    pills.innerHTML =
      `<span class="badge arcane">ZD = ${zd}</span>` +
      `<span class="badge verified">⭐ 최적 사냥: Lv.${Math.max(1, lv - 2)}~${lv - 1}</span>` +
      `<span class="badge warn">상한(+20%): Lv.${lv + 4}</span>` +
      `<span class="badge">회색(0 XP): Lv.${gl} 이하</span>`;
  }

  const tierBody = document.getElementById('xpColorTierBody');
  if (tierBody) {
    const tiers = [
      { cls:'mc-gray',   lbl:'⚪ 회색 (Gray)',   rel:`≤ -${lv - gl} (GL 이하)`, rng:`Lv.${gl} 이하`, mul:'<strong>0 XP (획득 불가)</strong>', judge:'경험치 0 · 퀘스트/도서관 책 목적 외 사냥 금지' },
      { cls:'mc-green',  lbl:'🟢 초록 (Green)',  rel:`-3 ~ -${lv - gl - 1}`,    rng:`Lv.${gl + 1} ~ ${lv - 3}`, mul:`ZD=${zd} 선형 감소`, judge:'<strong>-3레벨(Lv.' + (lv - 3) + ')</strong>까지는 광역·무두질 쾌적, -4 이하 급감' },
      { cls:'mc-yellow', lbl:'🟡 노랑 (Yellow)', rel:'<strong>-2 ~ +2</strong>', rng:`Lv.${lv - 2} ~ ${lv + 2}`, mul:'-2(~80%) · 0(<strong>100%</strong>) · +2(110%)', judge:'<strong>⭐ -1~-2(Lv.' + (lv - 2) + '~' + (lv - 1) + ') 최고 효율!</strong> 빗나감 최소 + 1사이클 킬' },
      { cls:'mc-orange', lbl:'🟠 주황 (Orange)', rel:'+3 ~ +4',                 rng:`Lv.${lv + 3} ~ ${lv + 4}`, mul:'+3(115%) · <strong>+4(120% 상한!)</strong>', judge:'마법사 주문 빗나감/저항 급증 → 마나·시간 손해' },
      { cls:'mc-red',    lbl:'🔴 빨강 (Red)',    rel:'+5 ~ +9',                 rng:`Lv.${lv + 5} ~ ${lv + 9}`, mul:'<strong>120% 고정 (상한 돌파 불가)</strong>', judge:'+4와 XP 동일하지만 저항·피격 치명적 → 최악' },
      { cls:'mc-skull',  lbl:'💀 해골 (Skull)',  rel:'+10 이상',                rng:`Lv.${lv + 10}+`,           mul:'<strong>120% 고정</strong>', judge:'주문 대부분 저항 · 솔플 불가' }
    ];
    tierBody.innerHTML = tiers.map(r =>
      `<tr>
        <td data-label="이름/레벨 색상"><span class="mob-col-badge ${r.cls}">${r.lbl}</span></td>
        <td data-label="내 레벨 대비">${r.rel}</td>
        <td data-label="해당 몹 레벨"><strong>${r.rng}</strong></td>
        <td data-label="경험치 배율">${r.mul}</td>
        <td data-label="효율 판정">${r.judge}</td>
      </tr>`
    ).join('');
  }

  const diffBody = document.getElementById('xpDiffTableBody');
  if (diffBody) {
    const diffs = [5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -(lv - gl - 1), -(lv - gl)];
    const uniqueDiffs = [...new Set(diffs)].filter(d => lv + d >= 1).sort((a, b) => b - a);
    diffBody.innerHTML = uniqueDiffs.map(d => {
      const mlv = lv + d;
      let cls = 'mc-yellow', cname = '노랑';
      if (mlv <= gl) { cls = 'mc-gray'; cname = '회색'; }
      else if (d <= -3) { cls = 'mc-green'; cname = '초록'; }
      else if (d >= 5) { cls = 'mc-red'; cname = '빨강'; }
      else if (d >= 3) { cls = 'mc-orange'; cname = '주황'; }

      let stdXp = 0, fovXp = 0, verdict = '';
      if (mlv <= gl) {
        stdXp = 0; fovXp = 0;
        verdict = '🚫 회색 — 경험치 0 (획득 불가)';
      } else if (d >= 0) {
        const mult = 1 + 0.05 * Math.min(d, 4);
        stdXp = Math.round(baseSame * mult);
        fovXp = stdXp;
        if (d === 5) verdict = '⚠️ +4와 동일(상한 고정) · 빗나감 폭증 최악';
        else if (d === 4) verdict = '📈 +20% 보너스 상한선 · 저항 심해 비추';
        else if (d === 3) verdict = '주황 — 주문 빗나감 급증 구간';
        else if (d === 0) verdict = '동렙 기준선 (100%) — 무난함';
        else verdict = '소폭 보너스 · 체력/저항 상승 주의';
      } else {
        const mult = Math.max(0, 1 - (Math.abs(d) / zd));
        stdXp = Math.round(baseSame * mult);
        fovXp = Math.round((45 + 5 * mlv) * mult);
        if (d === -1 || d === -2) verdict = '⭐ 시간당 XP 최고 효율 구간! (빠른 킬·저항 최소)';
        else if (d === -3) verdict = '초록 최상단 — 광역·무두질 병행 시 준수';
        else verdict = '초록 하위 — 몹당 XP 급감 (퀘스트/재료용)';
      }
      const pct = baseSame > 0 ? Math.round((fovXp / baseSame) * 100) : 0;
      const rowCls = (d === -1 || d === -2) ? 'xp-row-sweet' : (mlv <= gl ? 'xp-row-zero' : '');
      const sign = d > 0 ? `+${d}` : `${d}`;
      return `<tr class="${rowCls}">
        <td data-label="레벨 차이"><strong>${sign}</strong></td>
        <td data-label="몹 레벨"><span class="mob-col-badge ${cls}">Lv.${mlv} (${cname})</span></td>
        <td data-label="표준 공식 XP"><strong>${stdXp}</strong></td>
        <td data-label="포에버 보정 XP"><strong>${fovXp}</strong></td>
        <td data-label="동렙 대비 %"><strong>${pct}%</strong></td>
        <td data-label="효율 판단">${verdict}</td>
      </tr>`;
    }).join('');
  }
}


/* ===== UPGRADE v3.0: CHARACTER STAT LAB, PER-ROW AB STACK TOGGLE & SPELL COEFFICIENTS ===== */
const ROW_AB_STACKS = { ab: 0, aw: 0, am: 0, amb: 0, fbl: 0, pyro: 0, sc: 0, ffb: 0, ae: 0, fb1: 0 };

function cycleRowAbStack(rowKey) {
  ROW_AB_STACKS[rowKey] = ((ROW_AB_STACKS[rowKey] || 0) + 1) % 5; // 0 -> 1 -> 2 -> 3 -> 4 -> 0
  renderSingleSpellTable();
}

function applyCharPreset(mode) {
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('stSta', 69); setVal('stInt', 215); setVal('stSpi', 135);
  setVal('stGenSp', 333); setVal('stArcSp', 0); setVal('stCrit', 6.48); setVal('stHaste', 0);
  const medDefault = (typeof getActiveTalentMods === 'function') ? getActiveTalentMods().meditation : 0.50;
  setVal('stMed', medDefault === 0 ? '0' : medDefault.toFixed(2));
  const ma = document.getElementById('stMageArmor'); if (ma) ma.checked = true;

  if (mode === 'snap1926' || mode === 'snap0151' || mode === 'snap2308') {
    // 오닉+스톰힘 풀월드버프 가정: 용사냥꾼(+80 SP · 치명 +10%) + 스톰윈드의 힘(+300 HP · 가속 15%)
    setVal('stGenSp', 413); setVal('stCrit', 16.48); setVal('stHaste', 15);
  }
  else if (mode === 'haste') { setVal('stHaste', 15); }
  else if (mode === 'intbuff') { setVal('stInt', 239); setVal('stCrit', 7.20); } // 신비한 지능 4레벨 (+22 원지능 × 1.10 → 239)
  else if (mode === 'fullbuff') { setVal('stInt', 239); setVal('stGenSp', 451); setVal('stCrit', 17.20); setVal('stHaste', 15); } // 용사냥꾼+오일16+놀래기22+지능
  else if (mode === 'oil') { setVal('stGenSp', 349); } // 하급 마술사 오일 +16 SP
  else if (mode === 'sp20') { setVal('stGenSp', 355); } // 점박이놀래기 구이 +22 SP
  updateCharStatLab();
}

function updateCharStatLab() {
  const sta = Number(document.getElementById('stSta')?.value) || 0;
  const baseIntel = Number(document.getElementById('stInt')?.value) || 0;
  const spi = Number(document.getElementById('stSpi')?.value) || 0;
  const genSp = Number(document.getElementById('stGenSp')?.value) || 0;
  const arcOnlySp = Number(document.getElementById('stArcSp')?.value) || 0;
  const baseCritPct = Number(document.getElementById('stCrit')?.value) || 0;
  const hastePct = Number(document.getElementById('stHaste')?.value) || 0;
  const med = Number(document.getElementById('stMed')?.value) || 0;
  const mageArmor = document.getElementById('stMageArmor')?.checked ? 0.50 : 0;

  // Apply live talent modifiers from Talent Simulator (baseline Lv.53 27/16/1: 신비한 정신 5/5 = +10% Int, 불안정성 1/3 = +1%, 소각 5/5, 충돌 1/3, 정밀함 1/3, 법봉 0/2)
  const tm = (typeof getActiveTalentMods === 'function') ? getActiveTalentMods() : {
    intPct: 0.10, arcaneCritBonus: 1.00, frostCritBonus: 0.50, wandPct: 0,
    allDmgPct: 0.01, allCritPct: 1.0, arcaneExtraCrit: 2.0, abFblExtraCrit: 10.0,
    fireExtraCrit: 0, fireDmgPct: 0, wrathCastReduce: 0, frostCastReduce: 0, frostDmgPct: 0, rWand: 0
  };
  const rawIntel = baseIntel / 1.10;
  const intel = Math.round(rawIntel * (1 + tm.intPct));
  const intDeltaFromTalent = intel - baseIntel;
  const critPct = baseCritPct + (tm.allCritPct - 1.0) + (intDeltaFromTalent * 0.03);

  const totalArcSp = genSp + arcOnlySp;
  const deltaArc = totalArcSp - 333;
  const deltaGen = genSp - 333;
  const deltaInt = intel - 215;
  const swMightHp = hastePct >= 15 ? 300 : 0; // 스톰윈드의 힘 (+300 HP · 15% 가속)
  const staHp = (s) => s <= 20 ? s : 20 + (s - 20) * 15; // 12/02 KST 실측 공식: 20+(총체력-20)*15
  const estMaxHp = 1067 + staHp(sta) + swMightHp; // Lv.53 순수 기본 HP 1,067 + 체력 HP(755) = 1,822!
  const estMaxMp = 4056 + deltaInt * 15;
  const wrathMpBonus = estMaxMp * 0.05;
  const abStep = intel * 0.12;
  const hasteMul = 1 + hastePct / 100;
  const allMul = 1 + tm.allDmgPct;
  const critMul = 1 + (critPct / 100) * 0.5;
  const arcCritMul = (extraCrit = 0) => 1 + ((critPct + extraCrit) / 100) * tm.arcaneCritBonus;
  const fireCritMul = (extraCrit = 0) => 1 + ((critPct + extraCrit) / 100) * 0.5;
  const frostCritMul = 1 + (critPct / 100) * tm.frostCritBonus;

  // KPI outputs
  const tickRegen = 13 + spi / 4;
  const outCastMp5 = Math.round((tickRegen * 2.5) * 10) / 10;
  const combatKeep = Math.min(1, med + mageArmor);
  const nonCombatMp5 = outCastMp5 + 14; // 비전투(5SR 외): 정신력 재생 100% + 장비 고정 MP5 +14
  const combatMp5 = outCastMp5 * combatKeep + 14; // 전투 시전(5SR 내): (명상+마갑) + 장비 MP5 +14
  const iceArmorMp5 = outCastMp5 * med + 14; // 얼음 갑옷 시전 중: 신비한 명상만 + 장비 MP5 +14
  const effGcd = Math.max(1.0, 1.5 / hasteMul);
  const effWand = 1.5 / hasteMul; // 마법의 샛별 마법봉 1.50초 (15% 가속 시 1.30초)

  const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  setTxt('outStaInt', `${Math.round(estMaxHp).toLocaleString()} HP / ${Math.round(estMaxMp).toLocaleString()} MP`);
  setTxt('outStaIntSub', `체력 ${sta}${swMightHp ? ' (+스톰힘 300)' : ''} · 지능 ${intel}${intDeltaFromTalent ? ` (특성 ${intDeltaFromTalent > 0 ? '+' : ''}${intDeltaFromTalent})` : ''} · 전학파 SP +${totalArcSp}`);
  setTxt('outIntScale', `+${abStep.toFixed(1)} ~ +${(abStep*4).toFixed(1)} SP`);
  setTxt('outIntCritSub', `비작4 1중 +${abStep.toFixed(1)}(전학파) · 비격3 마나5% +${Math.round(wrathMpBonus)} SP`);
  setTxt('outSpiRegen', `비전투 ${nonCombatMp5.toFixed(1)} MP5`);
  setTxt('outSpiCombat', `전투 시전 ${combatMp5.toFixed(1)} (시전 ${Math.round(combatKeep*100)}% · 얼갑 ${iceArmorMp5.toFixed(1)})`);
  setTxt('outHasteGcd', `GCD ${effGcd.toFixed(2)}s`);
  setTxt('outHasteCap', `샛별 법봉 ${effWand.toFixed(2)}s · 하한 1.00s`);

  if (typeof renderTalentImpactSummary === 'function') renderTalentImpactSummary();

  // Representative skill live damage & DPS table (Lv.53 SP +333 · Rank 6/5/4/3)
  const tbody = document.getElementById('charSkillDpsBody');
  if (tbody) {
    const ab0 = (287.7 + deltaArc * 0.4286) * allMul;
    const ab1 = (287.7 + deltaArc * 0.4286 + abStep * 0.4286) * allMul;
    const fblDmg = (517.7 + deltaGen * 0.4286) * allMul * (1 + tm.fireDmgPct);
    const pyroDmg = (1130.1 + deltaGen * 1.70) * allMul * (1 + tm.fireDmgPct);
    const amDmg = (1025.0 + deltaArc) * allMul;
    const amPer = amDmg / 5;
    const awDmg = ((603.0 + deltaArc) + wrathMpBonus) * allMul;
    const aeDmg = (242.6 + deltaArc * 0.1429) * allMul;
    const wandDmg = 75.0 * (1 + tm.wandPct / 100);
    const wandMin = Math.round(52 * (1 + tm.wandPct / 100));
    const wandMax = Math.round(98 * (1 + tm.wandPct / 100));
    const fb1Dmg = (129.4 + deltaGen * 0.33) * allMul * (1 + tm.frostDmgPct);

    const skills = [
      { name: '불덩이 작렬 (6 레벨 · 열기 3중)', cast: 1.5 / hasteMul, dmg: pyroDmg, mul: fireCritMul(tm.fireExtraCrit), dmgText: `<strong>~${Math.round(pyroDmg).toLocaleString()}</strong> <em style="font-size:11px;opacity:0.82;">(1.5초 압축 🔥)</em>` },
      { name: '신비한 화살 (6 레벨 · 화살 탄막)', cast: 2.5 / hasteMul, dmg: amDmg, mul: arcCritMul(tm.arcaneExtraCrit), dmgText: `<strong>${Math.round(amDmg).toLocaleString()}</strong> <em style="font-size:11px;opacity:0.82;">(발당 ~${amPer.toFixed(1)})</em>` },
      { name: '화염 작렬 (6 레벨 · 6초 쿨)', cast: effGcd, dmg: fblDmg, mul: fireCritMul(tm.abFblExtraCrit + tm.fireExtraCrit), dmgText: `<strong>~${Math.round(fblDmg)}</strong>` },
      { name: '비전 격노 (3 레벨)', cast: Math.max(1.0, 3.5 - tm.wrathCastReduce) / hasteMul, dmg: awDmg, mul: arcCritMul(tm.arcaneExtraCrit), dmgText: `<strong>~${Math.round(awDmg)}</strong>` },
      { name: '비전 작렬 (4 레벨 · 0→1중)', cast: 1.5 / hasteMul, dmg: ab0, mul: arcCritMul(tm.abFblExtraCrit + tm.arcaneExtraCrit), dmgText: `<strong>~${Math.round(ab0)}</strong> → ~${Math.round(ab1)}` },
      { name: '신비한 화살 (6 레벨 · 일반)', cast: 5.0 / hasteMul, dmg: amDmg, mul: arcCritMul(tm.arcaneExtraCrit), dmgText: `<strong>${Math.round(amDmg).toLocaleString()}</strong> <em style="font-size:11px;opacity:0.82;">(발당 ~${amPer.toFixed(1)})</em>` },
      { name: '신비한 폭발 (5 레벨 · 광역)', cast: effGcd, dmg: aeDmg, mul: arcCritMul(tm.arcaneExtraCrit), dmgText: `~${Math.round(aeDmg)} <em style="font-size:11px;opacity:0.82;">/ 대상</em>` },
      { name: `마법의 샛별 마법봉 (전문화 ${tm.rWand}/2)`, cast: 1.5 / hasteMul, dmg: wandDmg, mul: critMul, dmgText: `~${wandDmg.toFixed(1)} <em style="font-size:11px;opacity:0.82;">(${wandMin}-${wandMax})</em>` },
      { name: '얼음 화살 (1 레벨)', cast: Math.max(1.0, 1.5 - tm.frostCastReduce) / hasteMul, dmg: fb1Dmg, mul: frostCritMul, dmgText: `~${Math.round(fb1Dmg)}` }
    ];
    tbody.innerHTML = skills.map(s => {
      const expDps = (s.dmg * s.mul) / s.cast;
      return `<tr>
        <td data-label="대표 스킬"><strong>${s.name}</strong></td>
        <td data-label="시전">${s.cast.toFixed(2)}초</td>
        <td data-label="노크리 피해">${s.dmgText}</td>
        <td data-label="기대 DPS"><span class="dps-pill">${expDps.toFixed(1)} DPS</span></td>
      </tr>`;
    }).join('');
  }

  // Interactive Stat Insights
  const ins = document.getElementById('charInsightsMount');
  if (ins) {
    const comboMana = 145 + 145 + 280 + 500 + 335; // 1,405 (비작4×2+화작6+신화6+불작6)
    const comboManaBar = 145 + 145 + 280 + 0 + 335; // 905 (탄막 무료)
    const castsNormal = (estMaxMp / comboMana).toFixed(1);
    const castsBar = (estMaxMp / comboManaBar).toFixed(1);
    const critGain = ((critMul - 1) * 100).toFixed(1);
    ins.innerHTML = `
      <div class="insight-box">
        <div class="ins-t">💡 지능 215 (+28↑) &amp; 마나 4,056 복합 폭발</div>
        비작4 중첩당 <strong>+${abStep.toFixed(1)} SP</strong>(4중 +${(abStep*4).toFixed(1)} SP!) · 비전 격노(3) 마나 5% <strong>+${Math.round(wrathMpBonus)} SP</strong> 동시 도약!
      </div>
      <div class="insight-box">
        <div class="ins-t">⚡ 주문 작렬(+65 SP) · 전학파 +${genSp} 확정 화력</div>
        비전 전용 <strong>0</strong>(100% 통합 ✅)! 계시 프록 제약 없이 <code>화살 탄막</code> 신화6(1,035)과 170% 계수 <code>불덩이 작렬</code>(1,141)을 즉시 폭발!
      </div>
      <div class="insight-box">
        <div class="ins-t">🔋 마나 ${Math.round(estMaxMp).toLocaleString()} · 전투 MP5 ${combatMp5.toFixed(1)}</div>
        비화법 풀콤보 기준 일반 <strong>${castsNormal}회</strong> / 탄막 <strong>${castsBar}회</strong> 연속 시전 + 시전 중 130.9 MP5 지속 회복! (공용 치명 기대 <strong>+${critGain}%</strong>)
      </div>
    `;
  }
}

function updateStatCalc() { updateCharStatLab(); }

window.addEventListener('resize', () => {
  if (!isDrawerMode()) closeDrawer();
});

window.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault();
    document.getElementById('globalSearch')?.focus();
  } else if (e.key === 'Escape') {
    const gs = document.getElementById('globalSearch');
    if (gs && (document.activeElement === gs || gs.value)) {
      clearSearch();
      gs.blur();
    }
    closeDrawer();
    hideWowTooltip();
  }
});


/* ===== UPGRADE v3.9: INDIVIDUAL MATERIAL PRICE TREND LINE CHARTS ===== */

function selectTailorStage(idx) {
  const stepper = document.getElementById('tailorStepper');
  if (!stepper) return;
  stepper.querySelectorAll('.tailor-step').forEach(btn => {
    const stage = Number(btn.dataset.tstage);
    const active = stage === idx;
    const passed = stage < idx;
    btn.classList.toggle('active', active);
    btn.classList.toggle('passed', passed);
    btn.setAttribute('aria-expanded', active ? 'true' : 'false');
  });
  document.querySelectorAll('.tailor-tl-panel').forEach(panel => {
    panel.classList.toggle('active', Number(panel.dataset.tstage) === idx);
  });
}

function formatChartSilver(val, compact) {
  const fmt1 = (n) => {
    const f = Math.floor(n * 10 + 1e-9) / 10;
    return Number.isInteger(f) ? String(f) : f.toFixed(1);
  };
  if (val >= 1000) return compact ? `${Math.floor(val / 100 + 1e-9)}G` : `${fmt1(val / 100)}G`;
  if (val >= 100) return `${fmt1(val / 100)}G`;
  if (val < 1) {
    const c = Math.floor((val * 100 + 1e-9) / 10) * 10;
    return `${c}c`;
  }
  return compact && val >= 10 ? `${Math.floor(val + 1e-9)}s` : `${fmt1(val)}s`;
}

function renderPriceChartsInto(mountId, historyArr) {
  const mount = document.getElementById(mountId);
  if (!mount) return;
  const W = 296, H = 128, padL = 44, padR = 14, padT = 22, padB = 22;
  const plotW = W - padL - padR, plotH = H - padT - padB;

  const estMonoW = (txt) => Math.max(16, String(txt).length * 7.0 + 4);
  const boxesOverlap = (a, b, padX = 0, padY = 0) =>
    a.l < b.r + padX && a.r + padX > b.l && a.t < b.b + padY && a.b + padY > b.t;

  mount.innerHTML = historyArr.map(m => {
    const pts = m.points;
    const n = pts.length;
    const vals = pts.map(p => p.v);
    const cur = vals[n - 1];
    const prev = n > 1 ? vals[n - 2] : cur;
    const diff = cur - prev;
    const pct = prev > 0 ? (diff / prev) * 100 : 0;
    const dCls = diff < -0.005 ? 'down' : (diff > 0.005 ? 'up' : 'flat');
    const dTxt = n === 1 ? '11/22 기준' : (Math.abs(diff) < 0.005 ? '보합' : `${diff > 0 ? '▲' : '▼'}${Math.abs(pct).toFixed(0)}%`);

    let minV = Math.min(...vals), maxV = Math.max(...vals);
    if (maxV - minV < 0.2) { minV = Math.max(0, minV - 0.5); maxV = maxV + 0.5; }
    else {
      const margin = (maxV - minV) * 0.28;
      minV = Math.max(0, minV - margin);
      maxV = maxV + margin;
    }

    const dotR = n >= 10 ? 3.2 : (n >= 7 ? 3.6 : 4.2);
    const coords = pts.map((p, i) => {
      const x = n === 1 ? padL + plotW / 2 : padL + (i / (n - 1)) * plotW;
      const y = padT + plotH - ((p.v - minV) / (maxV - minV)) * plotH;
      return { x, y, d: p.d, v: p.v, idx: i };
    });

    const poly = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const midV = (minV + maxV) / 2;
    const yTicks = [maxV, midV, minV].map((val, idx) => {
      const yy = padT + (idx / 2) * plotH;
      return `<line class="pchart-gridline" x1="${padL}" y1="${yy.toFixed(1)}" x2="${W - padR}" y2="${yy.toFixed(1)}"/><text class="pchart-axis-lbl" x="${padL - 5}" y="${(yy + 3.5).toFixed(1)}" text-anchor="end">${formatChartSilver(val, true)}</text>`;
    }).join('');

    // 1. Sparse X-axis date labels (zero-overlap guarantee)
    const xLabelIdxSet = new Set();
    const placedXBoxes = [];
    const getXBox = (idx) => {
      const c = coords[idx];
      const w = estMonoW(c.d);
      const anchor = n === 1 ? 'middle' : (idx === 0 ? 'start' : (idx === n - 1 ? 'end' : 'middle'));
      let l = anchor === 'start' ? c.x : (anchor === 'end' ? c.x - w : c.x - w / 2);
      let r = l + w;
      if (l < padL - 2) { r += (padL - 2 - l); l = padL - 2; }
      if (r > W - 2) { l -= (r - (W - 2)); r = W - 2; }
      return { l, r, t: H - 15, b: H - 2, anchor, x: anchor === 'start' ? l : (anchor === 'end' ? r : (l + r) / 2) };
    };
    const tryAddX = (idx) => {
      if (idx < 0 || idx >= n || xLabelIdxSet.has(idx)) return false;
      const box = getXBox(idx);
      if (placedXBoxes.some(b => boxesOverlap(box, b, 10, 0))) return false;
      xLabelIdxSet.add(idx);
      placedXBoxes.push(box);
      return true;
    };
    if (n === 1) {
      tryAddX(0);
    } else {
      tryAddX(0);
      tryAddX(n - 1);
      const targetTicks = n <= 4 ? n : 4;
      for (let t = 1; t < targetTicks - 1; t++) {
        const idx = Math.round((t * (n - 1)) / (targetTicks - 1));
        tryAddX(idx);
      }
    }

    const xAxisLabels = Array.from(xLabelIdxSet).sort((a, b) => a - b).map(idx => {
      const c = coords[idx];
      const box = getXBox(idx);
      return `<line class="pchart-xtick" x1="${c.x.toFixed(1)}" y1="${(padT + plotH).toFixed(1)}" x2="${c.x.toFixed(1)}" y2="${(padT + plotH + 3.5).toFixed(1)}"/>` +
        `<text class="pchart-axis-lbl" x="${box.x.toFixed(1)}" y="${H - 4}" text-anchor="${box.anchor}">${c.d}</text>`;
    }).join('');

    // 2. Sparse point value labels (priority: latest -> first -> max -> min -> well-spaced interior)
    let maxIdx = 0, minIdx = 0;
    for (let i = 1; i < n; i++) {
      if (vals[i] > vals[maxIdx]) maxIdx = i;
      if (vals[i] < vals[minIdx]) minIdx = i;
    }
    const keySet = new Set([0, n - 1, maxIdx, minIdx]);
    const valOrder = [];
    const pushUnique = (i) => { if (i >= 0 && i < n && !valOrder.includes(i)) valOrder.push(i); };
    pushUnique(n - 1);
    pushUnique(0);
    pushUnique(maxIdx);
    pushUnique(minIdx);
    if (n > 4) {
      pushUnique(Math.round((n - 1) / 2));
      pushUnique(Math.round((n - 1) / 3));
      pushUnique(Math.round((2 * (n - 1)) / 3));
    }

    const maxValLabels = n <= 4 ? n : 4;
    const placedValBoxes = [];
    const valLabelItems = [];
    for (const idx of valOrder) {
      if (valLabelItems.length >= maxValLabels) break;
      const c = coords[idx];
      const isKey = keySet.has(idx);
      // Keep labels nicely spaced ("띄엄띄엄"): avoid bunching adjacent points horizontally
      const tooCloseHoriz = placedValBoxes.some(b => {
        const dx = Math.abs(c.x - b.cx);
        const dy = Math.abs(c.y - b.cy);
        return isKey ? (dx < 26 && dy < 18) : (dx < 46);
      });
      if (tooCloseHoriz) continue;

      const vFmt = formatChartSilver(c.v, c.v >= 100);
      const w = estMonoW(vFmt);
      const anchor = n === 1 ? 'middle' : (idx === 0 ? 'start' : (idx === n - 1 ? 'end' : 'middle'));
      let l = anchor === 'start' ? c.x : (anchor === 'end' ? c.x - w : c.x - w / 2);
      let r = l + w;
      if (l < padL) { r += (padL - l); l = padL; }
      if (r > W - 2) { l -= (r - (W - 2)); r = W - 2; }
      const xTxt = anchor === 'start' ? l : (anchor === 'end' ? r : (l + r) / 2);

      // Prefer below for local valleys, above for peaks/normal
      const prevY = idx > 0 ? coords[idx - 1].y : c.y;
      const nextY = idx < n - 1 ? coords[idx + 1].y : c.y;
      const isValley = (idx > 0 && idx < n - 1 && c.y > (prevY + nextY) / 2 + 2);
      const yAbove = c.y - (dotR + 5);
      const yAboveHigh = c.y - (dotR + 9);
      const yBelow = c.y + (dotR + 12.5);
      const yCandidates = isValley ? [yBelow, yAbove, yAboveHigh] : [yAbove, yBelow, yAboveHigh];

      for (const yTxt of yCandidates) {
        const box = { l, r, t: yTxt - 10, b: yTxt + 2, cx: c.x, cy: c.y };
        if (box.t < 2 || box.b > padT + plotH + 1) continue;
        if (placedValBoxes.some(b => boxesOverlap(box, b, 10, 5))) continue;
        const hitsOtherDot = coords.some(o =>
          o.idx !== idx &&
          o.x + dotR + 2 > box.l && o.x - dotR - 2 < box.r &&
          o.y + dotR + 2 > box.t && o.y - dotR - 2 < box.b
        );
        if (hitsOtherDot) continue;
        placedValBoxes.push(box);
        valLabelItems.push(`<text class="pchart-val-lbl" x="${xTxt.toFixed(1)}" y="${yTxt.toFixed(1)}" text-anchor="${anchor}">${vFmt}</text>`);
        break;
      }
    }

    const dots = coords.map(c =>
      `<circle class="pchart-dot" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${dotR}" fill="${m.color}"><title>${m.name} (${c.d}): ${formatChartSilver(c.v, false)}</title></circle>`
    ).join('');

    return `<div class="pchart-card">
      <div class="pchart-head">
        <div class="pchart-title"><code>${m.name}</code></div>
        <div class="pchart-now"><span>${formatChartSilver(cur, false)}</span><span class="pchart-delta ${dCls}">${dTxt}</span></div>
      </div>
      <svg class="pchart-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-label="${m.name} 시세 추이">
        ${yTicks}
        ${xAxisLabels}
        <line class="pchart-hover-line" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" style="display:none"/>
        <polyline class="pchart-line" stroke="${m.color}" points="${poly}"/>
        ${valLabelItems.join('')}
        ${dots}
        <circle class="pchart-hover-ring" cx="0" cy="0" r="${(dotR + 3.2).toFixed(1)}" stroke="${m.color}" style="display:none"/>
      </svg>
    </div>`;
  }).join('');

  // Attach interactive nearest-point hover/tap tooltip on every rendered SVG chart
  const svgs = mount.querySelectorAll('svg.pchart-svg');
  svgs.forEach((svg, idx) => {
    const m = historyArr[idx];
    if (!m || !m.points || !m.points.length) return;
    const pts = m.points;
    const n = pts.length;
    const vals = pts.map(p => p.v);
    let minV = Math.min(...vals), maxV = Math.max(...vals);
    if (maxV - minV < 0.2) { minV = Math.max(0, minV - 0.5); maxV = maxV + 0.5; }
    else {
      const margin = (maxV - minV) * 0.28;
      minV = Math.max(0, minV - margin);
      maxV = maxV + margin;
    }
    const coords = pts.map((p, i) => {
      const x = n === 1 ? padL + plotW / 2 : padL + (i / (n - 1)) * plotW;
      const y = padT + plotH - ((p.v - minV) / (maxV - minV)) * plotH;
      const prevV = i > 0 ? pts[i - 1].v : p.v;
      const diff = p.v - prevV;
      const pct = prevV > 0 ? (diff / prevV) * 100 : 0;
      const dCls = i === 0 ? 'flat' : (diff < -0.005 ? 'down' : (diff > 0.005 ? 'up' : 'flat'));
      const dTxt = i === 0 ? '시작' : (Math.abs(diff) < 0.005 ? '보합' : `${diff > 0 ? '▲' : '▼'}${Math.abs(pct).toFixed(0)}%`);
      return { x, y, d: p.d, v: p.v, fmt: formatChartSilver(p.v, false), dCls, dTxt };
    });
    svg._pchart = { name: m.name, W, H, padL, padR, coords };
    bindPriceChartHover(svg);
  });

  if (typeof hydrateWowTooltipsIn === 'function') hydrateWowTooltipsIn(mount);
}

let _pchartTipEl = null;
let _pchartActiveSvg = null;
function ensurePriceChartTip() {
  if (_pchartTipEl) return _pchartTipEl;
  const el = document.createElement('div');
  el.className = 'pchart-float-tip';
  el.hidden = true;
  document.body.appendChild(el);
  window.addEventListener('scroll', hidePriceChartTip, { passive: true });
  document.addEventListener('pointerdown', (ev) => {
    if (_pchartActiveSvg && !ev.target.closest('svg.pchart-svg')) hidePriceChartTip();
  });
  _pchartTipEl = el;
  return el;
}

function hidePriceChartTip() {
  if (_pchartActiveSvg) {
    const ln = _pchartActiveSvg.querySelector('.pchart-hover-line');
    const rg = _pchartActiveSvg.querySelector('.pchart-hover-ring');
    if (ln) ln.style.display = 'none';
    if (rg) rg.style.display = 'none';
    _pchartActiveSvg = null;
  }
  if (_pchartTipEl) _pchartTipEl.hidden = true;
}

function showPriceChartPoint(svg, clientX) {
  const data = svg._pchart;
  if (!data || !data.coords.length) return;
  const rect = svg.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  // Map clientX into SVG viewBox coordinates (accounting for preserveAspectRatio="xMidYMid meet")
  const scale = Math.min(rect.width / data.W, rect.height / data.H);
  const drawnW = data.W * scale;
  const drawnH = data.H * scale;
  const offX = rect.left + (rect.width - drawnW) / 2;
  const offY = rect.top + (rect.height - drawnH) / 2;
  const svgX = (clientX - offX) / scale;

  let best = data.coords[0];
  let bestDist = Math.abs(best.x - svgX);
  for (let i = 1; i < data.coords.length; i++) {
    const dist = Math.abs(data.coords[i].x - svgX);
    if (dist < bestDist) {
      bestDist = dist;
      best = data.coords[i];
    }
  }

  if (_pchartActiveSvg && _pchartActiveSvg !== svg) hidePriceChartTip();
  _pchartActiveSvg = svg;

  const ln = svg.querySelector('.pchart-hover-line');
  const rg = svg.querySelector('.pchart-hover-ring');
  if (ln) {
    ln.setAttribute('x1', best.x.toFixed(1));
    ln.setAttribute('x2', best.x.toFixed(1));
    ln.style.display = '';
  }
  if (rg) {
    rg.setAttribute('cx', best.x.toFixed(1));
    rg.setAttribute('cy', best.y.toFixed(1));
    rg.style.display = '';
  }

  const tip = ensurePriceChartTip();
  tip.innerHTML = `<span class="pct-sub">${data.name} &middot; ${best.d}</span><span class="pct-val"><span>${best.fmt}</span><span class="pct-diff ${best.dCls}">${best.dTxt}</span></span>`;
  tip.hidden = false;

  const pxX = offX + best.x * scale;
  const pxY = offY + best.y * scale;
  const tipW = tip.offsetWidth || 120;
  const tipH = tip.offsetHeight || 42;
  const clampedX = Math.max(tipW / 2 + 8, Math.min(window.innerWidth - tipW / 2 - 8, pxX));
  let topY = pxY - 12;
  if (topY - tipH < 8) {
    topY = pxY + tipH + 14;
  }
  tip.style.left = `${clampedX.toFixed(1)}px`;
  tip.style.top = `${topY.toFixed(1)}px`;
}

function bindPriceChartHover(svg) {
  svg.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch') return;
    showPriceChartPoint(svg, ev.clientX);
  });
  svg.addEventListener('pointerleave', () => {
    if (_pchartActiveSvg === svg) hidePriceChartTip();
  });
  svg.addEventListener('click', (ev) => {
    showPriceChartPoint(svg, ev.clientX);
  });
}

function renderMatPriceCharts() {
  renderPriceChartsInto('matPriceChartGrid', MAT_PRICE_HISTORY);
  renderPriceChartsInto('ahMatPriceChartGrid', MAT_PRICE_HISTORY);
  if (typeof REVELATION_PRICE_HISTORY !== 'undefined') {
    renderPriceChartsInto('revelationPriceChartGrid', REVELATION_PRICE_HISTORY);
    renderPriceChartsInto('ahRevelationPriceChartGrid', REVELATION_PRICE_HISTORY);
  }
  renderPriceChartsInto('tailoringPriceChartGrid', TAILORING_PRICE_HISTORY);
  renderPriceChartsInto('ahTailoringPriceChartGrid', TAILORING_PRICE_HISTORY);
  if (typeof SKINNING_PRICE_HISTORY !== 'undefined') {
    renderPriceChartsInto('skinningPriceChartGrid', SKINNING_PRICE_HISTORY);
    renderPriceChartsInto('ahSkinningPriceChartGrid', SKINNING_PRICE_HISTORY);
  }
  if (typeof FAVOR_MAT_PRICE_HISTORY !== 'undefined') {
    renderPriceChartsInto('favorMatPriceChartGrid', FAVOR_MAT_PRICE_HISTORY);
    renderPriceChartsInto('ahFavorMatPriceChartGrid', FAVOR_MAT_PRICE_HISTORY);
  }
  if (typeof CONSUMABLE_PRICE_HISTORY !== 'undefined') {
    renderPriceChartsInto('consumablePriceChartGrid', CONSUMABLE_PRICE_HISTORY);
    renderPriceChartsInto('ahConsumablePriceChartGrid', CONSUMABLE_PRICE_HISTORY);
  }
}

function toggleAllAhFolds(expand) {
  const stack = document.getElementById('ahFoldStack');
  if (!stack) return;
  stack.querySelectorAll('details.fold-card').forEach(el => {
    el.open = !!expand;
  });
}

function toggleAllQuestFolds(expand) {
  const stack = document.getElementById('questArchiveStack');
  if (!stack) return;
  stack.querySelectorAll('details.fold-card').forEach(el => {
    el.open = !!expand;
  });
}

/* ===== DISMISSIBLE INSTANCE Q&A / MEMO TOGGLES (v4.1) ===== */
function getDismissedNotesMap() {
  try {
    return JSON.parse(safeStorageGet('wowf_dismissed_notes_v1', '{}') || '{}') || {};
  } catch (e) {
    return {};
  }
}

function syncDismissedRestoreBars() {
  const dismissed = getDismissedNotesMap();
  document.querySelectorAll('.dismissed-restore-bar[data-restore-bar]').forEach(bar => {
    const scope = bar.getAttribute('data-restore-bar');
    const nodes = Array.from(document.querySelectorAll(`details.dismissible-fold[data-restore-scope="${scope}"]`));
    const hiddenCount = nodes.filter(el => !!dismissed[el.getAttribute('data-dismiss-id')]).length;
    if (hiddenCount > 0) {
      bar.hidden = false;
      bar.innerHTML = `<span>숨긴 일회성 메모 ${hiddenCount}개</span><button type="button" class="dismissed-restore-btn" onclick="restoreDismissedNotes('${scope}')">↺ 다시 보기</button>`;
    } else {
      bar.hidden = true;
      bar.innerHTML = '';
    }
  });
}

function dismissFoldNote(ev, dismissId) {
  if (ev) {
    ev.preventDefault();
    ev.stopPropagation();
  }
  if (!dismissId) return;
  const dismissed = getDismissedNotesMap();
  dismissed[dismissId] = true;
  safeStorageSet('wowf_dismissed_notes_v1', JSON.stringify(dismissed));
  document.querySelectorAll(`details.dismissible-fold[data-dismiss-id="${dismissId}"]`).forEach(el => {
    el.classList.add('is-dismissing');
    setTimeout(() => {
      el.classList.add('is-dismissed');
      el.classList.remove('is-dismissing');
      syncDismissedRestoreBars();
    }, 180);
  });
}

function restoreDismissedNotes(scope) {
  const dismissed = getDismissedNotesMap();
  document.querySelectorAll(`details.dismissible-fold[data-restore-scope="${scope}"]`).forEach(el => {
    const id = el.getAttribute('data-dismiss-id');
    if (id && dismissed[id]) delete dismissed[id];
    el.classList.remove('is-dismissed', 'is-dismissing');
    el.open = false;
  });
  safeStorageSet('wowf_dismissed_notes_v1', JSON.stringify(dismissed));
  syncDismissedRestoreBars();
}

function initDismissibleFolds() {
  const dismissed = getDismissedNotesMap();
  document.querySelectorAll('details.dismissible-fold[data-dismiss-id]').forEach(el => {
    const id = el.getAttribute('data-dismiss-id');
    if (id && dismissed[id]) {
      el.classList.add('is-dismissed');
    }
  });
  syncDismissedRestoreBars();
}

/* ===== CUTE RECENTLY UPDATED MENU "N" BADGE (CLICK TO DISMISS) ===== */
// 대시보드 메뉴 수정 시 최근 업데이트된 탭 ID와 버전(v)을 갱신하면
// 사이드바(.nav-btn) 및 모바일 퀵탭(.q-pill) 메뉴 제목 우측 위에 귀여운 N 뱃지가 표시되며,
// 사용자가 해당 메뉴(또는 N 마크)를 클릭하면 사라지고 같은 버전에서는 다시 뜨지 않습니다.

const CUTE_N_BADGE_SVG = `<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="6.5" fill="#ff4b6e"/><path d="M6.4 13.8V6.2L13.6 13.8V6.2" fill="none" stroke="#ffffff" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function getSeenUpdateMap() {
  try {
    return JSON.parse(safeStorageGet('wowf_seen_updates_v1', '{}') || '{}') || {};
  } catch (e) {
    return {};
  }
}

function isTabUpdateUnseen(tabId) {
  const info = RECENTLY_UPDATED_TABS[tabId];
  if (!info) return false;
  const seen = getSeenUpdateMap();
  return seen[tabId] !== info.v;
}

function syncMobileFabDot() {
  const fab = document.getElementById('mobileMenuFab');
  const anyUnseen = Object.keys(RECENTLY_UPDATED_TABS).some(isTabUpdateUnseen);
  if (fab) fab.classList.toggle('has-unseen', anyUnseen);
  const dismissBtn = document.getElementById('dismissAllBadgesBtn');
  if (dismissBtn) {
    dismissBtn.classList.toggle('all-read', !anyUnseen);
    dismissBtn.disabled = !anyUnseen;
  }
}

function dismissAllNavUpdatedBadges() {
  const seen = getSeenUpdateMap();
  Object.keys(RECENTLY_UPDATED_TABS).forEach(tabId => {
    seen[tabId] = RECENTLY_UPDATED_TABS[tabId].v;
  });
  safeStorageSet('wowf_seen_updates_v1', JSON.stringify(seen));
  document.querySelectorAll('.nav-new-badge').forEach(badge => {
    badge.classList.add('dismissing');
    setTimeout(() => badge.remove(), 170);
  });
  syncMobileFabDot();
}

function jumpToProfFold(foldId) {
  const el = document.getElementById(foldId);
  if (!el) return;
  el.open = true;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.add('jump-highlight');
  setTimeout(() => el.classList.remove('jump-highlight'), 1500);
}

function filterAhCharts(rawQuery) {
  const q = (rawQuery || '').trim().toLowerCase();
  const clearBtn = document.getElementById('ahFilterClear');
  const statusEl = document.getElementById('ahFilterStatus');
  const stack = document.getElementById('ahFoldStack');
  if (!stack) return;
  if (clearBtn) clearBtn.hidden = !q;

  const folds = Array.from(stack.querySelectorAll(':scope > details.fold-card'));
  if (!q) {
    folds.forEach(f => {
      f.classList.remove('ah-hidden');
      f.querySelectorAll('.pchart-card').forEach(c => c.classList.remove('ah-hidden'));
    });
    if (statusEl) statusEl.textContent = '';
    return;
  }

  let matchedCards = 0;
  let matchedCats = 0;
  folds.forEach(f => {
    const cards = Array.from(f.querySelectorAll('.pchart-card'));
    const sumText = (f.querySelector('summary')?.textContent || '').toLowerCase();
    const catMatch = sumText.includes(q);
    let foldHits = 0;
    cards.forEach(c => {
      const hit = catMatch || (c.textContent || '').toLowerCase().includes(q);
      c.classList.toggle('ah-hidden', !hit);
      if (hit) foldHits++;
    });
    f.classList.toggle('ah-hidden', foldHits === 0);
    if (foldHits > 0) {
      f.open = true;
      matchedCards += foldHits;
      matchedCats++;
    }
  });

  if (statusEl) {
    statusEl.textContent = matchedCards > 0
      ? `${matchedCats}개 카테고리 · ${matchedCards}개 품목 일치`
      : '일치하는 품목 없음';
  }
}

function quickAhFilter(term) {
  const inp = document.getElementById('ahFilterInput');
  if (!inp) return;
  inp.value = term;
  filterAhCharts(term);
  inp.focus();
}

function clearAhFilter() {
  const inp = document.getElementById('ahFilterInput');
  if (inp) inp.value = '';
  filterAhCharts('');
}

function scrollToDashboardTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initScrollTopFab() {
  const btn = document.getElementById('scrollTopFab');
  if (!btn || window.__wowfScrollTopBound) return;
  window.__wowfScrollTopBound = true;
  const onScroll = () => {
    btn.classList.toggle('show', (window.scrollY || 0) > 320);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function dismissNavUpdatedBadge(tabId) {
  const info = RECENTLY_UPDATED_TABS[tabId];
  if (!info) return;
  const seen = getSeenUpdateMap();
  if (seen[tabId] !== info.v) {
    seen[tabId] = info.v;
    safeStorageSet('wowf_seen_updates_v1', JSON.stringify(seen));
  }
  document.querySelectorAll(`.nav-btn[data-tab="${tabId}"] .nav-new-badge, .q-pill[data-tab="${tabId}"] .nav-new-badge`).forEach(badge => {
    badge.classList.add('dismissing');
    setTimeout(() => badge.remove(), 170);
  });
  syncMobileFabDot();
}

function createCuteNBadge(tabId, summary) {
  const badge = document.createElement('span');
  badge.className = 'nav-new-badge';
  badge.innerHTML = CUTE_N_BADGE_SVG;
  badge.setAttribute('aria-label', '최근 업데이트');
  badge.title = summary + ' (클릭하면 사라짐)';
  badge.addEventListener('click', ev => {
    ev.stopPropagation();
    dismissNavUpdatedBadge(tabId);
  });
  return badge;
}

function applyNavUpdatedBadges() {
  document.querySelectorAll('.nav-new-badge').forEach(el => el.remove());

  // 1) 사이드바 메뉴 제목 우측 위
  document.querySelectorAll('.nav-btn[data-tab]').forEach(btn => {
    const tabId = btn.getAttribute('data-tab');
    const show = isTabUpdateUnseen(tabId);
    const titleSpan = btn.querySelector('span:first-child');
    if (!titleSpan) return;
    titleSpan.classList.toggle('nav-title-wrap', show);
    if (!show) return;
    titleSpan.appendChild(createCuteNBadge(tabId, RECENTLY_UPDATED_TABS[tabId].text));
  });

  // 2) 모바일/좁은 화면 상단 퀵탭 메뉴 제목 우측 위
  document.querySelectorAll('.q-pill[data-tab]').forEach(pill => {
    const tabId = pill.getAttribute('data-tab');
    if (!isTabUpdateUnseen(tabId)) return;
    pill.appendChild(createCuteNBadge(tabId, RECENTLY_UPDATED_TABS[tabId].text));
  });
  syncMobileFabDot();
}

function toggleAllProfMenus() {
  const stack = document.getElementById('profFoldStack');
  if (!stack) return;
  const folds = Array.from(stack.querySelectorAll(':scope > details.fold-card:not(.is-dismissed)'));
  const anyClosed = folds.some(d => !d.open);
  folds.forEach(d => { d.open = anyClosed; });
}

function toggleAllRuleMenus() {
  const stack = document.getElementById('rulesFoldStack');
  if (!stack) return;
  const folds = Array.from(stack.querySelectorAll(':scope > details.fold-card'));
  const anyClosed = folds.some(d => !d.open);
  folds.forEach(d => { d.open = anyClosed; });
}

/* ===== CHARACTER GROWTH LINE CHARTS (Lv.26 -> Lv.52 INTERACTIVE MULTI-LINE SVG) ===== */
function renderGrowthMultiChart(cfg, history) {
  const W = 440, H = 205, padL = 48, padR = 18, padT = 18, padB = 30;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const n = history.length;

  let allVals = [];
  cfg.series.forEach(s => {
    history.forEach(row => {
      const v = row[s.key];
      if (typeof v === 'number' && !isNaN(v)) allVals.push(v);
    });
  });
  if (!allVals.length) return '';

  let minV = cfg.zeroBase ? 0 : Math.min(...allVals);
  let maxV = Math.max(...allVals);
  const padVal = Math.max((maxV - minV) * 0.14, 10);
  if (!cfg.zeroBase) minV = Math.max(0, Math.floor((minV - padVal * 0.6) / 10) * 10);
  maxV = Math.ceil((maxV + padVal) / 10) * 10;
  const span = Math.max(maxV - minV, 1);

  const xAt = i => padL + (n === 1 ? plotW / 2 : (i / (n - 1)) * plotW);
  const yAt = v => padT + (1 - (v - minV) / span) * plotH;

  const yTicks = [maxV, Math.round((maxV + minV) / 2), minV];
  const gridSvg = yTicks.map(tv => {
    const yy = yAt(tv);
    return `<line x1="${padL}" y1="${yy.toFixed(1)}" x2="${W - padR}" y2="${yy.toFixed(1)}" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3,3"/>` +
           `<text x="${padL - 7}" y="${(yy + 4).toFixed(1)}" font-size="11" font-weight="700" text-anchor="end" fill="currentColor" fill-opacity="0.65">${cfg.fmtAxis ? cfg.fmtAxis(tv) : tv.toLocaleString()}</text>`;
  }).join('');

  const xLabelsSvg = history.map((row, i) => {
    const xx = xAt(i);
    const isLast = i === n - 1;
    return `<text x="${xx.toFixed(1)}" y="${H - 9}" font-size="11" font-weight="${isLast ? '850' : '700'}" text-anchor="middle" fill="${isLast ? 'var(--arcane)' : 'currentColor'}" fill-opacity="${isLast ? '1' : '0.68'}">${row.lv}</text>`;
  }).join('');

  const seriesSvg = cfg.series.map(s => {
    const validPts = [];
    history.forEach((row, i) => {
      const v = row[s.key];
      if (typeof v === 'number' && !isNaN(v)) {
        validPts.push({ i, x: xAt(i), y: yAt(v), v, pending: !!(row.pendingCe && s.ceDependent) });
      }
    });
    if (!validPts.length) return '';

    // Solid segments vs dashed pending segment
    let segSvg = '';
    for (let k = 0; k < validPts.length - 1; k++) {
      const a = validPts[k], b = validPts[k + 1];
      const dashed = b.pending ? 'stroke-dasharray="5,4"' : '';
      segSvg += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${s.color}" stroke-width="2.6" stroke-linecap="round" ${dashed} pointer-events="none"/>`;
    }

    // Soft area fill for primary series
    let areaSvg = '';
    if (s.area && validPts.length > 1) {
      const polyPts = validPts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
      const firstX = validPts[0].x.toFixed(1), lastX = validPts[validPts.length - 1].x.toFixed(1);
      const baseY = (padT + plotH).toFixed(1);
      areaSvg = `<polygon points="${firstX},${baseY} ${polyPts} ${lastX},${baseY}" fill="${s.color}" fill-opacity="0.09" pointer-events="none"/>`;
    }

    const dotsSvg = validPts.map((p, idx) => {
      const isLast = idx === validPts.length - 1;
      const r = isLast ? 4.6 : 3.4;
      const fill = p.pending ? 'var(--rd-paper, #fff)' : s.color;
      return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${s.color}" stroke-width="${p.pending ? '2.2' : '1.5'}" pointer-events="none"/>`;
    }).join('');

    return areaSvg + segSvg + dotsSvg;
  }).join('');

  // Compute headline delta for first series (first valid -> last valid)
  const primary = cfg.series[0];
  const pVals = history.map(r => r[primary.key]).filter(v => typeof v === 'number' && !isNaN(v));
  const firstVal = pVals[0], lastVal = pVals[pVals.length - 1];
  const pct = firstVal > 0 ? Math.round(((lastVal - firstVal) / firstVal) * 100) : 0;

  const legendHtml = cfg.series.map(s => {
    const vals = history.map(r => r[s.key]).filter(v => typeof v === 'number' && !isNaN(v));
    const cur = vals.length ? vals[vals.length - 1] : null;
    const isPending = history[n - 1].pendingCe && (history[n - 1][s.key] === null || s.ceDependent);
    const valText = cur !== null ? `${cfg.fmtVal ? cfg.fmtVal(cur) : cur.toLocaleString()}${isPending && history[n - 1][s.key] !== null ? '+' : ''}` : '대기';
    return `<span class="gchart-leg-item"><span class="gchart-leg-dot" style="background:${s.color};"></span>${s.label} <strong>${valText}</strong></span>`;
  }).join('');

  return `<div class="gchart-card" data-chart-id="${cfg.id}">
    <div class="gchart-head">
      <div class="gchart-title-block">
        <strong>${cfg.title}</strong>
        <span class="gchart-sub">${cfg.subtitle}</span>
      </div>
      <span class="badge ${cfg.hasPending ? 'warn' : 'verified'}">${cfg.badgeText || `+${pct}% 성장`}</span>
    </div>
    <div class="gchart-legend">${legendHtml}</div>
    <div class="gchart-svg-wrap" onpointermove="onGrowthChartMove(event, '${cfg.id}')" onpointerleave="onGrowthChartLeave('${cfg.id}')" onclick="onGrowthChartMove(event, '${cfg.id}')">
      <svg class="gchart-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        ${gridSvg}
        ${xLabelsSvg}
        ${seriesSvg}
        <line class="gchart-xhair" id="gxh_${cfg.id}" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" stroke="var(--arcane)" stroke-width="1.3" stroke-dasharray="3,3" style="display:none;" pointer-events="none"/>
        <g class="gchart-focus-dots" id="gfd_${cfg.id}" pointer-events="none"></g>
      </svg>
      <div class="gchart-float-tip" id="gtip_${cfg.id}" hidden></div>
    </div>
  </div>`;
}

const GROWTH_CHART_CONFIGS = [
  {
    id: 'sp',
    title: '① 주문력 성장 추이 (Lv.26 → Lv.53)',
    subtitle: '일반 주문력 56→333(+495%!) · 주문 작렬(+65 SP) 교체 🔥',
    badgeText: '일반 +495% 🔥',
    zeroBase: true,
    hasPending: false,
    series: [
      { key: 'genSp', label: '일반 주문력(전학파)', color: '#7c3aed', area: true, ceDependent: false },
      { key: 'arcSp', label: '비전 유효 주문력', color: '#2563eb', area: false, ceDependent: false }
    ]
  },
  {
    id: 'dmg',
    title: '② 기대 딜 · 콤보 DPS 성장',
    subtitle: '신화6(1,035!) · 비격3(814) · 보스 298 DPS(탄막 386 🔥)',
    badgeText: '콤보 +224% 🔥',
    zeroBase: true,
    hasPending: false,
    series: [
      { key: 'amDmg', label: '신비한 화살', color: '#7c3aed', area: true, ceDependent: false },
      { key: 'awDmg', label: '비전 격노', color: '#db2777', area: false, ceDependent: false },
      { key: 'comboDps', label: '보스 콤보 DPS', color: '#059669', area: false, ceDependent: false }
    ]
  },
  {
    id: 'hpmp',
    title: '③ 생존 · 자원 성장 (노버프 HP / MP)',
    subtitle: 'HP 1,822(+184%) · MP 4,056(+194% · 4,000 돌파 🔥)',
    badgeText: 'MP 4,056 🔥',
    zeroBase: true,
    hasPending: false,
    series: [
      { key: 'mp', label: '최대 마나 MP', color: '#2563eb', area: true, ceDependent: false },
      { key: 'hp', label: '최대 생명력 HP', color: '#ef4444', area: false, ceDependent: false }
    ]
  },
  {
    id: 'stats',
    title: '④ 핵심 스탯 & 방어도 · 마법봉 DPS',
    subtitle: '방어 650(+86%) · 지능 215(+28↑) · 정신 135 · 법봉 50 DPS',
    badgeText: '방어 650 · 지 215',
    zeroBase: true,
    hasPending: false,
    series: [
      { key: 'armor', label: '방어도', color: '#d97706', area: true, ceDependent: false },
      { key: 'intel', label: '지능', color: '#2563eb', area: false, ceDependent: false },
      { key: 'spi', label: '정신력', color: '#0891b2', area: false, ceDependent: false },
      { key: 'wandDps', label: '마법봉 DPS', color: '#059669', area: false, ceDependent: false }
    ]
  }
];

function onGrowthChartMove(ev, chartId) {
  if (typeof CHARACTER_GROWTH_HISTORY === 'undefined') return;
  const baseId = chartId.startsWith('sk_') ? chartId.slice(3) : chartId;
  const cfg = GROWTH_CHART_CONFIGS.find(c => c.id === baseId);
  if (!cfg) return;
  const wrap = ev.currentTarget;
  const svg = wrap.querySelector('svg');
  const tip = document.getElementById(`gtip_${chartId}`);
  const xh = document.getElementById(`gxh_${chartId}`);
  const fd = document.getElementById(`gfd_${chartId}`);
  if (!svg || !tip) return;

  const rect = svg.getBoundingClientRect();
  const W = 440, H = 205, padL = 48, padR = 18, padT = 18, padB = 30;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const relX = ((ev.clientX - rect.left) / Math.max(rect.width, 1)) * W;
  const n = CHARACTER_GROWTH_HISTORY.length;
  let idx = Math.round(((relX - padL) / plotW) * (n - 1));
  idx = Math.max(0, Math.min(n - 1, idx));

  const row = CHARACTER_GROWTH_HISTORY[idx];
  const prevRow = idx > 0 ? CHARACTER_GROWTH_HISTORY[idx - 1] : null;
  const xPos = padL + (idx / (n - 1)) * plotW;

  // Recompute y scale to position highlight rings
  let allVals = [];
  cfg.series.forEach(s => {
    CHARACTER_GROWTH_HISTORY.forEach(r => {
      if (typeof r[s.key] === 'number' && !isNaN(r[s.key])) allVals.push(r[s.key]);
    });
  });
  let minV = cfg.zeroBase ? 0 : Math.min(...allVals);
  let maxV = Math.max(...allVals);
  const padVal = Math.max((maxV - minV) * 0.14, 10);
  if (!cfg.zeroBase) minV = Math.max(0, Math.floor((minV - padVal * 0.6) / 10) * 10);
  maxV = Math.ceil((maxV + padVal) / 10) * 10;
  const span = Math.max(maxV - minV, 1);
  const yAt = v => padT + (1 - (v - minV) / span) * plotH;

  if (xh) {
    xh.setAttribute('x1', xPos.toFixed(1));
    xh.setAttribute('x2', xPos.toFixed(1));
    xh.style.display = 'block';
  }
  if (fd) {
    fd.innerHTML = cfg.series.map(s => {
      const v = row[s.key];
      if (typeof v !== 'number' || isNaN(v)) return '';
      const yy = yAt(v);
      return `<circle cx="${xPos.toFixed(1)}" cy="${yy.toFixed(1)}" r="6.2" fill="none" stroke="${s.color}" stroke-width="2.2"/>`;
    }).join('');
  }

  const rowsHtml = cfg.series.map(s => {
    const v = row[s.key];
    if (v === null || typeof v !== 'number') {
      return `<div class="gtip-row"><span class="gchart-leg-dot" style="background:${s.color};"></span><span>${s.label}</span><strong>⏳ /ce 대기</strong></div>`;
    }
    let deltaHtml = '';
    if (prevRow && typeof prevRow[s.key] === 'number' && prevRow[s.key] > 0) {
      const d = v - prevRow[s.key];
      const sign = d >= 0 ? '+' : '';
      deltaHtml = ` <em class="${d >= 0 ? 'up' : 'dn'}">(${sign}${Number.isInteger(d) ? d : d.toFixed(1)})</em>`;
    }
    const suffix = (row.pendingCe && s.ceDependent) ? '+ (하한)' : '';
    return `<div class="gtip-row"><span class="gchart-leg-dot" style="background:${s.color};"></span><span>${s.label}</span><strong>${v.toLocaleString()}${suffix}${deltaHtml}</strong></div>`;
  }).join('');

  tip.innerHTML = `<div class="gtip-head"><strong>${row.lv}</strong> · ${row.date} · ${row.weapon}</div>` +
    `<div class="gtip-event">${row.event}</div>` + rowsHtml;
  tip.hidden = false;

  const pctX = (xPos / W) * 100;
  tip.style.left = pctX > 56 ? 'auto' : `${Math.min(pctX + 3, 55)}%`;
  tip.style.right = pctX > 56 ? `${Math.min(100 - pctX + 3, 55)}%` : 'auto';
}

function onGrowthChartLeave(chartId) {
  const tip = document.getElementById(`gtip_${chartId}`);
  const xh = document.getElementById(`gxh_${chartId}`);
  const fd = document.getElementById(`gfd_${chartId}`);
  if (tip) tip.hidden = true;
  if (xh) xh.style.display = 'none';
  if (fd) fd.innerHTML = '';
}

function renderGrowthCharts() {
  if (typeof CHARACTER_GROWTH_HISTORY === 'undefined') return;
  const grid = document.getElementById('growthChartGrid');
  if (grid) {
    grid.innerHTML = GROWTH_CHART_CONFIGS.map(cfg => renderGrowthMultiChart(cfg, CHARACTER_GROWTH_HISTORY)).join('');
  }
  const skillMini = document.getElementById('skillsGrowthMiniChart');
  if (skillMini) {
    const miniCfgs = [
      { ...GROWTH_CHART_CONFIGS[0], id: 'sk_sp' },
      { ...GROWTH_CHART_CONFIGS[1], id: 'sk_dmg' }
    ];
    skillMini.innerHTML = miniCfgs.map(cfg => renderGrowthMultiChart(cfg, CHARACTER_GROWTH_HISTORY)).join('');
  }
}

function bootDashboard() {
  if (window.__wowfBooted) return;
  window.__wowfBooted = true;
  const notice = document.getElementById('jsBlockedNotice');
  if (notice) notice.style.display = 'none';

  const runSafe = (name, fn) => {
    try { if (typeof fn === 'function') fn(); }
    catch (err) { try { console.warn('[WoWF Init]', name, err); } catch (e) {} }
  };

  if (safeStorageGet('wowf_sidebar_collapsed', '0') === '1' && !isDrawerMode()) {
    document.body.classList.add('sidebar-collapsed');
  }
  runSafe('injectTableLabels', injectTableLabels);
  runSafe('initAutoHideHeader', initAutoHideHeader);
  runSafe('initMemphisTheme', typeof initMemphisTheme === 'function' ? initMemphisTheme : null);
  runSafe('applyNavUpdatedBadges', applyNavUpdatedBadges);
  runSafe('renderInGameTalentTrees', renderInGameTalentTrees);
  runSafe('updateCharStatLab', updateCharStatLab);
  runSafe('updateAllSim', updateAllSim);
  runSafe('applyWowItemMeta', applyWowItemMeta);
  runSafe('hydrateWowTooltips', hydrateWowTooltips);
  runSafe('initWowTooltipEvents', initWowTooltipEvents);
  runSafe('applyTableMode', applyTableMode);
  runSafe('syncFilterDrawersForWidth', syncFilterDrawersForWidth);
  runSafe('updateCalc', updateCalc);
  runSafe('updateStatCalc', updateStatCalc);
  runSafe('initInteractiveMap', initInteractiveMap);
  runSafe('initMicroMap', initMicroMap);
  runSafe('initAtlasSearch', initAtlasSearch);
  runSafe('initQuestChecks', initQuestChecks);
  runSafe('renderMatPriceCharts', renderMatPriceCharts);
  runSafe('renderGrowthCharts', renderGrowthCharts);
  runSafe('initDismissibleFolds', initDismissibleFolds);
  runSafe('initScrollTopFab', initScrollTopFab);

  const saved = safeStorageGet('wowf_active_tab_v2', null);
  if (saved) {
    runSafe('openTab', () => openTab(saved, null, { silent: true }));
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootDashboard);
} else {
  bootDashboard();
}
