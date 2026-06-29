import "./DashboardHeader.css";
import { FaSearch, FaBell, FaChevronDown } from "react-icons/fa";
import profile from "../../assets/profile.png";

function DashboardHeader() {
  return (
    <section className="dashboard-header">

      <h1 className="dashboard-title">
        Referral Dashboard
      </h1>

      <div className="dashboard-right">

        <div className="search-box">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search here..."
          />
        </div>

        <button className="search-btn">
          Search
        </button>

        <div className="notification">
          <FaBell />
        </div>

        <div className="profile">

          <img
            src={profile}
            alt="Profile"
          />

          <div className="profile-info">
            <h4>Name</h4>
            <span>Admin</span>
          </div>

          <FaChevronDown className="down-icon" />

        </div>

      </div>

    </section>
  );
}

export default DashboardHeader;