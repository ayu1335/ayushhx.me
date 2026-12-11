const themeKey = "ayushhx-theme";

export const themeScript = `(() => {
  let preference;
  try { preference = localStorage.getItem("${themeKey}"); } catch {}
  const dark = preference === "dark" ||
    (preference !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
})();`;

export function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem(themeKey, dark ? "dark" : "light");
  } catch {
    // The toggle still works when storage is unavailable.
  }
}
