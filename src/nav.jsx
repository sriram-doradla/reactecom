import './nav.css';

export default function Navigation() {
  return (
    <nav className="navbar">
      <div className="logo">Amazon</div>

      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Products</a></li>
        <li><a href="#">Deals</a></li>
        <li><a href="#">Cart</a></li>
      </ul>

      <div className="profile-circle">
        <a href="#">P</a> {/* Can replace "P" with user initial or icon */}
      </div>
    </nav>
  );
}
