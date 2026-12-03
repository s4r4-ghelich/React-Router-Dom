import { NavLink } from "react-router-dom";

function AppNav() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <NavLink end to="/app">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="posts">Post</NavLink>
          </li>
          <li>
            <NavLink to="dashboard">Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="login">Login</NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default AppNav;
