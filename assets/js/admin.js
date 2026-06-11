(function () {
    'use strict';

    const DEFAULT_PIN = '1234';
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

    let games = [];
    let editIndex = -1;

    const $ = id => document.getElementById(id);

    function setStatus(message) {
        $('admin-status').textContent = message;
    }

    function loadGames() {
        try {
            const saved = localStorage.getItem('nox_admin_games');
            games = window.NoxSecurity.validateGames(saved ? JSON.parse(saved) : DEFAULT_GAMES, DEFAULT_GAMES);
        } catch (e) {
            games = DEFAULT_GAMES.slice();
        }
    }

    function saveGames(message = 'Saved. Open the app to see updated home cards.') {
        localStorage.setItem('nox_admin_games', JSON.stringify(games));
        setStatus(message);
        renderGames();
    }

    function renderGames() {
        const list = $('admin-game-list');
        list.innerHTML = '';
        games.forEach((game, index) => {
            const row = document.createElement('div');
            const thumb = document.createElement('div');
            const info = document.createElement('div');
            const actions = document.createElement('div');
            const editBtn = document.createElement('button');
            const deleteBtn = document.createElement('button');

            row.className = 'admin-game-row';
            thumb.className = 'admin-thumb';
            thumb.style.background = `#${window.NoxSecurity.safeHexColor(game.color)}`;
            thumb.textContent = game.text;
            info.innerHTML = `<div class="admin-row-title"></div><div class="admin-row-meta"></div>`;
            info.querySelector('.admin-row-title').textContent = game.title;
            info.querySelector('.admin-row-meta').textContent = `Color #${game.color} • Cover ${game.text}`;
            actions.className = 'admin-row-actions';
            editBtn.className = 'admin-mini-btn';
            editBtn.textContent = 'Edit';
            editBtn.onclick = () => editGame(index);
            deleteBtn.className = 'admin-mini-btn';
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = () => deleteGame(index);

            actions.append(editBtn, deleteBtn);
            row.append(thumb, info, actions);
            list.appendChild(row);
        });
    }

    function readFormGame() {
        const title = $('game-title').value.trim();
        const text = $('game-text').value.trim() || title.slice(0, 24);
        const color = window.NoxSecurity.safeHexColor($('game-color').value);
        if (!title) {
            setStatus('Game title is required.');
            return null;
        }
        return { title, text, color };
    }

    function clearForm() {
        $('game-title').value = '';
        $('game-text').value = '';
        $('game-color').value = '';
        editIndex = -1;
        $('add-game-btn').textContent = 'Add / Update Game';
    }

    function addOrUpdateGame() {
        const game = readFormGame();
        if (!game) return;
        if (editIndex >= 0) {
            games[editIndex] = game;
        } else {
            games.push(game);
        }
        games = window.NoxSecurity.validateGames(games, DEFAULT_GAMES);
        clearForm();
        saveGames('Game list saved successfully.');
    }

    function editGame(index) {
        const game = games[index];
        editIndex = index;
        $('game-title').value = game.title;
        $('game-text').value = game.text;
        $('game-color').value = game.color;
        $('add-game-btn').textContent = 'Save Game';
        setStatus(`Editing ${game.title}.`);
    }

    function deleteGame(index) {
        games.splice(index, 1);
        games = window.NoxSecurity.validateGames(games, DEFAULT_GAMES);
        saveGames('Game deleted.');
    }

    function exportJson() {
        const payload = JSON.stringify({ games }, null, 2);
        navigator.clipboard?.writeText(payload).then(
            () => setStatus('JSON copied to clipboard.'),
            () => setStatus(payload)
        );
    }

    function resetDefaults() {
        games = DEFAULT_GAMES.slice();
        clearForm();
        saveGames('Defaults restored.');
    }

    function showDashboard() {
        $('login-panel').classList.add('hidden');
        $('dashboard-panel').classList.remove('hidden');
        loadGames();
        renderGames();
    }

    function login() {
        if ($('admin-pin').value === DEFAULT_PIN) {
            window.NoxSecurity.setAdminSession(true);
            showDashboard();
            setStatus('Logged in.');
        } else {
            $('admin-pin').value = '';
            $('admin-pin').focus();
            alert('Wrong PIN. Default local PIN is 1234.');
        }
    }

    window.addEventListener('DOMContentLoaded', () => {
        $('login-btn').onclick = login;
        $('admin-pin').addEventListener('keydown', event => {
            if (event.key === 'Enter') login();
        });
        $('add-game-btn').onclick = addOrUpdateGame;
        $('export-btn').onclick = exportJson;
        $('reset-btn').onclick = resetDefaults;
        $('logout-btn').onclick = () => {
            window.NoxSecurity.setAdminSession(false);
            window.location.reload();
        };

        if (window.NoxSecurity.hasAdminSession()) showDashboard();
    });
}());
