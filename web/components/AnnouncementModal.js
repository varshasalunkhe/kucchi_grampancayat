import React, { useState, useEffect } from 'react';
import { X, Bell } from 'lucide-react';
import styles from './AnnouncementModal.module.css';

export default function AnnouncementModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show modal on initial load after a small delay
    const timer = setTimeout(() => {
      // Check if it's already been shown in this session to prevent annoyance? 
      // User says "when home page wil open then the latest announcement will display in this screen"
      // Let's just show it once per session for better UX, or just always on load if we don't use sessionStorage
      const hasSeenModal = sessionStorage.getItem('hasSeenAnnouncement');
      if (!hasSeenModal) {
        setIsOpen(true);
        sessionStorage.setItem('hasSeenAnnouncement', 'true');
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
          <X size={24} />
        </button>
        
        <div className={styles.header}>
          <div className={styles.iconBox}>
            <Bell size={28} color="white" />
          </div>
          <h2>Latest Announcement</h2>
        </div>
        
        <div className={styles.content}>
          <h3>Gram Sabha Meeting Scheduled</h3>
          <p className={styles.date}>Date: October 15, 2026 | Time: 10:00 AM</p>
          <p className={styles.desc}>
            All villagers are requested to attend the upcoming Gram Sabha meeting at the Panchayat Office courtyard. 
            Important topics regarding village development funds, water supply improvements, and new housing schemes will be discussed.
          </p>
          <div className={styles.actions}>
            <button className={styles.actionBtn} onClick={() => setIsOpen(false)}>Acknowledge</button>
          </div>
        </div>
      </div>
    </div>
  );
}
