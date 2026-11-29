/* Тема Cool Messenger: хранится в localStorage, ставится до отрисовки страницы */

const KEY = 'coolmessenger_theme';

export function getTheme() {
    const saved = localStorage.getItem(KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(KEY, theme);
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    return theme;
}

export function toggleTheme() {
    return setTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

export function isDark() {
    return getTheme() === 'dark';
}

// Применяем сразу при импорте, чтобы не мигало белым
document.documentElement.dataset.theme = getTheme();
