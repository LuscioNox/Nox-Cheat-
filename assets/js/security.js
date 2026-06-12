(function () {
    'use strict';

    const HEX_COLOR = /^[0-9a-fA-F]{6}$/;
    const HTTP_URL = /^https?:\/\//i;

    function escapeText(value) {
        return String(value ?? '').replace(/[&<>'"]/g, ch => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[ch]));
    }

    function safeHexColor(value) {
        const clean = String(value ?? '').replace('#', '').trim();
        return HEX_COLOR.test(clean) ? clean : '007aff';
    }

    function safeUrl(value, fallback = '') {
        const clean = String(value ?? '').trim();
        return HTTP_URL.test(clean) ? clean : fallback;
    }

    function normalizeText(value, fallback = '', max = 600) {
        const clean = String(value ?? fallback).trim();
        return clean.slice(0, max) || fallback;
    }

    function normalizeArray(value, fallback = [], max = 20) {
        const source = Array.isArray(value) ? value : fallback;
        return source.map(item => normalizeText(item, '', 500)).filter(Boolean).slice(0, max);
    }

    function normalizeGame(game, fallback = {}) {
        if (!game || typeof game !== 'object') return null;
        const title = normalizeText(game.title, fallback.title || 'Untitled Game', 80);
        const id = normalizeText(game.id, title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), 80);
        const image = safeUrl(game.image, fallback.image || 'https://placehold.co/900x520/111827/ffffff?text=Game');
        return {
            id,
            title,
            company: normalizeText(game.company, fallback.company || 'Unknown Company', 80),
            releaseDate: normalizeText(game.releaseDate, fallback.releaseDate || 'Unknown', 40),
            description: normalizeText(game.description, fallback.description || '', 800),
            image,
            trending: Boolean(game.trending),
            featured: Boolean(game.featured),
            trailerUrl: safeUrl(game.trailerUrl, ''),
            guide: normalizeText(game.guide, fallback.guide || '', 1200),
            storyGuide: normalizeText(game.storyGuide, fallback.storyGuide || '', 1200),
            missionGuide: normalizeText(game.missionGuide, fallback.missionGuide || '', 1200),
            completionGuide: normalizeText(game.completionGuide, fallback.completionGuide || '', 1200),
            tips: normalizeArray(game.tips, fallback.tips || [], 30),
            facts: normalizeArray(game.facts, fallback.facts || [], 30),
            screenshots: normalizeArray(game.screenshots, fallback.screenshots || [image], 20).map(src => safeUrl(src, image)),
            cheats: Array.isArray(game.cheats) ? game.cheats.slice(0, 80).map((cheat, index) => ({
                title: normalizeText(cheat.title, `Cheat ${index + 1}`, 80),
                speech: normalizeText(cheat.speech, cheat.title || `Cheat ${index + 1}`, 100),
                legacyKey: normalizeText(cheat.legacyKey, '', 20),
                codes: cheat.codes && typeof cheat.codes === 'object' ? cheat.codes : undefined
            })) : (fallback.cheats || [])
        };
    }

    function normalizeCompany(company, fallback = {}) {
        if (!company || typeof company !== 'object') return null;
        const name = normalizeText(company.name, fallback.name || 'Unknown Company', 100);
        const id = normalizeText(company.id, name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), 80);
        const logo = safeUrl(company.logo, fallback.logo || 'https://placehold.co/420x220/111827/ffffff?text=Company');
        return {
            id,
            name,
            logo,
            description: normalizeText(company.description, fallback.description || '', 1000),
            website: safeUrl(company.website, fallback.website || '#'),
            popularGames: normalizeArray(company.popularGames, fallback.popularGames || [], 40),
            releaseInfo: normalizeText(company.releaseInfo, fallback.releaseInfo || '', 1000),
            screenshots: normalizeArray(company.screenshots, fallback.screenshots || [logo], 20).map(src => safeUrl(src, logo)),
            trailerUrl: safeUrl(company.trailerUrl, '')
        };
    }

    function validateHubData(data, fallback) {
        const source = data && typeof data === 'object' ? data : fallback;
        const fallbackGames = Array.isArray(fallback.games) ? fallback.games : [];
        const fallbackCompanies = Array.isArray(fallback.companies) ? fallback.companies : [];
        const games = (Array.isArray(source.games) ? source.games : fallbackGames).map((item, index) => normalizeGame(item, fallbackGames[index] || {})).filter(Boolean);
        const companies = (Array.isArray(source.companies) ? source.companies : fallbackCompanies).map((item, index) => normalizeCompany(item, fallbackCompanies[index] || {})).filter(Boolean);
        const updates = (Array.isArray(source.updates) ? source.updates : fallback.updates || []).map((update, index) => ({
            title: normalizeText(update.title, `Update ${index + 1}`, 120),
            text: normalizeText(update.text, '', 500)
        })).filter(item => item.title);
        return {
            games: games.length ? games : fallbackGames,
            companies: companies.length ? companies : fallbackCompanies,
            updates: updates.length ? updates : (fallback.updates || [])
        };
    }

    function hasAdminSession() {
        try { return sessionStorage.getItem('nox_admin_session') === 'active'; } catch (e) { return false; }
    }

    function setAdminSession(active) {
        try {
            if (active) sessionStorage.setItem('nox_admin_session', 'active');
            else sessionStorage.removeItem('nox_admin_session');
        } catch (e) {}
    }

    window.NoxSecurity = { escapeText, safeHexColor, safeUrl, validateHubData, hasAdminSession, setAdminSession };
}());
