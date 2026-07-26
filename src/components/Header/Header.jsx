import styles from "./Header.module.scss";
import logo from "../../assets/logo.png";
import NavBar from "../NavBar/NavBar";

const Header = () => {
  return (
    <>
      <div className={styles.Header}>
        <img src={logo} alt="Main Logo" height={75} width={125} />
        <div className={styles.companyTitleAnimated}>
          {"Superior Codeworks".split("").map((letter, index) => (
            <span key={index}>{letter === " " ? "\u00A0" : letter}</span>
          ))}
        </div>
      </div>
      <NavBar />
    </>
  );
};

export default Header;
