// The visitor's theme choice is stored under this key. With no stored choice, the site follows the system setting.
export const THEME_STORAGE_KEY = "theme";
export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

// Runs before the page paints, so a stored theme applies without a flash of the other theme
export const themeInitScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
