const screen = document.getElementById('answer');
const buttons = document.querySelectorAll('.calc-btn');
const historyBtn = document.getElementById('history-btn');
const historyPanel = document.getElementById('history-panel');
const historyList = document.getElementById('history-list');
const closeHistory = document.getElementById('close-history');
const clearHistory = document.getElementById('clear-history');
const themeToggle = document.getElementById('theme-toggle');

// ---- Tema claro/escuro ----
function setTheme(mode) {
    document.documentElement.classList.toggle('dark', mode === 'dark');
    themeToggle.setAttribute('aria-pressed', mode === 'dark');
    localStorage.setItem('theme', mode);
}

setTheme(localStorage.getItem('theme') || 'light');

themeToggle.onclick = () => {
    const newMode = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    setTheme(newMode);
};

// ---- Histórico ----
function getHistory() {
    return JSON.parse(localStorage.getItem('calchistory') || '[]');
}

function saveHistory(expr, res) {
    let hist = getHistory();
    hist.push({ expr, res });

    // Mantém apenas os últimos 50
    if (hist.length > 50) {
        hist = hist.slice(hist.length - 50);
    }

    localStorage.setItem('calchistory', JSON.stringify(hist));
}
function renderHistory(){
    const hist = getHistory().slice().reverse();
    historylins.innerHTML=hist.length
}