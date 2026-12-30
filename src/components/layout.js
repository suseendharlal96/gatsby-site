import React, { useState } from "react"

import Navbar from "./Navbar"
import Sidebar from "./Sidebar"
import Footer from "./Footer"
const Layout = ({ children }) => {
  // const [animate, setAnimate] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const toggleSidebar = () => {
    setIsOpen(!isOpen)
  }
  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} />
      <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
      {/* <TransitionLink> */}
      <div>{children}</div>
      {/* </TransitionLink> */}
      <Footer />
    </>
  )
}

export default Layout
