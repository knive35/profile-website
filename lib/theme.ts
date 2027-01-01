export const THEME_KEY = "night-mode";

/** Runs before the page paints, so a saved night mode never flashes the day colours first. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="1")document.documentElement.classList.add("night")}catch(e){}`;
