import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

function Login() {
  const [isAuth, setIsAuth] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/app/dashboard", {
      replace: true,
      state: "in khanoome khare   ",
    });
  };
  return (
    <div>
      <h2>login</h2>
      {isAuth && <Navigate to="/app/dashboard" replace={true} />}
      <form>
        <button onClick={handleSubmit}>submit</button>
        <button onClick={() => setIsAuth(!isAuth)}>go to dashboard</button>
      </form>
    </div>
  );
}

export default Login;
