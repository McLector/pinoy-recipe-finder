// src/components/Header.jsx
import { NavLink } from 'react-router-dom'
import { useFavorites } from '../contexts/FavoritesContext.jsx'

export default function Header() {
  const { favorites } = useFavorites()

  return (
    <header className="header">
      <nav className="nav">
        <NavLink to="/" className="brand">Filipino Cookbook</NavLink>
        <div className="links">
          <NavLink to="/" className="link">Home</NavLink>
          <NavLink to="/favorites" className="link">Favorites ({favorites.length})</NavLink>
        </div>
      </nav>
    </header>
  )
}
