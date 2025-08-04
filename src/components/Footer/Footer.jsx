import React from "react";

import styles from "./Footer.module.css";
import { getImageUrl } from "../../utils";

export const Footer = () => {
  return (
    <footer className={styles.container}>
      <p>&copy; 2025 Ashwin. All rights reserved.</p>
    </footer>
  );
};
