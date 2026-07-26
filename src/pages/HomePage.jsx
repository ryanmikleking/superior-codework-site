import Header from "../components/Header/Header";
import SloganSection from "../components/HomePage/SloganSection/SloganSection";
import AboutCompanySection from "../components/HomePage/AboutCompanySection/AboutCompanySection";
import Footer from "../components/Footer/Footer";
import styles from "./HomePage.module.scss";


const HomePage = () => {
  return (
    <div className={styles.AppMainContainer}>
      <Header />
      <SloganSection />
      <AboutCompanySection /> 
      <Footer />
    </div>
  );
};

export default HomePage;
