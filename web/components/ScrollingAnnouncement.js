import React from 'react';
import { Volume2 } from 'lucide-react';
import styles from './ScrollingAnnouncement.module.css';

export default function ScrollingAnnouncement() {
  return (
    <div className={styles.tickerWrapper}>
      <div className={styles.tickerLabel}>
        <Volume2 size={18} className={styles.icon} />
        <span>Latest Updates</span>
      </div>
      <div className={styles.tickerContent}>
        <div className={styles.tickerText}>
          Welcome to Gram Panchayat Kuchi! | Gram Sabha Meeting Scheduled on October 15, 2026 at 10:00 AM in the Panchayat Office courtyard. | New Housing Scheme applications are open till Nov 1st. | Water supply maintenance scheduled for this Sunday.
        </div>
      </div>
    </div>
  );
}
