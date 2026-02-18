import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function NavBar() {
  const { isAuthenticated, user, logout } = useAuthStore()

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Feedback Wall
        </Link>
        <div className="navbar-menu">
          {isAuthenticated ? (
            <>
              <span className="navbar-user">👤 {user?.username}</span>
              <button onClick={logout} className="btn btn-secondary">
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="btn btn-secondary">
                Войти
              </Link>
              <Link to="/signup" className="btn btn-primary">
                Регистрация
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
