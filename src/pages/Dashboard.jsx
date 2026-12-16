
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [libraryCount, setLibraryCount] = useState(0);
  const [recentBooks, setRecentBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    try {
      const response = await axios.get(
        "https://krishs.duckdns.org/api/dashboard",
        { withCredentials: true }
      );

      setUser(response.data.user);
      setWishlistCount(response.data.wishlist_count);
      setLibraryCount(response.data.library_count);
      setRecentBooks(response.data.recent_books || []);

    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    try {
      await axios.post(
        "https://krishs.duckdns.org/api/logout",
        {},
        { withCredentials: true }
      );

      navigate("/login");

    } catch (error) {
      alert("Unable to logout");
    }
  }

  if (loading) {
    return <main className="page">Loading dashboard...</main>;
  }

  return (
    <main className="page">
      <h1>My Dashboard</h1>

      <p>Welcome, {user?.name || "Reader"}!</p>
      <p>{user?.email}</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>{wishlistCount}</h2>
          <p>Wishlist Books</p>
        </div>

        <div className="stat-card">
          <h2>{libraryCount}</h2>
          <p>Library Books</p>
        </div>
      </div>

      <div className="action-links">
        <Link className="btn" to="/explore">
          Discover Books
        </Link>

        <Link className="btn secondary" to="/library">
          My Library
        </Link>

        <Link className="btn secondary" to="/wishlist">
          My Wishlist
        </Link>
      </div>

      {/* Recently Added Books */}
      <section className="recent-books">
        <h2>Recently Added Books</h2>

        {recentBooks.length === 0 ? (
          <p>
            No books added yet.{" "}
            <Link to="/explore">Explore books</Link>
          </p>
        ) : (
          <div className="book-grid">
            {recentBooks.map((book) => (
              <article className="book-card" key={book.id}>
                <img src={book.image} alt={book.title} />

                <h3>{book.title}</h3>
                <p>{book.author}</p>

                <Link to={`/book-details/${book.id}`}>
                  View Details
                </Link>

                <p>
                  <Link to={`/read-book/${book.id}`}>
                    Read Book
                  </Link>
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <button className="btn logout" onClick={logout}>
        Logout
      </button>
    </main>
  );
}
