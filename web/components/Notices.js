import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Notices.module.css';

export default function Notices() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/notices")
      .then(res => {
        setNotices(res.data);
      })
      .catch(err => {
        console.error("Error fetching notices:", err);
      });
  }, []);

  return (
    <section className="section" id="news">
      <h2 className={styles.sectionTitle}>News and Notices</h2>
      
      <div className={styles.container}>
        {notices.map((notice, index) => (
           <div key={notice.id || index} className={styles.noticeCard}>
             <div className={styles.header}>
               {/* Note: since date and type are not returned by the current API schema, 
                   these spans are either hardcoded or omitted entirely. Adjust as needed! */}
               <span className={styles.date}>{notice.created_at ? new Date(notice.created_at).toLocaleDateString() : 'Recent'}</span>
               <span className={styles.type + ' ' + (styles['Notice'] || '')}>Notice</span>
             </div>
             <h3 className={styles.title}>{notice.title}</h3>
             <p className={styles.desc}>{notice.description}</p>
             <a href="#" className={styles.readMore}>Read more &rarr;</a>
           </div>
        ))}
      </div>
    </section>
  );
}
