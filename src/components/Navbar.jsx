import {Link, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './Navbar.css'

const Navbar = () => {
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <nav
      className="navbar"
      aria-label="Primary"
    >
      <div className="navbar-inner">
        <Link
          to="/"
          className="brand-link"
          aria-label="Go to dashboard home"
        >
          Go Business
        </Link>

        <div className="navbar-right">
          <button
            type="button"
            className="trial-btn"
          >
            Try for free
          </button>

          <button
            type="button"
            className="logout-btn"
            onClick={onClickLogout}
          >
            Log out
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar