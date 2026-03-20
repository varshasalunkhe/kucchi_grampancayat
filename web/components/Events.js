import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, MapPin } from 'lucide-react';
import styles from './Events.module.css';

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/events")
      .then(res => {
        setEvents(res.data);
      })
      .catch(err => {
        console.error("Error fetching events:", err);
      });
  }, []);

  return (
    <section className="section" id="events" style={{ backgroundColor: '#f9fafb' }}>
      <h2 className={styles.sectionTitle}>Village Events</h2>
      
      <div className={styles.grid}>
        {events.map((event, index) => {
          const formattedDate = event.event_date 
            ? new Date(event.event_date).toLocaleDateString() 
            : 'TBD';

          return (
            <div key={event.id || index} className={styles.eventCard}>
              <p className={styles.date}>{formattedDate}</p>
              <h3 className={styles.title}>{event.title}</h3>
              <p style={{marginBottom: "1rem", color: "#4b5563"}}>{event.description}</p>
              
              <div className={styles.details}>
                <div className={styles.detailItem}>
                  <Clock size={16} /> <span>TBD</span>
                </div>
                <div className={styles.detailItem}>
                  <MapPin size={16} /> <span>Gram Panchayat</span>
                </div>
              </div>
              
            </div>
          );
        })}
      </div>
    </section>
  );
}
