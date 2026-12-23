import { useEffect } from "react";
import { logout } from "../../utils/auth";
import { Link } from "react-router-dom";

function Logout() {
  useEffect(() => {
    logout();
  }, []);
  return (
    <>
      <h1>Logout</h1>
      <Link to="/register">Register</Link>
      <Link to="/login">Login</Link>
    </>
  );
}

export default Logout;
