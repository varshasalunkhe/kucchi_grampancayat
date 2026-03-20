import React from 'react';
import { Phone } from 'lucide-react';
import styles from './Panchayat.module.css';

const members = [
  { name: 'Shri Ramesh Patil', role: 'Sarpanch (Head)', phone: '+91 9876543210', image: 'https://ui-avatars.com/api/?name=Ramesh+Patil&background=274f2b&color=fff&size=150' },
  { name: 'Smt. Priya Desai', role: 'Up-Sarpanch', phone: '+91 9876543211', image: 'https://ui-avatars.com/api/?name=Priya+Desai&background=ea580c&color=fff&size=150' },
  { name: 'Shri Vikram Singh', role: 'Member', phone: '+91 9876543212', image: 'https://ui-avatars.com/api/?name=Vikram+Singh&background=3b82f6&color=fff&size=150' },
  { name: 'Smt. Anjali Sharma', role: 'Member', phone: '+91 9876543213', image: 'https://ui-avatars.com/api/?name=Anjali+Sharma&background=0d9488&color=fff&size=150' },
];

const services = [
  { title: 'Certificates', desc: 'Birth, Death, Marriage certificates' },
  { title: 'Tax & Payments', desc: 'Property tax and utility payments' },
  { title: 'Schemes', desc: 'Government schemes and eligibility' },
  { title: 'Complaints', desc: 'Submit grievances and suggestions' },
];

export default function Panchayat() {
  return (
    <section className="section" id="panchayat">
      <h2 className={styles.sectionTitle}>Gram Panchayat</h2>
      
      <div className={styles.stackedContainer}>
        <div className={styles.sectionBlock}>
          <h3 className={styles.subTitle}>Members</h3>
          <div className={styles.membersGrid}>
            {members.map((member, index) => (
              <div key={index} className={styles.memberCard}>
                <img src={member.image} alt={member.name} className={styles.memberImage} />
                <div className={styles.memberInfo}>
                  <h4>{member.name}</h4>
                  <p>{member.role}</p>
                  <div className={styles.phone}>
                    <Phone size={16} /> {member.phone}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sectionBlock}>
          <h3 className={styles.subTitle}>Services</h3>
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <a href="/documents" key={index} className={styles.serviceCard} style={{ textDecoration: 'none' }}>
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
