import React from 'react'

const Header = ({ title = 'MovieShow' }) => {
  return (
    <header className="site-header">
      <h1>{title}</h1>
      <nav className="nav-links">
        <a href="#" className="nav-link">Home</a>
        <a href="#" className="nav-link">Movies</a>
        <a href="#" className="nav-link">TV Shows</a>
      </nav>
    </header>
  )
}
export default Header
