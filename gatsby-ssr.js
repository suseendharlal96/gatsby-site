import React from "react"
import { initializeTheme, themeStorageKey } from "./src/theme"

export const onRenderBody = ({ setHeadComponents }) => {
  const script = `(${initializeTheme.toString()})(${JSON.stringify(themeStorageKey)});`
  setHeadComponents([
    <script key="initial-theme" dangerouslySetInnerHTML={{ __html: script }} />,
  ])
}

// const React = require("react")

// export const onRenderBody = ({ setHeadComponents }, pluginOptions) => {
//   setHeadComponents([
//     <script
//       src="https://code.jquery.com/jquery-3.4.1.min.js"
//       integrity="sha256-CSXorXvZcTkaix6Yvo6HppcZGetbYMGWSFlBw8HfCJo="
//       crossOrigin="anonymous"
//     ></script>,
//   ])
// }
