import Button from "./Button";
import navLogo from "../assets/nav-logo.png";
import searchIcon from "../assets/icons8-search.svg";

function Navbar({ searchQuery, onSearchChange, onAddClick }) {
  return (
    <header className="navbar-main">
      <div className="navbar-left">
        <div className="navbar-brand">
          <img src={navLogo} alt="BookHub logo" />
          <h2>
            Book<span>Hub</span>
          </h2>
        </div>

        <nav className="nav">
          <a href="#home" className="active">
            Home
          </a>
          <a href="#featured">Categories</a>
          <a href="#about">About</a>
        </nav>
      </div>

      <div className="navbar-actions">
        <div className="search-box">
          <span className="search-icon" aria-hidden="true">
            <img src={searchIcon} alt="" />
          </span>

          <input
            type="text"
            className="search-input"
            placeholder="Search books..."
            aria-label="Search books"
            value={searchQuery || ""}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
          />
        </div>

        <Button text="Add Book" onClick={onAddClick} />
      </div>
    </header>
  );
}

export default Navbar;