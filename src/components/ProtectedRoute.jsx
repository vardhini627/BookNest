
import { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import axios from "axios";

export default function ProtectedRoute() {
  const [isLoggedIn, setIsLoggedIn] = useState(null);

  useEffect(() => {
    checkLogin();
  }, []);

  async function checkLogin() {
    try {
      const response = await axios.get(
  "https://krishs.duckdns.org/api/check-login",
  { withCredentials: true }
);

      setIsLoggedIn(response.data.logged_in);
    } catch (error) {
      setIsLoggedIn(false);
    }
  }

  if (isLoggedIn === null) {
    return <main className="page">Checking authentication...</main>;
  }

  return isLoggedIn ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
}
