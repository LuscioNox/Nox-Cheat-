(function () {
    'use strict';

    const DATA_KEY = 'nox_hub_data';
    const DEFAULT_PIN = '1234';
    let hubData = { games: [], companies: [], updates: [] };

    const $ = id => document.getElementById(id);
    const $$ = selector => Array.from(document.querySelectorAll(selector));
    const slug = value => String(value || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `item-${Date.now()}`;
    const lines = value => String(value || '').split('\n').map(item => item.trim()).filter(Boolean);

    const fallbackData = {
        games: [
            {
                id: 'gta-5', title: 'GTA 5', company: 'Rockstar Games', releaseDate: '2013-09-17',
                description: 'Open-world crime epic with cheats, guides, missions, screenshots, and trailers.',
                image: 'https://placehold.co/900x520/111827/ffffff?text=GTA+V', trending: true, featured: true,
                trailerUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4',
                guide: 'Explore Los Santos, prepare before missions, save often, and use cheats carefully.',
                storyGuide: 'Follow Franklin, Michael, and Trevor through the main story.',
                missionGuide: 'Use armor, fast vehicles, and safe routes for difficult missions.',
                completionGuide: 'Finish story, side missions, collectibles, stunt jumps, and random events.',
                tips: ['Save before using cheats.', 'Keep armor stocked.'], facts: ['GTA 5 remains one of the most played open-world games.'],
                screenshots: ['https://placehold.co/900x520/111827/ffffff?text=GTA+V'],
                cheats: [{ title: 'All Weapons', speech: 'All Weapons cheat', legacyKey: 'c1' }]
            }
        ],
        companies: [
            { id: 'rockstar', name: 'Rockstar Games', logo: 'https://placehold.co/420x220/111827/ffffff?text=Rockstar', description: 'Creators of Grand Theft Auto and Red Dead Redemption.', website: 'https://www.rockstargames.com/', popularGames: ['GTA 5', 'GTA San Andreas'], releaseInfo: 'Major open-world game publisher.', screenshots: ['https://placehold.co/900x500/111827/ffffff?text=Rockstar'], trailerUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4' }
        ],
        updates: [{ title: 'Gaming Hub', text: 'Admin data manager ready.' }]
    };

    function setStatus(message) { $('admin-status').textContent = message; }
    function saveData(message = 'Data saved. Open the app to see changes.') {
        hubData = window.NoxSecurity.validateHubData(hubData, fallbackData);
        localStorage.setItem(DATA_KEY, JSON.stringify(hubData));
        refreshAll();
        setStatus(message);
    }

    async function loadData() {
        try {
            const stored = localStorage.getItem(DATA_KEY);
            if (stored) hubData = JSON.parse(stored);
            else {
                const response = await fetch('assets/data/app-data.json');
                hubData = response.ok ? await response.json() : fallbackData;
            }
        } catch (e) {
            hubData = fallbackData;
        }
        hubData = window.NoxSecurity.validateHubData(hubData, fallbackData);
    }

    function showDashboard() {
        $('login-panel').classList.add('hidden');
        $('dashboard-panel').classList.remove('hidden');
        loadData().then(() => {
            refreshAll();
            setStatus('Logged in.');
        });
    }

    function renderList(kind) {
        const list = kind === 'games' ? $('games-list') : $('companies-list');
        const items = hubData[kind] || [];
        list.innerHTML = items.map(item => `<div class="admin-game-row"><div class="admin-thumb" style="background-image:url('${kind === 'games' ? item.image : item.logo}');background-size:cover;background-position:center"></div><div><div class="admin-row-title">${window.NoxSecurity.escapeText(kind === 'games' ? item.title : item.name)}</div><div class="admin-row-meta">${window.NoxSecurity.escapeText(item.id)} • ${kind === 'games' ? window.NoxSecurity.escapeText(item.company) : window.NoxSecurity.escapeText(item.website)}</div></div><div class="admin-row-actions"><button class="admin-mini-btn" data-edit-${kind}="${item.id}">Edit</button><button class="admin-mini-btn" data-delete-${kind}="${item.id}">Delete</button></div></div>`).join('') || '<div class="empty">No items yet.</div>';
        $$(`[data-edit-${kind}]`).forEach(btn => btn.onclick = () => editItem(kind, btn.dataset[`edit${kind[0].toUpperCase()}${kind.slice(1)}`]));
        $$(`[data-delete-${kind}]`).forEach(btn => btn.onclick = () => deleteItem(kind, btn.dataset[`delete${kind[0].toUpperCase()}${kind.slice(1)}`]));
    }

    function refreshAll() {
        renderList('games');
        renderList('companies');
        $('json-editor').value = JSON.stringify(hubData, null, 2);
    }

    function gameFromForm() {
        const title = $('game-title').value.trim();
        const id = slug($('game-id').value || title);
        if (!title) { setStatus('Game name is required.'); return null; }
        const screenshotList = lines($('game-screenshots').value);
        const cheatLines = lines($('game-cheats').value);
        return {
            id,
            title,
            company: $('game-company').value.trim() || 'Unknown Company',
            releaseDate: $('game-release').value.trim() || 'Unknown',
            image: $('game-image').value.trim() || `https://placehold.co/900x520/111827/ffffff?text=${encodeURIComponent(title)}`,
            trailerUrl: $('game-video').value.trim(),
            trending: true,
            featured: true,
            description: $('game-description').value.trim(),
            guide: $('game-guide').value.trim(),
            storyGuide: $('game-story').value.trim(),
            missionGuide: $('game-mission').value.trim(),
            completionGuide: $('game-completion').value.trim(),
            tips: lines($('game-tips').value),
            facts: lines($('game-facts').value),
            screenshots: screenshotList.length ? screenshotList : [$('game-image').value.trim()].filter(Boolean),
            cheats: cheatLines.map((code, index) => ({ title: `Custom Cheat ${index + 1}`, speech: `Custom Cheat ${index + 1}`, codes: { pc: `<span class="gbtn gbtn-pc">${window.NoxSecurity.escapeText(code)}</span>` } }))
        };
    }

    function companyFromForm() {
        const name = $('company-name').value.trim();
        const id = slug($('company-id').value || name);
        if (!name) { setStatus('Company name is required.'); return null; }
        return {
            id,
            name,
            logo: $('company-logo').value.trim() || `https://placehold.co/420x220/111827/ffffff?text=${encodeURIComponent(name)}`,
            website: $('company-website').value.trim(),
            trailerUrl: $('company-video').value.trim(),
            description: $('company-description').value.trim(),
            popularGames: lines($('company-games').value),
            releaseInfo: $('company-release').value.trim(),
            screenshots: lines($('company-screenshots').value)
        };
    }

    function upsert(kind, item) {
        if (!item) return;
        const list = hubData[kind];
        const index = list.findIndex(existing => existing.id === item.id);
        if (index >= 0) list[index] = { ...list[index], ...item };
        else list.unshift(item);
        saveData(`${kind === 'games' ? 'Game' : 'Company'} saved.`);
        if (kind === 'games') clearGameForm(); else clearCompanyForm();
    }

    function editItem(kind, id) {
        const item = hubData[kind].find(entry => entry.id === id);
        if (!item) return;
        if (kind === 'games') {
            $('game-id').value = item.id; $('game-title').value = item.title; $('game-company').value = item.company;
            $('game-release').value = item.releaseDate; $('game-image').value = item.image; $('game-video').value = item.trailerUrl || '';
            $('game-description').value = item.description || ''; $('game-guide').value = item.guide || ''; $('game-story').value = item.storyGuide || '';
            $('game-mission').value = item.missionGuide || ''; $('game-completion').value = item.completionGuide || ''; $('game-tips').value = (item.tips || []).join('\n');
            $('game-facts').value = (item.facts || []).join('\n'); $('game-screenshots').value = (item.screenshots || []).join('\n'); $('game-cheats').value = (item.cheats || []).map(cheat => cheat.title).join('\n');
            setTab('games');
        } else {
            $('company-id').value = item.id; $('company-name').value = item.name; $('company-logo').value = item.logo; $('company-website').value = item.website;
            $('company-video').value = item.trailerUrl || ''; $('company-description').value = item.description || ''; $('company-games').value = (item.popularGames || []).join('\n');
            $('company-release').value = item.releaseInfo || ''; $('company-screenshots').value = (item.screenshots || []).join('\n');
            setTab('companies');
        }
        setStatus(`Editing ${kind.slice(0, -1)}: ${id}`);
    }

    function deleteItem(kind, id) {
        hubData[kind] = hubData[kind].filter(item => item.id !== id);
        saveData(`${kind === 'games' ? 'Game' : 'Company'} deleted.`);
    }

    function clearGameForm() { ['game-id','game-title','game-company','game-release','game-image','game-video','game-description','game-guide','game-story','game-mission','game-completion','game-tips','game-facts','game-screenshots','game-cheats'].forEach(id => { $(id).value = ''; }); }
    function clearCompanyForm() { ['company-id','company-name','company-logo','company-website','company-video','company-description','company-games','company-release','company-screenshots'].forEach(id => { $(id).value = ''; }); }

    function setTab(tab) {
        $$('.admin-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.adminTab === tab));
        $$('.admin-pane').forEach(pane => pane.classList.add('hidden'));
        $(`pane-${tab}`).classList.remove('hidden');
    }

    function login() {
        if ($('admin-pin').value === DEFAULT_PIN) {
            window.NoxSecurity.setAdminSession(true);
            showDashboard();
        } else {
            $('admin-pin').value = '';
            alert('Wrong PIN. Default local PIN is 1234.');
        }
    }

    function copyJson() {
        const payload = JSON.stringify(hubData, null, 2);
        navigator.clipboard?.writeText(payload).then(() => setStatus('JSON copied.'), () => setStatus(payload));
    }

    function downloadJson() {
        const blob = new Blob([JSON.stringify(hubData, null, 2)], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'nox-hub-data.json';
        link.click();
        URL.revokeObjectURL(link.href);
    }

    function importJson() {
        try {
            hubData = JSON.parse($('json-editor').value);
            saveData('JSON imported and saved.');
        } catch (e) {
            setStatus('Invalid JSON. Please fix and try again.');
        }
    }

    window.addEventListener('DOMContentLoaded', () => {
        $('login-btn').onclick = login;
        $('admin-pin').addEventListener('keydown', event => { if (event.key === 'Enter') login(); });
        $$('.admin-tab').forEach(btn => btn.onclick = () => setTab(btn.dataset.adminTab));
        $('save-game-btn').onclick = () => upsert('games', gameFromForm());
        $('clear-game-btn').onclick = clearGameForm;
        $('save-company-btn').onclick = () => upsert('companies', companyFromForm());
        $('clear-company-btn').onclick = clearCompanyForm;
        $('import-json-btn').onclick = importJson;
        $('copy-json-btn').onclick = copyJson;
        $('download-json-btn').onclick = downloadJson;
        $('reset-data-btn').onclick = () => { localStorage.removeItem(DATA_KEY); hubData = fallbackData; saveData('Local data reset.'); };
        $('logout-btn').onclick = () => { window.NoxSecurity.setAdminSession(false); window.location.reload(); };
        if (window.NoxSecurity.hasAdminSession()) showDashboard();
    });
}());
