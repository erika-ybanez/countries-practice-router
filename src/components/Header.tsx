import { NavLink } from 'react-router'

function Header() {
  return (
    <header>
      <div className="site-title">World Explorer</div>

      {/* aria-label names this nav for screen readers */}
      <nav aria-label="Main">
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/countries">Find a country</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header