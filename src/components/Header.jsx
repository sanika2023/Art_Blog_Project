import { Link } from 'react-router-dom';
import '../styles/header.css';

export default function Header() {
  return (
    <header className="header">
      <h1>Art Blog</h1>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/create">New Post</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
}
