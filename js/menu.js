import { getThisUserData } from './api.js';
import { showProfilePage, displayUserProfile, hideProfilePage } from './ui.js';
import { isDark, setTheme, toggleTheme } from './theme.js';

const THEME_LABEL_DARK = '☀️ Светлая тема';
const THEME_LABEL_LIGHT = '🌙 Тёмная тема';

export function initMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const menuModal = document.getElementById('menuModal');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const menuTheme = document.getElementById('menuTheme');
    const themeToggle = document.getElementById('themeToggle');

    if (!menuBtn || !menuModal) return;

    // Синхронизируем подписи кнопок с текущей темой
    const syncThemeControls = (theme = isDark() ? 'dark' : 'light') => {
        if (menuTheme) {
            menuTheme.textContent = theme === 'dark' ? THEME_LABEL_DARK : THEME_LABEL_LIGHT;
        }
        if (themeToggle) {
            themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    };

    syncThemeControls();
    document.addEventListener('themechange', (e) => syncThemeControls(e.detail?.theme));

    const openMenu = () => {
        menuModal.classList.add('open');
    };

    const closeMenu = () => {
        menuModal.classList.remove('open');
    };

    menuBtn.addEventListener('click', openMenu);
    closeMenuBtn?.addEventListener('click', closeMenu);
    menuModal.addEventListener('click', (e) => {
        if (e.target === menuModal) closeMenu();
    });

    document.getElementById('menuProfile')?.addEventListener('click', async () => {
        try {
            const userData = await getThisUserData();
            if (userData.result === 'SUCCESS') {
                await displayUserProfile(userData);
                showProfilePage();
            } else {
                alert('❌ Не удалось загрузить профиль');
            }
        } catch (error) {
            console.error('Ошибка загрузки профиля:', error);
            alert('❌ Ошибка: ' + (error.message || 'Не удалось загрузить профиль'));
        }
        closeMenu();
    });
    menuTheme?.addEventListener('click', () => {
        setTheme(isDark() ? 'light' : 'dark');
        closeMenu();
    });
    themeToggle?.addEventListener('click', toggleTheme);
    document.getElementById('menuLogout')?.addEventListener('click', () => {
        if (confirm('Вы уверены, что хотите выйти?')) {
            window.logout?.();
            closeMenu();
        }
    });
}