import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import LangToggle from "../components/LangToggle.jsx"; // ✅ correct path
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          EXCEL <span className="text-danger">TECHNOLOGY</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMain"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMain">
          <ul className="navbar-nav mx-auto fw-medium">
            <li className="nav-item">
              <Link className="nav-link" to="/">{t("home")}</Link>
            </li>
            {user?.role === "CUSTOMER" && (
              <li className="nav-item">
                <Link className="nav-link" to="/customer">{t("customerDashboard")}</Link>
              </li>
            )}
            {user?.role === "AGENT" && (
              <li className="nav-item">
                <Link className="nav-link" to="/agent">{t("agentDashboard")}</Link>
              </li>
            )}
            {user?.role === "ADMIN" && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin">{t("adminPanel")}</Link>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            <LangToggle />

            {!user && (
              <>
                <Link className="btn btn-link text-dark" to="/login">{t("login")}</Link>
                <Link className="btn btn-danger rounded-pill px-4" to="/register">{t("getStarted")}</Link>
              </>
            )}

            {user && (
              <>
                <span className="fw-semibold text-muted">{user.name}</span>
                <button className="btn btn-outline-danger rounded-pill px-3" onClick={logout}>{t("logout")}</button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
