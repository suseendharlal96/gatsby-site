import React from "react"
import SocialLinks from "../constants/socialLinks"
const Footer = () => {
  return (
    <footer className="content-animate footer">
      <div>
        <SocialLinks styleClass="footer-links" />
      </div>
    </footer>
  )
}

export default Footer
