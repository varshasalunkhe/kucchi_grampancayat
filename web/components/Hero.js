import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <div className={styles.heroSection}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>
          Welcome to Kuchi<br/>
          Village
        </h1>
        <p className={styles.subtitle}>
          Official website of Gram Panchayat Kuchi (Kavathe Mahankal, Sangli)<br/>
          providing governance information, services, and updates for<br/>
          residents and visitors.
        </p>
        <div className={styles.actions}>
          <a href="/#news" className={styles.primaryBtn}>View Latest Notices</a>
          <a href="/visitors" className={styles.secondaryBtn}>Contact Gram Panchayat</a>
        </div>
      </div>
    </div>
  );
}
