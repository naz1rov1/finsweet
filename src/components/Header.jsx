import { NavLink } from "react-router-dom";


export default function Header() {
  return (
    <header className="navbar">
      <div className="container">
        <div className="header-all">
          <div className="logo">{`{Finsweet}`}</div>
          <nav>
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/service">Service</NavLink>
            <NavLink to="/company">Company</NavLink>
            <NavLink to="/career">Career</NavLink>
            <NavLink to="/blog">Blog</NavLink>
            <NavLink to="/contact">Contact us</NavLink>
            <NavLink className="clone" to="/">
              Clone project
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
