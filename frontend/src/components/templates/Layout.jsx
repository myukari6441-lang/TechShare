
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/useAuth";
import "./Layout.css";

function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-layout">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="site-logo">
            TechShare
          </Link>

          <nav className="header-nav">
            {user ? (
              <>
                <span className="welcome-message">
                  ようこそ、{user.name} さん
                </span>

                <Link to="/create" className="header-button">
                  記事を書く
                </Link>

                <button
                  className="logout-button"
                  onClick={handleLogout}
                >
                  ログアウト
                </button>
              </>
            ) : (
              <Link to="/login" className="header-button">
                ログイン
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
