import "./Header.css";
import {
  FaBars,
  FaBell,
  FaChevronDown,
} from "react-icons/fa";

function Header() {
  return (
    <>
      {/* Desktop Header */}
      <header className="header desktop-header">
        <div className="logo">
          <span className="logo-icon">C</span>
          <h2>Go Business</h2>
        </div>

        <nav>
          <a href="/">Home</a>
          <a href="/">About Us</a>
          <a href="/">Courses</a>
          <a href="/">Projects</a>
          <a href="/">Contact</a>
        </nav>

        <button className="try-btn">
          Try for free
        </button>
      </header>

      {/* Mobile Header */}
      <header className="mobile-header">
        <div className="mobile-top">
          <div className="logo">
            <span className="logo-icon">C</span>
            <h2>Go Business</h2>
          </div>

          <FaBars className="menu-icon" />
        </div>

        <h1 className="page-title">
          Referral Dashboard
        </h1>

        <div className="mobile-user">

          <FaBell className="bell" />

          <img
            src="https://i.pravatar.cc/80"
            alt="avatar"
          />

          <div>
            <h4>Name</h4>
            <p>Admin</p>
          </div>

          <FaChevronDown />

        </div>

        <div className="search-box">

          <input
            type="text"
            placeholder="Search here..."
          />

          <button>Search</button>

        </div>

      </header>
    </>
  );
}

export default Header;