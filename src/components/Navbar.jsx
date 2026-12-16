
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import axios from "axios";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const isAdminPage =
    location.pathname.startsWith("/admin/") ||
    location.pathname === "/admin-forgot-password";

  useEffect(() => {
    checkLogin();
  }, [location.pathname]);

  async function checkLogin() {
    try {
      const url = isAdminPage
        ? "https://krishs.duckdns.org/api/admin/check-login"
        : "https://krishs.duckdns.org/api/check-login";

      const response = await axios.get(url, {
        withCredentials: true
      });

      setIsLoggedIn(response.data.logged_in);
    } catch (error) {
      setIsLoggedIn(false);
    }
  }

  async function logout() {
    try {
      const url = isAdminPage
        ? "https://krishs.duckdns.org/api/admin/logout"
        : "https://krishs.duckdns.org/api/logout";

      await axios.post(
        url,
        {},
        { withCredentials: true }
      );

      setIsLoggedIn(false);

      navigate(isAdminPage ? "/admin/login" : "/login");
    } catch (error) {
      alert("Unable to logout. Please try again.");
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <BookOpen size={25} />
        BookNest
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {isAdminPage ? (
          <>
            {isLoggedIn && (
              <>
                <Link to="/admin/dashboard">Admin Dashboard</Link>
                <Link to="/admin/users">Manage Users</Link>
                <Link to="/admin/books">Manage Books</Link>
              </>
            )}
          </>
        ) : (
          <>
            {isLoggedIn && (
              <>
                <Link to="/explore">Explore Books</Link>
                <Link to="/wishlist">Wishlist</Link>
                <Link to="/library">My Library</Link>
                <Link to="/dashboard">Dashboard</Link>
              </>
            )}

            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </>
        )}

        {isLoggedIn ? (
          <button className="btn logout" onClick={logout}>
            Logout
          </button>
        ) : (
          !isAdminPage && (
            <>
              <Link to="/choose-login">Login</Link>
              <Link to="/choose-signup">Sign Up</Link>
            </>
          )
        )}
      </div>
    </nav>
  );
}
