import { NavLink } from 'react-router';

export function NavBar() {
  return (
    <header className="container">
      <nav>
        <ul>
          <li>Character catalog</li>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
