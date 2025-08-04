import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Ashwin</h1>
        <p className={styles.description}>
          I'm a full-stack developer having expertise in using React Js, Express Js, MongoDB and
          Node Js. I have worked on various projects having a variety of features which you can explore below.
        </p>
        <a href="mailto:ashwinhammar1729@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
      <div className={styles.heroImgDiv}>
        <img
          src={getImageUrl("hero/heroImage.jpg")}
          alt="Hero image of me"
          className={styles.heroImg}
        />
      </div>
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
