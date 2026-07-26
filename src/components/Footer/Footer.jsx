import styles from "./Footer.module.scss";
import { SlSocialFacebook, SlSocialLinkedin, SlSocialInstagram, SlSocialYoutube, SlSocialGithub } from "react-icons/sl";
import logo from "../../assets/logo.png"
const Footer = () => {
  return (
    <div className={styles.Footer}>
        <img src={logo} alt="logo" height={75} width={125} />
          <h4>Superior Codeworks LLC.</h4>
            <p>PO Box ### Marshall, Mo 65340</p>
            <p>(660) 620-1479</p>
            <p>info@superiorcodeworks.com</p>
            <div className={styles.socialIcons}>
                <SlSocialFacebook className={styles.socialIconSpace}/>
                <SlSocialLinkedin className={styles.socialIconSpace}/>
                <SlSocialInstagram className={styles.socialIconSpace}/>
                <SlSocialYoutube className={styles.socialIconSpace}/>
                <SlSocialGithub className={styles.socialIconSpace}/>
            </div>
    </div>
  )
}

export default Footer