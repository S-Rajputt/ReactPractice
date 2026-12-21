import { LOGO_URL } from "../../utils/constants";
const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          alt="logo"
          src={LOGO_URL}
        />
      </div>
      <div className="nav-menu">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Help</li>
        </ul>
      </div>
    </div>
  );
};

export default Header