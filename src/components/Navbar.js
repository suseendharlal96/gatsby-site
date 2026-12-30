import React from "react"
import { Link } from "gatsby"
import { FaAlignRight } from "react-icons/fa"
import PageLinks from "./links"
import ThemeToggle from "./ThemeToggle"
const Navbar = ({ toggleSidebar }) => {
  // const [header, setHeader] = useState(false)
  // useEffect(() => {
  //   window.addEventListener("scroll", () => {
  //     window.scrollY > 50 ? setHeader(true) : setHeader(false)
  //   })
  //   return () => {
  //     const removeFunction = () => {}
  //     window.removeEventListener("scroll", removeFunction)
  //   }
  // }, [])
  return (
    <nav className="navbar">
      <div className="nav-center">
        <div className="nav-header">
          <Link to="/">
            <h3>{`{{<Suseendhar Lal/>}}`}</h3>
          </Link>
        </div>
        <PageLinks styleClass="nav-links" />
        <div className="nav-actions">
          <ThemeToggle />
          <button type="button" className="toggle-btn" onClick={toggleSidebar}>
            <FaAlignRight></FaAlignRight>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
