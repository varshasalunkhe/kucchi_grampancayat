import React from 'react';
import { Store, Phone } from 'lucide-react';
import styles from './LocalBusinesses.module.css';

const categories = ['All', 'Agriculture', 'Health', 'Education', 'Shops', 'Services'];

const businesses = [
  {
    name: 'Kuchi Dairy',
    category: 'Agriculture',
    desc: 'Milk and dairy products',
    phone: '+91 9876543220'
  },
  {
    name: 'Village Medical Store',
    category: 'Health',
    desc: 'Pharmacy and medical supplies',
    phone: '+91 9876543221'
  },
  {
    name: 'Shanti Educational Academy',
    category: 'Education',
    desc: 'Tuition and skill development',
    phone: '+91 9876543222'
  },
  {
    name: "Kumar's General Store",
    category: 'Shops',
    desc: 'Groceries and essentials',
    phone: '+91 9876543223'
  },
  {
    name: "Dr. Patil's Clinic",
    category: 'Health',
    desc: 'Medical consultation services',
    phone: '+91 9876543224'
  },
  {
    name: 'Organic Farming Co-op',
    category: 'Agriculture',
    desc: 'Organic produce and services',
    phone: '+91 9876543225'
  }
];

export default function LocalBusinesses() {
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filteredBusinesses = businesses.filter(biz => 
    activeCategory === 'All' || biz.category === activeCategory
  );

  return (
    <section className="section" id="business-directory">
      <h2 className={styles.sectionTitle}>Local Businesses</h2>
      
      <div className={styles.filterContainer}>
        {categories.map((cat, idx) => (
          <button 
            key={idx}
            onClick={() => setActiveCategory(cat)}
            className={`${styles.filterBtn} ${activeCategory === cat ? styles.active : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filteredBusinesses.map((biz, idx) => (
          <div key={idx} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.bizName}>{biz.name}</h3>
              <Store size={20} className={styles.icon} />
            </div>
            
            <span className={styles.category}>{biz.category}</span>
            <p className={styles.desc}>{biz.desc}</p>
            
            <div className={styles.phone}>
              <Phone size={16} /> {biz.phone}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
