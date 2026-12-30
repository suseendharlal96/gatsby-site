import "./src/css/main.css"
import { initializeTheme, themeStorageKey } from "./src/theme"

export const onClientEntry = () => {
  if (!document.documentElement.dataset.theme) {
    initializeTheme(themeStorageKey)
  }
}
// import "bootstrap/dist/css/bootstrap.min.css"
// import "https:code.jquery.com/jquery-3.4.1min.js"
// import 'bootstrap/dist/css/bootstrap.min.css';
/**
 * Implement Gatsby's Browser APIs in this file.
 require('prismjs/themes/prism-okaidia.css')
 *
 * See: https://www.gatsbyjs.org/docs/browser-apis/
 */

// You can delete this file if you're not using it
