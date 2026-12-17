import { Menu, Bell, Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const Navbar = ({ setIsOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (value) => {
    if (location.pathname !== "/applications") {
      navigate("/applications");
    }

    window.dispatchEvent(
      new CustomEvent("careertrack-search", { detail: value })
    );
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="menu-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div className="navbar-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search applications..."
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="navbar-right">
        <button
          className="notification-button"
          type="button"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        <div className="navbar-profile">
          <div className="profile-avatar">CT</div>
          <div className="profile-info">
            <h4>Student</h4>
            <span>Job Seeker</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;