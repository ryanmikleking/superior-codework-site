import styles from "./NavBar.module.scss";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  const NavLinks = ["Home", "About", "Services", "Portfolio", "Contact Us"];
  return (
    <div className={styles.NavBar}>
      {NavLinks.map((link, index) => (
        <NavLink key={index} to={"/"}>
          {link}
        </NavLink>
      ))}
    </div>
  );
};

export default NavBar;
