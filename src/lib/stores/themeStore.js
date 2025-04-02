import { writable } from 'svelte/store';

// Check localStorage for theme preference or use system preference
const getInitialTheme = () => {
    if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
        return localStorage.getItem('theme');
    }
    return 'dark'; // Default to dark mode if no preference is found
};

export const theme = writable(getInitialTheme());

// Subscribe to changes and store in localStorage
theme.subscribe((value) => {
    if (typeof localStorage !== 'undefined') {
        localStorage.setItem('theme', value);
    }
});

export function toggleTheme() {
    theme.update((current) => (current === 'light' ? 'dark' : 'light'));
}
