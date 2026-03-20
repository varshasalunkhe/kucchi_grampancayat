import React from 'react';
import styles from './History.module.css';

export default function History() {
  return (
    <section className="section" id="history">
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Village History</h2>
          <p>
            Kuchi Village, officially known as Kavathe Mahankal in Sangli District, 
            Maharashtra, is a community-rich settlement with deep agricultural roots. 
            The village has been a center of farming and local commerce for generations.
          </p>
          <p>
            The Gram Panchayat represents the local governance structure, ensuring that 
            the voices and needs of all residents are heard and addressed through 
            democratic participation and transparent administration.
          </p>
          <p>
            Today, Kuchi continues to thrive as a vibrant community where tradition and 
            progress walk hand in hand.
          </p>
        </div>
        
        <div className={styles.imageContainer}>
          <h2 className={styles.highlightTitle}>Cultural Highlights</h2>
          <img 
            src="/images/temple.png" 
            alt="Cultural Highlight" 
            className={styles.image} 
          />
        </div>
      </div>
    </section>
  );
}
