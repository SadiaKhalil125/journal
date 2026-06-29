import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function Layout({ children }) {
  const { theme, setTheme } = useTheme()

  return (
    <div className={`app-layout ${theme}`}>
      <aside className="sidebar">
        <div>
          <p className="sidebar-label">Fun Lab</p>
          <h2>Playground</h2>
        </div>
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/journal">Journal</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
        </nav>
        <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          Switch to {theme === 'dark' ? 'light' : 'dark'} mode
        </button>
      </aside>

      <div className="main-panel">
        <header className="topbar">
          <div>
            <p className="topbar-label">Sadia Khalil</p>
            <h1>React assignment to build something fun!</h1>
          </div>
        </header>
        {children}
      </div>
    </div>
  )
}

export default Layout
