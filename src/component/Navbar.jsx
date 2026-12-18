import { useState } from "react"
import { Link } from "react-router-dom"
import "../styles/navbar.css"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <nav className="navbar">
      <Link to="/" className="logo">Student Management System</Link>
      <button className="mobile-menu-btn" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span></span><span></span><span></span>
      </button>
      <div className={`navdiv ${menuOpen ? "navdiv-open" : ""}`} onClick={() => setMenuOpen(false)}>
        <Link to="/" className="a"><span className="nav-icon">⌂</span>Home</Link>
        <Link to="/register" className="a"><span className="nav-icon">＋</span>Register</Link>
        <Link to="/login" className="a"><span className="nav-icon">⇥</span>Login</Link>
        <Link to="/dash" className="a"><span className="nav-icon">▦</span>Dashboard</Link>
        <Link to="/portal" className="a"><span className="nav-icon">♙</span>Portal</Link>
        <Link to="/feedback" className="a"><span className="nav-icon">✉</span>Feedback</Link>
      </div>
    </nav>
  )
}
export default Navbar
