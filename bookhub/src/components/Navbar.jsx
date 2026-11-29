import Button from "./Button";
import navLogo from "../assets/nav-logo.png";

function Navbar({ searchQuery, onSearchChange, onAddClick }) {
  return (
    <header className="navbar-main">
      <div className="navbar-left">
        <div className="navbar-brand">
          <img src={navLogo} alt="BookHub logo" />
          <h2>BookHub</h2>
        </div>

        <nav className="nav">
          <a href="#home" className="active">
            Home
          </a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </nav>
      </div>

      <div className="navbar-actions">
        <input
          type="text"
          className="search-input"
          placeholder="Search books..."
          value={searchQuery || ""}
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
        />
        <Button text="Add Book" onClick={onAddClick} />
      </div>
    </header>
  );
}

export default Navbar;