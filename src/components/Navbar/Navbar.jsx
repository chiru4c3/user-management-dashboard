import { APP_TITLE } from '../../constants';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h1 className="navbar-title">{APP_TITLE}</h1>
      </div>
    </nav>
  );
};

export default Navbar;
