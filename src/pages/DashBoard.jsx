import { NavLink, Outlet, useLocation } from "react-router-dom";

function DashBoard() {
  const location = useLocation();
  console.log(location.state);

  return (
    <div id="dashboard">
      <div id="sidebar">
        <NavLink to="profile">profile</NavLink>
        <NavLink to="payment">payment</NavLink>
      </div>
      <Outlet />
    </div>
  );
}

export default DashBoard;
