import React from 'react';
import styles from './Footer.module.css';
import { MapPin, Phone, Mail, ChevronRight, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Column 1 */}
        <div className={styles.column}>
          <h3 className={styles.title}>Kuchi Village</h3>
          <p className={styles.text}>
            Official website of Gram Panchayat Kuchi (Kavathe Mahankal),<br/>
            Sangli District, Maharashtra
          </p>
        </div>
        
        {/* Column 2 */}
        <div className={styles.column}>
          <h3 className={styles.title}>Quick Links</h3>
          <ul className={styles.quickLinks}>
            <li><ChevronRight size={14} className={styles.chevron} /> <a href="/">Home</a></li>
            <li><ChevronRight size={14} className={styles.chevron} /> <a href="/#panchayat">Panchayat</a></li>
            <li><ChevronRight size={14} className={styles.chevron} /> <a href="/#history">History & Culture</a></li>
            <li><ChevronRight size={14} className={styles.chevron} /> <a href="/documents">Documents</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className={styles.column}>
          <h3 className={styles.title}>Contact Information</h3>
          <ul className={styles.contactList}>
            <li>
              <div className={styles.contactIcon}><MapPin size={16} color="white" /></div>
              <span>Gram Panchayat Office, Kuchi, Kavathe Mahankal, Sangli 415 510</span>
            </li>
            <li>
              <div className={styles.contactIcon}><Phone size={16} color="white" /></div>
              <span>+91 98765 43210</span>
            </li>
            <li>
              <div className={styles.contactIcon}><Mail size={16} color="white" /></div>
              <span>info@kuchigp.gov.in</span>
            </li>
          </ul>
        </div>
        
        {/* Column 4 */}
        <div className={styles.column}>
          <h3 className={styles.title}>Location</h3>
          <div className={styles.mapContainer}>
             <iframe 
                src="https://maps.google.com/maps?q=Kuchi,+Kavathe+Mahankal,+Sangli,+Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                className={styles.mapIframe}
                allowFullScreen="" 
                loading="lazy"
                title="Gram Panchayat Kuchi Location Map"
              ></iframe>
          </div>
        </div>
      </div>
      
      <div className={styles.bottomBar}>
        <p>© 2026 Gram Panchayat Kuchi</p>
        <p className={styles.developedBy}>Developed by Techspot Infotech LLP</p>
      </div>

      {/* Floating Action Buttons */}
      <div className={styles.floatingActions}>
        <a href="tel:+919876543210" className={`${styles.fab} ${styles.fabPhone}`}>
          <Phone size={24} color="white" />
        </a>
        <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className={`${styles.fab} ${styles.fabWhatsapp}`}>
          <MessageCircle size={24} color="white" />
        </a>
        <a href="mailto:info@kuchigp.gov.in" className={`${styles.fab} ${styles.fabEmail}`}>
          <Mail size={24} color="white" />
        </a>
      </div>
    </footer>
  );
}
