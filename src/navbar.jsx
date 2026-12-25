import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>MyBlog</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/new">New Post</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

export default Navbar;
