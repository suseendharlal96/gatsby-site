import React, { useEffect, useRef, useState } from "react"
import { FaMoon, FaSun } from "react-icons/fa"
import { themeStorageKey } from "../theme"

const ThemeToggle = () => {
  const [theme, setTheme] = useState(null)
  const transitionTimeout = useRef()

  useEffect(() => {
    const root = document.documentElement
    setTheme(root.dataset.theme)

    return () => {
      window.clearTimeout(transitionTimeout.current)
      root.classList.remove("theme-changing")
    }
  }, [])

  const toggleTheme = () => {
    const root = document.documentElement
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark"

    root.classList.add("theme-changing")
    root.dataset.theme = nextTheme
    setTheme(nextTheme)

    try {
      window.localStorage.setItem(themeStorageKey, nextTheme)
    } catch {
      // The current page can still change themes without storage.
    }

    window.clearTimeout(transitionTimeout.current)
    transitionTimeout.current = window.setTimeout(() => {
      root.classList.remove("theme-changing")
    }, 250)
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Dark mode"
      aria-pressed={theme ? theme === "dark" : undefined}
      onClick={toggleTheme}
    >
      <FaSun className="theme-sun" aria-hidden="true" />
      <FaMoon className="theme-moon" aria-hidden="true" />
    </button>
  )
}

export default ThemeToggle
