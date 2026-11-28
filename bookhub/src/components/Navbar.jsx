import Button from "./Button";
import navLogo from "../assets/nav-logo.png";

function Navbar() {
  return (
    <header className="navbar-main">
      <div className="navbar-brand">
        <img src={navLogo} alt="BookHub logo" />
        <h2>BookHub</h2>
      </div>

      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#categories">Categories</a>
        <a href="#about">About</a>
      </nav>

      <div className="navbar-actions">
        <input
          type="text"
          className="search-input"
          placeholder="Search books..."
          aria-label="Search books"
        />
        <Button text="Add Book" />
      </div>
    </header>
  );
}

export default Navbar;