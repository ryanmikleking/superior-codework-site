import styles from "./SloganSection.module.scss";

const SloganSection = () => {
  return (
    <>
      <div className={styles.SloganSection}></div>
      <span className={styles.beginingSloganText}>"Transforming ideas into innovative solutions</span>
      <span className={styles.endSloganText}>that elevate your business or hobby."</span>
    </>
    
  );
};

export default SloganSection;
