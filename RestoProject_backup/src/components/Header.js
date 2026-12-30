import { useState } from "react";
import { LOGO_URL } from "../../utils/constants";
import {Link} from "react-router"
const Header = () => {

  // useState for login and logout

  const [isLoggedIn, setIsLoggedIn]= useState("login")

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
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="contact">Contact Us</Link>
          </li>
          <li>Help</li>
          <button
          className="login-btn"
          onClick={()=>{
            isLoggedIn ==="login" ? setIsLoggedIn("logout") : setIsLoggedIn("login");
          }}
          >{isLoggedIn}</button>
        </ul>
      </div>
    </div>
  );
};

export default Header