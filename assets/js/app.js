// ===========================
// LANGUAGE DATA (37 Languages)
// ===========================
const LANGS = [
    { code:'en',  name:'English',        flag:'https://flagcdn.com/w40/us.png',  voice:'en-US' },
    { code:'ar',  name:'العربية',         flag:'https://flagcdn.com/w40/sa.png',  voice:'ar-SA' },
    { code:'es',  name:'Español',         flag:'https://flagcdn.com/w40/es.png',  voice:'es-ES' },
    { code:'fr',  name:'Français',        flag:'https://flagcdn.com/w40/fr.png',  voice:'fr-FR' },
    { code:'hi',  name:'हिन्दी भाषा',      flag:'https://flagcdn.com/w40/in.png',  voice:'hi-IN' },
    { code:'ru',  name:'Русский',         flag:'https://flagcdn.com/w40/ru.png',  voice:'ru-RU' },
    { code:'pt',  name:'Português',       flag:'https://flagcdn.com/w40/pt.png',  voice:'pt-PT' },
    { code:'id',  name:'Indonesia',       flag:'https://flagcdn.com/w40/id.png',  voice:'id-ID' },
    { code:'de',  name:'Deutsch',         flag:'https://flagcdn.com/w40/de.png',  voice:'de-DE' },
    { code:'ja',  name:'日本人',            flag:'https://flagcdn.com/w40/jp.png',  voice:'ja-JP' },
    { code:'ko',  name:'한국인',            flag:'https://flagcdn.com/w40/kr.png',  voice:'ko-KR' },
    { code:'tr',  name:'Türkiye',         flag:'https://flagcdn.com/w40/tr.png',  voice:'tr-TR' },
    { code:'bs',  name:'Bosanski',        flag:'https://flagcdn.com/w40/ba.png',  voice:'bs'    },
    { code:'no',  name:'Norsk',           flag:'https://flagcdn.com/w40/no.png',  voice:'nb-NO' },
    { code:'pl',  name:'Polskie',         flag:'https://flagcdn.com/w40/pl.png',  voice:'pl-PL' },
    { code:'fil', name:'Pilipinas',       flag:'https://flagcdn.com/w40/ph.png',  voice:'fil-PH'},
    { code:'be',  name:'Беларусь',        flag:'https://flagcdn.com/w40/by.png',  voice:'be'    },
    { code:'ro',  name:'Română',          flag:'https://flagcdn.com/w40/ro.png',  voice:'ro-RO' },
    { code:'sk',  name:'Slovenský',       flag:'https://flagcdn.com/w40/sk.png',  voice:'sk-SK' },
    { code:'sv',  name:'Sverige',         flag:'https://flagcdn.com/w40/se.png',  voice:'sv-SE' },
    { code:'sq',  name:'Shqiptare',       flag:'https://flagcdn.com/w40/al.png',  voice:'sq-AL' },
    { code:'vi',  name:'Tiếng Việt',      flag:'https://flagcdn.com/w40/vn.png',  voice:'vi-VN' },
    { code:'fa',  name:'فارسی',            flag:'https://flagcdn.com/w40/ir.png',  voice:'fa-IR' },
    { code:'zh',  name:'中国人',            flag:'https://flagcdn.com/w40/cn.png',  voice:'zh-CN' },
    { code:'th',  name:'ภาษาไทย',          flag:'https://flagcdn.com/w40/th.png',  voice:'th-TH' },
    { code:'bg',  name:'български',       flag:'https://flagcdn.com/w40/bg.png',  voice:'bg-BG' },
    { code:'he',  name:'עברית',            flag:'https://flagcdn.com/w40/il.png',  voice:'he-IL' },
    { code:'el',  name:'Ελλάδα',          flag:'https://flagcdn.com/w40/gr.png',  voice:'el-GR' },
    { code:'cs',  name:'čeština',         flag:'https://flagcdn.com/w40/cz.png',  voice:'cs-CZ' },
    { code:'hr',  name:'Hrvatska',        flag:'https://flagcdn.com/w40/hr.png',  voice:'hr-HR' },
    { code:'hy',  name:'Հայերեն',         flag:'https://flagcdn.com/w40/am.png',  voice:'hy-AM' },
    { code:'ne',  name:'नेपाली',           flag:'https://flagcdn.com/w40/np.png',  voice:'ne-NP' },
    { code:'uk',  name:'український',     flag:'https://flagcdn.com/w40/ua.png',  voice:'uk-UA' },
    { code:'mn',  name:'монгол',          flag:'https://flagcdn.com/w40/mn.png',  voice:'mn'    },
    { code:'my',  name:'မြန်မာ',           flag:'https://flagcdn.com/w40/mm.png',  voice:'my'    },
    { code:'ka',  name:'ქართული',         flag:'https://flagcdn.com/w40/ge.png',  voice:'ka-GE' },
    { code:'bn',  name:'বাঙালি',           flag:'https://flagcdn.com/w40/bd.png',  voice:'bn-BD' },
];

// ===========================
// HOME GAME DATA
// ===========================
const DEFAULT_GAMES = [
    { title:'GTA 5', color:'f9a825', text:'GTA V' },
    { title:'GTA 4', color:'455a64', text:'GTA IV' },
    { title:'GTA San Andreas', color:'e64a19', text:'GTA SA' },
    { title:'GTA Vice City', color:'c2185b', text:'GTA VC' },
    { title:'GTA Liberty City Stories', color:'303f9f', text:'GTA LCS' },
    { title:'GTA Chinatown Wars', color:'00796b', text:'GTA CW' },
    { title:'GTA 2', color:'616161', text:'GTA 2' },
    { title:'GTA London 1969', color:'8d6e63', text:'GTA London' },
    { title:'GTA Advance', color:'546e7a', text:'GTA Advance' }
];

function getGameList() {
    try {
        const saved = localStorage.getItem('nox_admin_games');
        const games = saved ? JSON.parse(saved) : DEFAULT_GAMES;
        return window.NoxSecurity ? window.NoxSecurity.validateGames(games, DEFAULT_GAMES) : games;
    } catch (e) {
        return DEFAULT_GAMES;
    }
}

function buildGameGrid(force = false) {
    const grid = document.getElementById('game-grid');
    if (!grid) return;
    if (force) grid.innerHTML = '';
    if (grid.children.length) return;

    getGameList().forEach(game => {
        const safeTitle = String(game.title ?? '').slice(0, 60);
        const safeText = String(game.text ?? safeTitle).slice(0, 24);
        const safeColor = window.NoxSecurity ? window.NoxSecurity.safeHexColor(game.color) : game.color;
        const card = document.createElement('button');
        const cover = document.createElement('div');
        const label = document.createElement('div');

        card.type = 'button';
        card.className = 'game-card';
        card.setAttribute('aria-label', `Open ${safeTitle} cheats`);
        card.onclick = () => openCheat(safeTitle);

        cover.className = 'game-cover';
        cover.style.backgroundImage = `linear-gradient(135deg, rgba(0,0,0,0.10), rgba(0,0,0,0.36)), url('https://placehold.co/172x172/${safeColor}/white?text=${encodeURIComponent(safeText)}')`;

        label.className = 'game-label';
        label.textContent = safeTitle;

        card.appendChild(cover);
        card.appendChild(label);
        grid.appendChild(card);
    });
}

// ===========================
// APP STATE
// ===========================
let S = {
    lang: 'en',
    voiceLang: 'en',
    dark: false,
    style: 'original',
    btnSize: 34,
    txtSize: 11,
    voice: true
};

function loadS() {
    try {
        const d = localStorage.getItem('nox_s');
        if (d) S = { ...S, ...JSON.parse(d) };
    } catch(e) {}
}
function saveS() {
    try { localStorage.setItem('nox_s', JSON.stringify(S)); } catch(e) {}
}

// ===========================
// NAVIGATION
// ===========================
let langReturnPage = 'versions';
let langIsVoice = false;

function openNav() {
    document.getElementById('sidebar').style.width = '280px';
    document.getElementById('overlay').style.display = 'block';
}
function closeNav() {
    document.getElementById('sidebar').style.width = '0';
    document.getElementById('overlay').style.display = 'none';
}

const ALL_PAGES = ['versions','cheats','language','settings','help'];

function showPage(id) {
    ALL_PAGES.forEach(p => {
        document.getElementById('page-' + p).style.display = 'none';
    });
    document.getElementById('page-' + id).style.display = 'block';

    const titles = {
        versions:'Versions', cheats:'Cheats', language:'Language',
        settings:'Settings', help:'Help'
    };
    document.getElementById('page-title').innerText = titles[id] || id;

    const navIcon = document.getElementById('nav-icon');
    const barAction = document.getElementById('bar-action');

    if (id === 'versions') {
        navIcon.innerText = 'menu';
        navIcon.onclick = openNav;
        barAction.innerText = 'settings';
        barAction.style.display = 'block';
        barAction.onclick = () => showPage('settings');
        buildGameGrid();
    } else if (id === 'settings') {
        navIcon.innerText = 'arrow_back';
        navIcon.onclick = () => showPage('versions');
        barAction.innerText = 'sync';
        barAction.onclick = resetSettings;
    } else {
        navIcon.innerText = 'arrow_back';
        if (id === 'language') {
            navIcon.onclick = () => showPage(langReturnPage);
        } else {
            navIcon.onclick = () => showPage('versions');
        }
        barAction.style.display = 'none';
    }

    // Update active sidebar item
    ['versions','language','settings','help'].forEach(p => {
        const el = document.getElementById('menu-' + p);
        if (el) el.classList.toggle('active', p === id);
    });

    if (id === 'language') buildLangList();
    if (id === 'settings') refreshSettingsUI();
    closeNav();
}

function openCheat(game) {
    ALL_PAGES.forEach(p => {
        document.getElementById('page-' + p).style.display = 'none';
    });
    document.getElementById('page-cheats').style.display = 'block';
    document.getElementById('page-title').innerText = game;

    const navIcon = document.getElementById('nav-icon');
    navIcon.innerText = 'arrow_back';
    navIcon.onclick = () => showPage('versions');

    const barAction = document.getElementById('bar-action');
    barAction.style.display = 'none';

    updatePlatformUI();
    closeNav();
}

// ===========================
// LANGUAGE PAGE
// ===========================
function gotoLang(returnPage) {
    langReturnPage = returnPage;
    langIsVoice = false;
    showPage('language');
}

function gotoVoiceLang() {
    langReturnPage = 'settings';
    langIsVoice = true;
    ALL_PAGES.forEach(p => { document.getElementById('page-' + p).style.display = 'none'; });
    document.getElementById('page-language').style.display = 'block';
    document.getElementById('page-title').innerText = 'Voice Language';
    const navIcon = document.getElementById('nav-icon');
    navIcon.innerText = 'arrow_back';
    navIcon.onclick = () => showPage('settings');
    document.getElementById('bar-action').style.display = 'none';
    buildLangList();
    closeNav();
}

function buildLangList() {
    const container = document.getElementById('lang-list');
    container.innerHTML = '';
    const selected = langIsVoice ? S.voiceLang : S.lang;
    LANGS.forEach(l => {
        const div = document.createElement('div');
        div.className = 'lang-item' + (l.code === selected ? ' active' : '');
        div.onclick = () => selectLang(l.code);
        div.innerHTML = `
            <img class="lang-flag" src="${l.flag}" alt="${l.name}"
                 onerror="this.src='https://placehold.co/38x38/007aff/white?text=${l.code.substring(0,2).toUpperCase()}'">
            <span class="lang-name">${l.name}</span>
            <div class="lang-check"><i class="material-icons">check</i></div>
        `;
        container.appendChild(div);
    });
}

function selectLang(code) {
    if (langIsVoice) {
        S.voiceLang = code;
    } else {
        S.lang = code;
    }
    saveS();
    updateFlagIcons();
    buildLangList();
    setTimeout(() => showPage(langReturnPage), 250);
}

function updateFlagIcons() {
    const appL = LANGS.find(l => l.code === S.lang) || LANGS[0];
    const voiceL = LANGS.find(l => l.code === S.voiceLang) || LANGS[0];
    const af = document.getElementById('app-lang-flag');
    const vf = document.getElementById('voice-lang-flag');
    if (af) { af.src = appL.flag; af.style.display = 'block'; }
    if (vf) { vf.src = voiceL.flag; vf.style.display = 'block'; }
}

// ===========================
// SETTINGS
// ===========================
function refreshSettingsUI() {
    document.getElementById('dark-chk').checked = S.dark;
    document.getElementById('voice-chk').checked = S.voice;

    const bs = document.getElementById('sld-btn');
    const ts = document.getElementById('sld-txt');
    bs.value = S.btnSize;
    ts.value = S.txtSize;
    updateSliderBg(bs, S.btnSize, 24, 54);
    updateSliderBg(ts, S.txtSize, 9, 20);

    applyStyle(S.style, false);
    updateFlagIcons();
}

function toggleDark(fromRow = false) {
    const chk = document.getElementById('dark-chk');
    if (fromRow) chk.checked = !chk.checked;
    S.dark = chk.checked;
    document.body.classList.toggle('dark', S.dark);
    saveS();
}

function pickStyle(s) {
    S.style = s;
    applyStyle(s, true);
    saveS();
}

function applyStyle(s, save) {
    const styles = ['original','smooth','marked','gray'];
    const redDot = ['smooth','marked'];
    styles.forEach(x => {
        const opt = document.getElementById('so-' + x);
        const rd = document.getElementById('rd-' + x);
        if (!opt || !rd) return;
        opt.classList.toggle('sel', x === s);
        rd.className = 'radio-dot';
        if (x === s) {
            if (x === 'original') rd.className = 'radio-dot sel-dark';
            else if (x === 'gray') rd.className = 'radio-dot sel-gray';
            else rd.className = 'radio-dot sel-red';
        }
    });
    // Apply to buttons
    const radius = { original:'50%', smooth:'10px', marked:'50%', gray:'6px' };
    const border = { original:'none', smooth:'none', marked:'3px solid #f44336', gray:'none' };
    document.querySelectorAll('.gbtn:not(.gbtn-pc)').forEach(b => {
        b.style.borderRadius = radius[s] || '50%';
        b.style.border = border[s] || 'none';
    });
}

function applyBtnSize(v) {
    S.btnSize = parseInt(v);
    document.querySelectorAll('.gbtn:not(.gbtn-pc)').forEach(b => {
        b.style.width = v + 'px';
        b.style.height = v + 'px';
        b.style.minWidth = v + 'px';
    });
    updateSliderBg(document.getElementById('sld-btn'), v, 24, 54);
    saveS();
}

function applyTxtSize(v) {
    S.txtSize = parseInt(v);
    document.querySelectorAll('.gbtn:not(.gbtn-pc)').forEach(b => {
        b.style.fontSize = (v * 0.75) + 'px';
    });
    updateSliderBg(document.getElementById('sld-txt'), v, 9, 20);
    saveS();
}

function updateSliderBg(el, v, min, max) {
    if (!el) return;
    const pct = ((v - min) / (max - min)) * 100;
    el.style.background = `linear-gradient(to right, #007aff ${pct}%, #ddd ${pct}%)`;
}

function toggleVoice(fromRow = false) {
    const chk = document.getElementById('voice-chk');
    if (fromRow) chk.checked = !chk.checked;
    S.voice = chk.checked;
    saveS();
    document.querySelectorAll('.speak-btn').forEach(b => {
        b.style.visibility = S.voice ? 'visible' : 'hidden';
    });
}

function resetSettings() {
    S = { lang:'en', voiceLang:'en', dark:false, style:'original', btnSize:34, txtSize:11, voice:true };
    saveS();
    document.body.classList.remove('dark');
    refreshSettingsUI();
}

// ===========================
// CHEAT CODES
// ===========================
const CHEATS = {
    ps: {
        c1: `<div class="gbtn">▲</div><div class="gbtn">R2</div><div class="gbtn">◀</div><div class="gbtn">L1</div><div class="gbtn">X</div><div class="gbtn">◀</div><div class="gbtn">L1</div><div class="gbtn">L1</div>`,
        c2: `<div class="gbtn">●</div><div class="gbtn">L1</div><div class="gbtn">▲</div><div class="gbtn">R2</div><div class="gbtn">X</div><div class="gbtn">X</div><div class="gbtn">X</div>`,
        c3: `<div class="gbtn">R1</div><div class="gbtn">R1</div><div class="gbtn">●</div><div class="gbtn">R2</div><div class="gbtn">◀</div><div class="gbtn">▶</div>`,
        c4: `<div class="gbtn">R1</div><div class="gbtn">●</div><div class="gbtn">R2</div><div class="gbtn">▶</div><div class="gbtn">L2</div><div class="gbtn">L1</div><div class="gbtn">L1</div><div class="gbtn">R1</div>`,
        c5: `<div class="gbtn">R1</div><div class="gbtn">R1</div><div class="gbtn">●</div><div class="gbtn">R2</div><div class="gbtn">▶</div><div class="gbtn">◀</div>`
    },
    xbox: {
        c1: `<div class="gbtn gbtn-y">Y</div><div class="gbtn">RT</div><div class="gbtn">◀</div><div class="gbtn">LB</div><div class="gbtn gbtn-a">A</div><div class="gbtn">◀</div><div class="gbtn">LB</div><div class="gbtn">LB</div>`,
        c2: `<div class="gbtn gbtn-b">B</div><div class="gbtn">LB</div><div class="gbtn gbtn-y">Y</div><div class="gbtn">RT</div><div class="gbtn gbtn-a">A</div><div class="gbtn gbtn-a">A</div><div class="gbtn gbtn-a">A</div>`,
        c3: `<div class="gbtn">RB</div><div class="gbtn">RB</div><div class="gbtn gbtn-b">B</div><div class="gbtn">RT</div><div class="gbtn">◀</div><div class="gbtn">▶</div>`,
        c4: `<div class="gbtn">RB</div><div class="gbtn gbtn-b">B</div><div class="gbtn">RT</div><div class="gbtn">▶</div><div class="gbtn">LT</div><div class="gbtn">LB</div><div class="gbtn">LB</div><div class="gbtn">RB</div>`,
        c5: `<div class="gbtn">RB</div><div class="gbtn">RB</div><div class="gbtn gbtn-b">B</div><div class="gbtn">RT</div><div class="gbtn">▶</div><div class="gbtn">◀</div>`
    },
    pc: {
        c1: `<span class="gbtn gbtn-pc">1-999-866-587 (TOOLUP)</span>`,
        c2: `<span class="gbtn gbtn-pc">1-999-887-853 (TURTLE)</span>`,
        c3: `<span class="gbtn gbtn-pc">1-999-529-93787 (LAWYERUP)</span>`,
        c4: `<span class="gbtn gbtn-pc">1-999-727-4348 (RAPIDGT)</span>`,
        c5: `<span class="gbtn gbtn-pc">1-999-5299-3787 (LAWYERUP)</span>`
    }
};

function updatePlatformUI() {
    const p = document.getElementById('plat-select').value;
    ['1','2','3','4','5'].forEach(n => {
        const el = document.getElementById('c' + n);
        if (el) el.innerHTML = CHEATS[p]['c' + n] || '';
    });
    applyBtnSize(S.btnSize);
    applyTxtSize(S.txtSize);
    applyStyle(S.style, false);
    document.querySelectorAll('.speak-btn').forEach(b => {
        b.style.visibility = S.voice ? 'visible' : 'hidden';
    });
}

// ===========================
// SPEECH
// ===========================
function speak(txt) {
    if (!S.voice) return;
    const l = LANGS.find(x => x.code === S.voiceLang) || LANGS[0];
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = l.voice;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
}

// ===========================
// EXIT DIALOG
// ===========================
function showExitDialog() {
    closeNav();
    document.getElementById('exit-dialog').classList.add('show');
}
function hideExitDialog() {
    document.getElementById('exit-dialog').classList.remove('show');
}
function exitApp() {
    window.close();
    if (window.Android && window.Android.exitApp) window.Android.exitApp();
    history.go(-(history.length - 1));
}

// ===========================
// SIDEBAR ACTIONS
// ===========================
function rateApp() {
    closeNav();
    alert('⭐ Thank you for using NOX Cheats!\nRate us on the Play Store.');
}
function shareApp() {
    closeNav();
    if (navigator.share) {
        navigator.share({ title:'NOX Cheats', text:'Best GTA Cheat Codes App!', url: window.location.href });
    } else {
        alert('Share NOX Cheats:\n' + window.location.href);
    }
}
function contactUs() {
    closeNav();
    window.location.href = 'mailto:contact@apknox.online?subject=NOX Cheats Feedback';
}

// ===========================
// INIT
// ===========================
window.onload = function() {
    buildGameGrid();
    loadS();
    // Apply dark mode
    if (S.dark) {
        document.body.classList.add('dark');
        document.getElementById('dark-chk').checked = true;
    }
    // Apply voice toggle
    document.getElementById('voice-chk').checked = S.voice;
    // Refresh settings UI values
    refreshSettingsUI();
    // Update flags
    updateFlagIcons();
};
