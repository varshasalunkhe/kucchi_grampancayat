import React from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MapPin, Phone, Mail, Clock, Check, Car, Navigation } from 'lucide-react';
import styles from '../styles/Visitors.module.css';

export default function Visitors() {
  return (
    <>
      <Head>
        <title>Visitors & Contact | Kuchi Village</title>
      </Head>
      
      <main>
        <Navbar />
        
        {/* Header Section */}
        <section className={styles.headerSection}>
          <div className="section" style={{ padding: '4rem 2rem' }}>
            <h1 className={styles.pageTitle}>Visitors & Contact</h1>
            <p className={styles.pageSubtitle}>
              Get in touch with Gram Panchayat Kuchi or find directions to visit us.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="section" style={{ padding: '4rem 2rem' }}>
          <div className={styles.container}>
            {/* Left Column */}
            <div className={styles.leftColumn}>
              <div className={styles.getInTouchCard}>
                <h2 className={styles.getInTouchTitle}>Get in Touch</h2>
                <p className={styles.getInTouchDesc}>
                  If you have any questions, need assistance, or want to schedule an appointment, reach out to us!
                </p>
                
                <div className={styles.getInTouchDetails}>
                  <div className={styles.getInTouchRow}>
                    <strong>Phone:</strong> +91 98765 43210
                  </div>
                  <div className={styles.getInTouchRow}>
                    <strong>Email:</strong> info@kuchigp.gov.in
                  </div>
                  <div className={styles.getInTouchRow}>
                    <strong>Address:</strong> Gram Panchayat Office, Kuchi, Kavathe Mahankal, Sangli, Maharashtra 415 510
                  </div>
                </div>
                
                <p className={styles.getInTouchMapText}>Find our nearest office location on the map below:</p>
                
                <div className={styles.getInTouchMap}>
                  <iframe 
                    src="https://maps.google.com/maps?q=Kuchi,+Kavathe+Mahankal,+Sangli,+Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                    allowFullScreen="" 
                    loading="lazy"
                    title="Gram Panchayat Kuchi Location Map"
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className={styles.rightColumn}>
              <h2 className={styles.sectionTitle}>Send us a Message</h2>
              <form className={styles.form}>
                <div className={styles.formGroup}>
                  <label>Full Name <span>*</span></label>
                  <input type="text" placeholder="Enter your full name" />
                </div>
                
                <div className={styles.formGroup}>
                  <label>Email Address <span>*</span></label>
                  <input type="email" placeholder="your.email@example.com" />
                </div>

                <div className={styles.formGroup}>
                  <label>Phone Number <span>*</span></label>
                  <input type="tel" placeholder="+91 98765 43210" />
                </div>

                <div className={styles.formGroup}>
                  <label>Category <span>*</span></label>
                  <select>
                    <option>Select a category</option>
                    <option>Certificates</option>
                    <option>Taxes</option>
                    <option>Complaints</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Subject <span>*</span></label>
                  <input type="text" placeholder="Message subject" />
                </div>

                <div className={styles.formGroup}>
                  <label>Visitor Type <span>*</span></label>
                  <select>
                    <option>Select visitor type</option>
                    <option>Village Resident</option>
                    <option>Non-Resident</option>
                    <option>Government Official</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Message <span>*</span></label>
                  <textarea placeholder="Write your message here..." rows={5}></textarea>
                </div>

                <button type="button" className={styles.submitBtn} onClick={() => alert('Message Sent Successfully!')}>Send Message</button>
              </form>
            </div>
          </div>
        </section>
        
        {/* Reach Section */}
        <section className="section" style={{ padding: '4rem 2rem', backgroundColor: '#fafaf9' }}>
          <h2 className={styles.reachMainTitle}>How to Reach Kuchi</h2>
          
          <div className={styles.reachContainer}>
            {/* Left Box */}
            <div className={styles.reachLeft}>
              <h3 className={styles.reachSectionTitle}>Directions</h3>
              
              <div className={styles.reachList}>
                <div className={styles.reachItem}>
                  <div className={styles.reachIconBox}><Car size={16} /></div>
                  <div className={styles.reachContent}>
                    <h4>By Road</h4>
                    <p>Kuchi is located in Kavathe Mahankal, Sangli District. The Gram Panchayat office is easily accessible by road from Sangli town (approximately 30 km away). Follow the main road towards Kavathe Mahankal and look for the Panchayat office signage.</p>
                  </div>
                </div>

                <div className={styles.reachItem}>
                  <div className={styles.reachIconBox}><Navigation size={16} /></div>
                  <div className={styles.reachContent}>
                    <h4>Location Details</h4>
                    <p>The Gram Panchayat office is situated in the central area of Kuchi village, near the main commercial zone. GPS coordinates can be found using Google Maps by searching "Gram Panchayat Kuchi".</p>
                  </div>
                </div>

                <div className={styles.reachItem}>
                  <div className={styles.reachIconBox}><MapPin size={16} /></div>
                  <div className={styles.reachContent}>
                    <h4>Parking</h4>
                    <p>Ample parking is available at the Panchayat office premises for both two-wheeler and four-wheeler vehicles. Public parking space is also available in the vicinity.</p>
                  </div>
                </div>
              </div>

              <div className={styles.travelTipsBox}>
                <h4>Quick Travel Tips</h4>
                <ul>
                  <li>Best time to visit: 10:00 AM - 5:00 PM on weekdays</li>
                  <li>Carry valid identification for certificate-related services</li>
                  <li>Document originals may be required for verification</li>
                  <li>Call ahead for appointments regarding specific services</li>
                </ul>
              </div>
            </div>

            {/* Right Box */}
            <div className={styles.reachRight}>
              <h3 className={styles.reachSectionTitle}>Location Map</h3>
              
              <div className={styles.mapCard}>
                <iframe 
                  src="https://maps.google.com/maps?q=Kuchi,+Kavathe+Mahankal,+Sangli,+Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                  className={styles.fullIframe}
                  allowFullScreen="" 
                  loading="lazy"
                  title="Gram Panchayat Kuchi Location Map"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
        
        <Footer />
      </main>
    </>
  );
}
