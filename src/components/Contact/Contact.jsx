import React from "react";

import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";

export const Contact = () => {
  return (
    <div>   
      <div id="contact" className={styles.container}>
        <div className={styles.text}>
          <h2>Get in touch</h2>
        </div>
        <ul className={styles.links}>
          <li className={styles.link}>
            <img src={getImageUrl("contact/emailIcon.png")} alt="Email icon" />
            <a href="mailto:ashwinhammar1729@gmail.com">ashwinhammar1729@gmail.com</a>
          </li>
          <li className={styles.link}>
            <img
              src={getImageUrl("contact/linkedinIcon.png")}
              alt="LinkedIn icon"
            />
            <a href="https://www.linkedin.com/in/ashwin-hammar" target="_blank">ashwin-hammar</a>
          </li>
          <li className={styles.link}>
            <img src={getImageUrl("contact/githubIcon.png")} alt="Github icon"/>
            <a href="https://www.github.com/ashwin2323" target="_blank">ashwin2323</a>
          </li>
        </ul>
      </div>
      <div>
        <form action="submit">

        </form>
      </div>
    </div>
  );
};
