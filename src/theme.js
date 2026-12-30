export const themeStorageKey = "portfolio-theme"

// This function also runs inline in the document head before React loads.
export function initializeTheme(storageKey) {
  let savedTheme
  try {
    savedTheme = window.localStorage.getItem(storageKey)
  } catch {
    // Keep the default when storage is unavailable.
  }

  document.documentElement.dataset.theme = savedTheme === "light" ? "light" : "dark"
}
