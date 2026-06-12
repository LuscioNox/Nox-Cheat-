(function () {
    'use strict';

    const APP_VERSION = '3.0.0 Gaming Hub';
    const DATA_KEY = 'nox_hub_data';
    const LIBRARY_KEY = 'nox_library';
    const SETTINGS_KEY = 'nox_s';
    const PROFILE_KEY = 'nox_profile';

    const LEGACY_CHEATS = {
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

    const DEFAULT_DATA = {
        games: [
            game('gta-5', 'GTA 5', 'Rockstar Games', '2013-09-17', 'Open-world crime epic with online multiplayer, heists, vehicles, cheats, and a huge Los Santos sandbox.', 'https://placehold.co/900x520/111827/ffffff?text=GTA+V', true, true, 'Grand Theft Auto V remains one of the most played open-world games.', 'https://res.cloudinary.com/demo/video/upload/dog.mp4'),
            game('gta-4', 'GTA 4', 'Rockstar Games', '2008-04-29', 'A dark Liberty City story focused on Niko Bellic, choices, friendship, and realistic city physics.', 'https://placehold.co/900x520/334155/ffffff?text=GTA+IV', true, true, 'GTA IV is known for its Euphoria physics and grounded story.', 'https://res.cloudinary.com/demo/video/upload/dog.mp4'),
            game('gta-san-andreas', 'GTA San Andreas', 'Rockstar Games', '2004-10-26', 'CJ returns to Grove Street in a huge state featuring Los Santos, San Fierro, Las Venturas, RPG stats, and gangs.', 'https://placehold.co/900x520/e64a19/ffffff?text=GTA+San+Andreas', true, true, 'The jetpack remains one of the most famous GTA cheat rewards.', 'https://res.cloudinary.com/demo/video/upload/dog.mp4'),
            game('gta-vice-city', 'GTA Vice City', 'Rockstar Games', '2002-10-29', 'A neon 1980s crime story with Tommy Vercetti, iconic radio stations, businesses, and classic cheats.', 'https://placehold.co/900x520/c2185b/ffffff?text=GTA+Vice+City', false, true, 'Vice City was heavily inspired by 1980s Miami style and culture.', 'https://res.cloudinary.com/demo/video/upload/dog.mp4'),
            game('gta-liberty-city-stories', 'GTA Liberty City Stories', 'Rockstar Games', '2005-10-24', 'A portable Liberty City prequel with Toni Cipriani and classic GTA mission structure.', 'https://placehold.co/900x520/303f9f/ffffff?text=GTA+LCS', false, false, 'Originally built for PSP before console ports.', ''),
            game('gta-chinatown-wars', 'GTA Chinatown Wars', 'Rockstar Games', '2009-03-17', 'A top-down handheld GTA with comic-book style presentation and fast mission design.', 'https://placehold.co/900x520/00796b/ffffff?text=GTA+Chinatown+Wars', false, false, 'The game uses a unique cel-shaded comic style.', ''),
            game('gta-2', 'GTA 2', 'Rockstar Games', '1999-10-22', 'Classic top-down GTA gameplay with gangs, respect meters, and chaotic city action.', 'https://placehold.co/900x520/616161/ffffff?text=GTA+2', false, false, 'GTA 2 introduced faction respect mechanics.', ''),
            game('gta-london-1969', 'GTA London 1969', 'Rockstar Games', '1999-04-30', 'A London expansion with British vehicles, slang, and classic top-down missions.', 'https://placehold.co/900x520/8d6e63/ffffff?text=GTA+London', false, false, 'It is one of the earliest GTA expansion packs.', ''),
            game('gta-advance', 'GTA Advance', 'Rockstar Games', '2004-10-25', 'A portable top-down GTA adventure released for Game Boy Advance.', 'https://placehold.co/900x520/546e7a/ffffff?text=GTA+Advance', false, false, 'It brought Liberty City gameplay to Game Boy Advance.', '')
        ],
        companies: [
            company('rockstar', 'Rockstar Games', 'https://placehold.co/420x220/111827/ffffff?text=Rockstar', 'Creators of Grand Theft Auto, Red Dead Redemption, Max Payne, and other cinematic open-world games.', 'https://www.rockstargames.com/', ['GTA 5', 'GTA San Andreas', 'Red Dead Redemption 2']),
            company('ubisoft', 'Ubisoft', 'https://placehold.co/420x220/2563eb/ffffff?text=Ubisoft', 'Global publisher known for Assassin’s Creed, Far Cry, Watch Dogs, and Rainbow Six.', 'https://www.ubisoft.com/', ['Assassin’s Creed', 'Far Cry', 'Watch Dogs']),
            company('ea', 'Electronic Arts (EA)', 'https://placehold.co/420x220/0f172a/ffffff?text=EA', 'Publisher behind EA Sports FC, Battlefield, The Sims, Need for Speed, and Apex Legends.', 'https://www.ea.com/', ['Battlefield', 'The Sims', 'Need for Speed']),
            company('valve', 'Valve', 'https://placehold.co/420x220/f97316/ffffff?text=Valve', 'Developer and platform company behind Steam, Half-Life, Counter-Strike, Dota, and Portal.', 'https://www.valvesoftware.com/', ['Half-Life', 'Counter-Strike', 'Dota 2']),
            company('epic', 'Epic Games', 'https://placehold.co/420x220/111827/ffffff?text=Epic+Games', 'Creator of Fortnite, Unreal Engine, and the Epic Games Store.', 'https://www.epicgames.com/', ['Fortnite', 'Unreal Tournament', 'Rocket League']),
            company('cdpr', 'CD Projekt Red', 'https://placehold.co/420x220/b91c1c/ffffff?text=CDPR', 'Studio famous for The Witcher series and Cyberpunk 2077.', 'https://www.cdprojektred.com/', ['The Witcher 3', 'Cyberpunk 2077'])
        ],
        updates: [
            { title: 'Gaming Hub launched', text: 'Home, Search, Library, Profile, guides, companies, trailers, and facts added.' },
            { title: 'Existing GTA cheats preserved', text: 'PlayStation, Xbox, and PC cheat views are still available inside every game detail.' },
            { title: 'Admin data manager upgraded', text: 'Add games, guides, facts, cheat notes, screenshots, videos, and companies from the admin panel.' }
        ]
    };

    function game(id, title, company, releaseDate, description, image, trending, featured, fact, trailerUrl) {
        return {
            id, title, company, releaseDate, description, image, trending, featured, trailerUrl,
            guide: `Complete guide for ${title}: explore the map, complete story missions, save often, collect weapons, and use safe houses before difficult missions.`,
            storyGuide: `${title} story guide: focus on main characters, unlock districts, and complete key missions before side content.`,
            missionGuide: `Mission guide: prepare armor, learn escape routes, upgrade vehicles, and retry checkpoints calmly.`,
            completionGuide: `Completion guide: finish story missions, collectibles, side activities, stunt jumps, races, and hidden objectives.`,
            tips: ['Save before using risky cheats.', 'Use armor and health cheats only when needed.', 'Explore side missions for rewards.', 'Keep fast vehicles nearby.'],
            facts: [fact, `${title} has hidden details, easter eggs, and fan-favorite radio or ambient moments.`],
            screenshots: [image, image.replace('900x520', '900x521'), image.replace('900x520', '900x522')],
            cheats: [
                { title: 'All Weapons', speech: 'All Weapons cheat', legacyKey: 'c1' },
                { title: 'Max Health + Armor', speech: 'Max Health and Armor cheat', legacyKey: 'c2' },
                { title: 'Wanted Level Down', speech: 'Wanted Level Down cheat', legacyKey: 'c3' },
                { title: 'Spawn Sports Car', speech: 'Spawn Sports Car cheat', legacyKey: 'c4' },
                { title: 'Lower Wanted Level', speech: 'Lower Wanted Level cheat', legacyKey: 'c5' }
            ]
        };
    }

    function company(id, name, logo, description, website, popularGames) {
        return {
            id, name, logo, description, website, popularGames,
            releaseInfo: `${name} has released and published multiple popular games across console, PC, and mobile platforms.`,
            screenshots: [logo, logo.replace('420x220', '900x500')],
            trailerUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4'
        };
    }

    let state = {
        page: 'home',
        data: loadHubData(),
        library: loadJson(LIBRARY_KEY, { saved: [], favorites: [], recent: [] }),
        settings: loadJson(SETTINGS_KEY, { dark: false, voice: true }),
        profile: loadJson(PROFILE_KEY, { username: 'NOX Player', avatar: 'https://placehold.co/180x180/7c3aed/ffffff?text=NOX' })
    };

    const $ = selector => document.querySelector(selector);
    const $$ = selector => Array.from(document.querySelectorAll(selector));

    function loadJson(key, fallback) {
        try {
            const value = localStorage.getItem(key);
            return value ? { ...fallback, ...JSON.parse(value) } : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function saveJson(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function loadHubData() {
        try {
            const stored = localStorage.getItem(DATA_KEY);
            const parsed = stored ? JSON.parse(stored) : DEFAULT_DATA;
            return window.NoxSecurity?.validateHubData(parsed, DEFAULT_DATA) || parsed;
        } catch (e) {
            return DEFAULT_DATA;
        }
    }

    function saveLibrary() { saveJson(LIBRARY_KEY, state.library); }
    function saveSettings() { saveJson(SETTINGS_KEY, state.settings); }
    function saveProfile() { saveJson(PROFILE_KEY, state.profile); }

    function text(value) { return window.NoxSecurity?.escapeText(value) || String(value ?? ''); }
    function getGame(id) { return state.data.games.find(item => item.id === id); }
    function getCompany(id) { return state.data.companies.find(item => item.id === id); }

    function setTitle(title) { $('#page-title').textContent = title; }

    function navigate(page, payload) {
        state.page = page;
        $$('.bottom-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.tab === page));
        closeDrawer();
        const routes = { home: renderHome, search: renderSearch, library: renderLibrary, profile: renderProfile, games: renderGames, companies: renderCompanies, settings: renderSettings, about: renderAbout, contact: renderContact, gameDetail: renderGameDetail, companyDetail: renderCompanyDetail };
        (routes[page] || renderHome)(payload);
        $('#app-content').focus({ preventScroll: true });
    }

    function openDrawer() { $('#drawer').classList.add('open'); $('#scrim').classList.add('show'); }
    function closeDrawer() { $('#drawer').classList.remove('open'); $('#scrim').classList.remove('show'); }

    function section(title, subtitle, body) {
        return `<section class="section"><div class="section-head"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div></div>${body}</section>`;
    }

    function gameCard(gameItem, mode = 'compact') {
        const saved = state.library.saved.includes(gameItem.id);
        const fav = state.library.favorites.includes(gameItem.id);
        return `<article class="card game-card">
            <img class="game-image" src="${text(gameItem.image)}" alt="${text(gameItem.title)}" loading="lazy">
            <div class="chip-row"><span class="chip">${text(gameItem.company)}</span><span class="chip">${text(gameItem.releaseDate)}</span></div>
            <h3>${text(gameItem.title)}</h3>
            <p>${text(mode === 'trending' ? gameItem.description : gameItem.guide).slice(0, 160)}${mode === 'compact' ? '...' : ''}</p>
            <div class="action-row">
                <button class="btn primary" data-open-game="${gameItem.id}">Quick Access</button>
                <button class="btn" data-save-game="${gameItem.id}">${saved ? 'Saved' : 'Save'}</button>
                <button class="btn" data-fav-game="${gameItem.id}">${fav ? '★ Favorite' : '☆ Favorite'}</button>
            </div>
        </article>`;
    }

    function companyCard(companyItem) {
        return `<article class="card company-card">
            <img class="company-logo" src="${text(companyItem.logo)}" alt="${text(companyItem.name)} logo" loading="lazy">
            <h3>${text(companyItem.name)}</h3>
            <p>${text(companyItem.description)}</p>
            <div class="chip-row">${companyItem.popularGames.map(item => `<span class="chip">${text(item)}</span>`).join('')}</div>
            <div class="action-row"><button class="btn primary" data-open-company="${companyItem.id}">Company Info</button><a class="btn" href="${text(companyItem.website)}" target="_blank" rel="noopener">Website</a></div>
        </article>`;
    }

    function renderHome() {
        setTitle('Gaming Hub');
        const featured = state.data.games.filter(item => item.featured);
        const trending = state.data.games.filter(item => item.trending);
        const guideCards = state.data.games.slice(0, 4).map(item => `<article class="card"><h3>${text(item.title)} Guide</h3><p>${text(item.guide)}</p><button class="btn primary" data-open-game="${item.id}">Read Guide</button></article>`).join('');
        const facts = state.data.games.flatMap(item => item.facts.map(fact => ({ game: item, fact }))).slice(0, 6).map(item => `<article class="card"><span class="chip">${text(item.game.title)}</span><h3>Hidden Fact</h3><p>${text(item.fact)}</p></article>`).join('');
        const updates = state.data.updates.map(update => `<article class="card"><h3>${text(update.title)}</h3><p>${text(update.text)}</p></article>`).join('');
        $('#app-content').innerHTML = `
            <section class="hero" style="--hero-image:url('${text(featured[0]?.image || state.data.games[0].image)}')">
                <div><span class="chip">Gaming Hub v${APP_VERSION}</span><h2>Cheats, Guides, Facts & Trailers</h2><p>Explore GTA cheat codes, walkthroughs, companies, trending games, screenshots, Cloudinary trailers, and your saved library.</p><button class="btn primary" data-open-game="${state.data.games[0].id}">Start Exploring</button></div>
            </section>
            ${section('Trending Games', 'Popular games near the top with quick access buttons.', `<div class="h-scroll">${trending.map(item => gameCard(item, 'trending')).join('')}</div>`)}
            ${section('Featured Games', 'Highlighted banners and fan-favorite games.', `<div class="grid">${featured.map(item => gameCard(item, 'featured')).join('')}</div>`)}
            ${section('Latest Updates', 'Recently added content.', `<div class="grid">${updates}</div>`)}
            ${section('Game Guides', 'Complete game guides and walkthroughs.', `<div class="grid">${guideCards}</div>`)}
            ${section('Game Facts', 'Interesting facts and hidden secrets.', `<div class="grid">${facts}</div>`)}
            ${section('Game Companies Preview', 'Featured gaming companies.', `<div class="h-scroll">${state.data.companies.slice(0, 6).map(companyCard).join('')}</div>`)}
        `;
        bindDynamicActions();
    }

    function renderSearch() {
        setTitle('Search');
        $('#app-content').innerHTML = `<div class="search-box"><input class="input" id="search-input" placeholder="Search games, companies, guides, cheat codes..." autocomplete="off"></div><div id="search-results" class="grid"></div>`;
        const input = $('#search-input');
        const run = () => updateSearch(input.value);
        input.addEventListener('input', run);
        input.focus();
        updateSearch('');
    }

    function updateSearch(query) {
        const q = query.trim().toLowerCase();
        const gameResults = state.data.games.filter(item => !q || [item.title, item.company, item.description, item.guide, item.storyGuide, item.missionGuide, item.completionGuide, ...item.tips, ...item.facts, ...item.cheats.map(c => c.title)].join(' ').toLowerCase().includes(q));
        const companyResults = state.data.companies.filter(item => !q || [item.name, item.description, item.website, ...item.popularGames].join(' ').toLowerCase().includes(q));
        $('#search-results').innerHTML = [
            ...gameResults.map(item => gameCard(item, 'compact')),
            ...companyResults.map(companyCard)
        ].join('') || `<div class="empty">No results found.</div>`;
        bindDynamicActions();
    }

    function renderLibrary() {
        setTitle('Library');
        const saved = state.library.saved.map(getGame).filter(Boolean);
        const favorites = state.library.favorites.map(getGame).filter(Boolean);
        const recent = state.library.recent.map(getGame).filter(Boolean);
        $('#app-content').innerHTML = `
            ${section('Saved Games', 'Saved locally and kept after refresh.', saved.length ? `<div class="grid">${saved.map(gameCard).join('')}</div>` : '<div class="empty">No saved games yet. Tap Save on any game.</div>')}
            ${section('Favorite Games', 'Your favorite games.', favorites.length ? `<div class="grid">${favorites.map(gameCard).join('')}</div>` : '<div class="empty">No favorites yet.</div>')}
            ${section('Recently Viewed', 'Games you opened recently.', recent.length ? `<div class="grid">${recent.map(gameCard).join('')}</div>` : '<div class="empty">No recent games yet.</div>')}
        `;
        bindDynamicActions();
    }

    function renderProfile() {
        setTitle('Profile');
        $('#app-content').innerHTML = `
            <section class="section"><div class="card profile-card"><img class="avatar" src="${text(state.profile.avatar)}" alt="Avatar"><div><h2>${text(state.profile.username)}</h2><p>Gaming Hub player profile</p><span class="chip">Version ${APP_VERSION}</span></div></div></section>
            ${section('Profile Settings', '', `<div class="grid"><div class="card"><label>Username</label><input class="input" id="profile-name" value="${text(state.profile.username)}"><label style="display:block;margin-top:12px">Avatar URL</label><input class="input" id="profile-avatar" value="${text(state.profile.avatar)}"><button class="btn primary" id="save-profile" style="margin-top:12px">Save Profile</button></div><div class="card"><h3>About App</h3><p>NOX Cheats is now a complete gaming hub with cheats, guides, companies, facts, library, search, trailers, screenshots, and dark theme support.</p><div class="settings-row"><span>Dark mode</span>${toggleHtml('profile-dark', state.settings.dark)}</div></div></div>`)}
        `;
        $('#save-profile').onclick = () => {
            state.profile.username = $('#profile-name').value.trim() || 'NOX Player';
            state.profile.avatar = $('#profile-avatar').value.trim() || state.profile.avatar;
            saveProfile();
            renderProfile();
        };
        $('#profile-dark').onchange = event => setDark(event.target.checked);
    }

    function renderGames() {
        setTitle('Games');
        $('#app-content').innerHTML = section('All Games', 'Accessible from hamburger menu only.', `<div class="grid">${state.data.games.map(item => gameCard(item, 'featured')).join('')}</div>`);
        bindDynamicActions();
    }

    function renderCompanies() {
        setTitle('Game Companies');
        $('#app-content').innerHTML = section('Game Companies', 'Major companies with logos, websites, games, screenshots, and trailers.', `<div class="grid">${state.data.companies.map(companyCard).join('')}</div>`);
        bindDynamicActions();
    }

    function renderSettings() {
        setTitle('Settings');
        $('#app-content').innerHTML = section('Settings', 'App preferences.', `<div class="card"><div class="settings-row"><span>Dark theme</span>${toggleHtml('dark-setting', state.settings.dark)}</div><div class="settings-row"><span>Voice buttons</span>${toggleHtml('voice-setting', state.settings.voice)}</div><div class="settings-row"><span>Clear saved library</span><button class="btn danger" id="clear-library">Clear</button></div></div>`);
        $('#dark-setting').onchange = event => setDark(event.target.checked);
        $('#voice-setting').onchange = event => { state.settings.voice = event.target.checked; saveSettings(); };
        $('#clear-library').onclick = () => { state.library = { saved: [], favorites: [], recent: [] }; saveLibrary(); renderSettings(); };
    }

    function renderAbout() {
        setTitle('About');
        $('#app-content').innerHTML = section('About NOX Cheats', '', `<div class="card"><h3>Complete Gaming Hub</h3><p>NOX Cheats combines cheat codes, game guides, story walkthroughs, mission help, completion tips, facts, company information, screenshots, trailers, search, profile, and local library tools.</p><div class="kv"><strong>Version</strong><span>${APP_VERSION}</span><strong>Storage</strong><span>Local Storage</span><strong>Video</strong><span>Cloudinary/direct MP4 URLs supported</span></div></div>`);
    }

    function renderContact() {
        setTitle('Contact');
        $('#app-content').innerHTML = section('Contact', '', `<div class="card"><h3>Need help?</h3><p>Report errors, missing cheats, missing guides, translations, or game requests.</p><a class="btn primary" href="mailto:contact@apknox.online?subject=NOX Cheats Gaming Hub Feedback">Send Email</a></div>`);
    }

    function renderGameDetail(gameId) {
        const item = getGame(gameId) || state.data.games[0];
        addRecent(item.id);
        setTitle(item.title);
        $('#app-content').innerHTML = `
            <section class="detail-cover" style="background-image:url('${text(item.image)}')"><div><span class="chip">${text(item.company)}</span><h2>${text(item.title)}</h2><p>${text(item.description)}</p><div class="action-row"><button class="btn primary" data-save-game="${item.id}">Save Game</button><button class="btn" data-fav-game="${item.id}">Favorite</button>${item.trailerUrl ? `<button class="btn success" data-video="${text(item.trailerUrl)}">Watch Trailer</button>` : ''}</div></div></section>
            ${section('Game Information', '', `<div class="card"><div class="kv"><strong>Release date</strong><span>${text(item.releaseDate)}</span><strong>Company</strong><span>${text(item.company)}</span><strong>Trailer URL</strong><span>${text(item.trailerUrl || 'Not added')}</span></div></div>`)}
            ${section('Cheat Codes', 'Existing cheat functionality preserved.', renderCheatSection(item))}
            ${section('Complete Guide', '', `<div class="card"><p>${text(item.guide)}</p></div>`)}
            ${section('Story Guide', '', `<div class="card"><p>${text(item.storyGuide)}</p></div>`)}
            ${section('Mission Guide', '', `<div class="card"><p>${text(item.missionGuide)}</p></div>`)}
            ${section('Completion Guide', '', `<div class="card"><p>${text(item.completionGuide)}</p></div>`)}
            ${section('Tips and Tricks', '', `<div class="grid">${item.tips.map(tip => `<div class="card"><p>${text(tip)}</p></div>`).join('')}</div>`)}
            ${section('Game Facts', '', `<div class="grid">${item.facts.map(fact => `<div class="card"><p>${text(fact)}</p></div>`).join('')}</div>`)}
            ${section('Screenshots Gallery', '', `<div class="gallery">${item.screenshots.map(src => `<img src="${text(src)}" alt="${text(item.title)} screenshot" loading="lazy">`).join('')}</div>`)}
        `;
        bindDynamicActions();
        const platform = $('#platform-select');
        if (platform) platform.onchange = () => updateCheatButtons(item, platform.value);
        updateCheatButtons(item, 'ps');
    }

    function renderCheatSection(item) {
        return `<div class="card"><select class="select" id="platform-select"><option value="ps">PLAYSTATION</option><option value="xbox">XBOX</option><option value="pc">COMPUTER</option></select><div id="cheat-list"></div></div>`;
    }

    function updateCheatButtons(item, platform) {
        $('#cheat-list').innerHTML = item.cheats.map(cheat => `<div class="cheat-card"><div class="cheat-title"><span>${text(cheat.title)}</span><button class="btn" data-speak="${text(cheat.speech || cheat.title)}">🔊</button></div><div class="btn-box">${cheat.codes?.[platform] || LEGACY_CHEATS[platform]?.[cheat.legacyKey] || '<span class="chip">Code coming soon</span>'}</div></div>`).join('');
        $$('[data-speak]').forEach(btn => btn.onclick = () => speak(btn.dataset.speak));
    }

    function renderCompanyDetail(companyId) {
        const item = getCompany(companyId) || state.data.companies[0];
        setTitle(item.name);
        $('#app-content').innerHTML = `
            <section class="section"><article class="card company-card"><img class="company-logo" src="${text(item.logo)}" alt="${text(item.name)}"><h2>${text(item.name)}</h2><p>${text(item.description)}</p><div class="action-row"><a class="btn primary" href="${text(item.website)}" target="_blank" rel="noopener">Official Website</a>${item.trailerUrl ? `<button class="btn success" data-video="${text(item.trailerUrl)}">Watch Trailer</button>` : ''}</div></article></section>
            ${section('Popular Games', '', `<div class="chip-row">${item.popularGames.map(gameName => `<span class="chip">${text(gameName)}</span>`).join('')}</div>`)}
            ${section('Release Information', '', `<div class="card"><p>${text(item.releaseInfo)}</p></div>`)}
            ${section('Screenshots', '', `<div class="gallery">${item.screenshots.map(src => `<img src="${text(src)}" alt="${text(item.name)} screenshot" loading="lazy">`).join('')}</div>`)}
        `;
        bindDynamicActions();
    }

    function toggleHtml(id, checked) {
        return `<label class="toggle-sw"><input id="${id}" type="checkbox" ${checked ? 'checked' : ''}><span class="toggle-track"></span></label>`;
    }

    function setDark(enabled) {
        state.settings.dark = enabled;
        document.body.classList.toggle('dark', enabled);
        saveSettings();
        const icon = $('#theme-btn i');
        if (icon) icon.textContent = enabled ? 'light_mode' : 'dark_mode';
    }

    function toggleSaved(id) {
        const list = state.library.saved;
        if (list.includes(id)) state.library.saved = list.filter(item => item !== id);
        else state.library.saved.unshift(id);
        saveLibrary();
        navigate(state.page === 'library' ? 'library' : state.page, id);
    }

    function toggleFavorite(id) {
        const list = state.library.favorites;
        if (list.includes(id)) state.library.favorites = list.filter(item => item !== id);
        else state.library.favorites.unshift(id);
        saveLibrary();
        navigate(state.page === 'library' ? 'library' : state.page, id);
    }

    function addRecent(id) {
        state.library.recent = [id, ...state.library.recent.filter(item => item !== id)].slice(0, 12);
        saveLibrary();
    }

    function bindDynamicActions() {
        $$('[data-open-game]').forEach(btn => btn.onclick = () => navigate('gameDetail', btn.dataset.openGame));
        $$('[data-open-company]').forEach(btn => btn.onclick = () => navigate('companyDetail', btn.dataset.openCompany));
        $$('[data-save-game]').forEach(btn => btn.onclick = () => toggleSaved(btn.dataset.saveGame));
        $$('[data-fav-game]').forEach(btn => btn.onclick = () => toggleFavorite(btn.dataset.favGame));
        $$('[data-video]').forEach(btn => btn.onclick = () => openVideo(btn.dataset.video));
    }

    function openVideo(url) {
        const modal = $('#video-modal');
        const video = $('#trailer-video');
        video.src = url;
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        video.play().catch(() => {});
    }

    function closeVideo() {
        const modal = $('#video-modal');
        const video = $('#trailer-video');
        video.pause();
        video.removeAttribute('src');
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
    }

    function speak(message) {
        if (!state.settings.voice || !('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(message));
    }

    function init() {
        setDark(Boolean(state.settings.dark));
        $('#menu-btn').onclick = openDrawer;
        $('#scrim').onclick = closeDrawer;
        $('#theme-btn').onclick = () => setDark(!state.settings.dark);
        $('#video-close').onclick = closeVideo;
        $('#video-modal').onclick = event => { if (event.target.id === 'video-modal') closeVideo(); };
        $$('.bottom-tab').forEach(tab => tab.onclick = () => navigate(tab.dataset.tab));
        $$('[data-menu]').forEach(item => item.onclick = () => navigate(item.dataset.menu));
        navigate('home');
    }

    window.NoxHub = { navigate, get data() { return state.data; }, version: APP_VERSION };
    window.addEventListener('DOMContentLoaded', init);
}());
