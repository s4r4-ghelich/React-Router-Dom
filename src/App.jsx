import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import DashBoard from "./pages/DashBoard";
import Layout from "./components/Layout";
import PostData from "./pages/PostData";
import Profile from "./components/Profile";
import Payment from "./components/Payment";
import SinglePost from "./components/SinglePost";
import Login from "./pages/Login";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Navigate to="/app" />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="posts" element={<PostData />} />
          <Route path="posts/:id" element={<SinglePost />} />
          <Route path="dashboard" element={<DashBoard />}>
            <Route index element={<Navigate to="profile" />} />
            <Route path="profile" element={<Profile />} />
            <Route path="payment" element={<Payment />} />
          </Route>
          <Route path="login" element={<Login />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
