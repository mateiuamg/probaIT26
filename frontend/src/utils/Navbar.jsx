import { Link, NavLink, useNavigate, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import "./Navbar.css"
import logo from "./../assets/logo.png"

function Navbar() {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user")
        return saved ? JSON.parse(saved) : null
    })

    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {
        const saved = localStorage.getItem("user")
        setUser(saved ? JSON.parse(saved) : null)
    }, [location])

    const handleLogout = () => {
        localStorage.removeItem("user")
        setUser(null)
        navigate("/sign-in")
    }

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                <h2>Vlog</h2>
                <img src={logo} alt="Logo" />
            </Link>

            <div className="nav-buttons">
                <NavLink to="/search" className="nav-item">
                    Search
                </NavLink>

                {user ? (
                    <>
                        <NavLink to="/profile" className="nav-item">
                            Profil
                        </NavLink>
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="nav-item logout-btn"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <NavLink to="/sign-in" className="nav-item">
                            Login
                        </NavLink>
                        <NavLink to="/sign-up" className="nav-item">
                            Register
                        </NavLink>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar