import { motion } from "framer-motion";
import styles from "./Sections.module.css";

type Props = {
  src: string;
  alt: string;
  animateImg: boolean;
  children: any;
  imgStyle?: string;
  reverse?: boolean;
};

const Section = (props: Props) => {
  const botVariants = {
    initial: {
      opacity: 0,
      scale: 0.8,
    },
    animate: {
      opacity: 1,
      scale: 1,
      y: [0, -10, 0], // 🔥 FLOATING EFFECT
      transition: {
        delay: 0.5,
        duration: 1,
        repeat: Infinity, // 🔥 keeps moving
      },
    },
  };
  const contentVariants = {
    initial: {
      x: -70, // ✅ FIXED
      opacity: 0,
    },
    animate: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 1,
      },
    },
  };

  return (
    <div className={props.reverse ? styles.parent_reverse : styles.parent}>
      {/* TEXT */}
      <motion.div
        variants={contentVariants}
        initial="initial"
        animate="animate"
        className={styles.div1}
      >
        {props.children}
      </motion.div>

      {/* IMAGE */}
      <motion.div className={styles.div2}>
        <div className={`${styles.img} ${props.imgStyle}`}>
          <motion.img
            variants={botVariants}
            initial="initial"
            animate="animate"
            src={props.src}
            alt={props.alt}
            style={{
              width: "280px",
              height: "280px",
              objectFit: "contain",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Section;
