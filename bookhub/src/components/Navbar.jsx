import Button from "./Button";
function Navbar(){
  return(
    <div className="navbar-main">
      <img src="./src/assets/nav-logo.png" alt="BookHub logo" />
      <h2>BookHub</h2>
      <nav className="nav">
        
        <a href="">Home</a>
        <a href="">Categories</a>
        <a href="">About</a>
      </nav>
      
      <div>
        <input type="text"  placeholder="search book" />
      </div>
      <div>
        <Button 
        text="Add Book"
        
        />
        </div>
    </div>

  );
}
export default Navbar