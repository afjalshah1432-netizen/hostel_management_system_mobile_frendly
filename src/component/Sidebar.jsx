import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import "../styles/sidebar.css"

function Sidebar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const handleClick = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }
  const links = [
    ["▦", "Dashboard", "/dash"], ["♙", "Students", "/dash/students"],
    ["＋", "Add Student", "/dash/add-student"], ["✎", "Update Student", "/dash/update-student"],
    ["⌫", "Delete Student", "/dash/delete-student"], ["▤", "Add Result", "/dash/add-result"],
    ["✎", "Update Result", "/dash/update-result"], ["₹", "Fees", "/dash/fees"],
    ["✉", "Manage Feedback", "/dash/feedback"]
  ]
  return <>
    <button className="sidebar-toggle" onClick={() => setOpen(!open)} aria-label="Toggle dashboard sidebar">
      <span>{open ? "✕" : "☰"}</span> <span>Menu</span>
    </button>
    {open && <button className="sidebar-backdrop" aria-label="Close sidebar" onClick={() => setOpen(false)} />}
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="sideDiv">
        {links.map(([icon, label, path]) => <Link key={path} to={path} className="a" onClick={() => setOpen(false)}><span className="side-icon">{icon}</span>{label}</Link>)}
        <Link className="a" to="/login" onClick={handleClick}><span className="side-icon">⇥</span>Logout</Link>
      </div>
    </aside>
  </>
}
export default Sidebar
