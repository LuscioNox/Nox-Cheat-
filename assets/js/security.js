(function () {
    'use strict';

    const HEX_COLOR = /^[0-9a-fA-F]{6}$/;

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

    function normalizeGame(game) {
        if (!game || typeof game !== 'object') return null;
        const title = String(game.title ?? '').trim().slice(0, 60);
        const text = String(game.text ?? title).trim().slice(0, 24);
        if (!title) return null;
        return {
            title,
            color: safeHexColor(game.color),
            text: text || title.slice(0, 24)
        };
    }

    function validateGames(games, fallback) {
        const source = Array.isArray(games) ? games : fallback;
        const normalized = source.map(normalizeGame).filter(Boolean).slice(0, 60);
        return normalized.length ? normalized : fallback;
    }

    function hasAdminSession() {
        try {
            return sessionStorage.getItem('nox_admin_session') === 'active';
        } catch (e) {
            return false;
        }
    }

    function setAdminSession(active) {
        try {
            if (active) sessionStorage.setItem('nox_admin_session', 'active');
            else sessionStorage.removeItem('nox_admin_session');
        } catch (e) {}
    }

    window.NoxSecurity = {
        escapeText,
        safeHexColor,
        validateGames,
        hasAdminSession,
        setAdminSession
    };
}());
