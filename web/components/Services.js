import React from 'react';
import styles from './Services.module.css';

const services = [
  { icon: '📝', title: 'दाखले व नोंदी', desc: 'जन्म-मृत्यु नोंद, रहिवाशी दाखला, कुटुंब नोंद' },
  { icon: '💰', title: 'कर व पावत्या', desc: 'घरपट्टी / पाणीपट्टी माहिती व डिजिटल पावत्या' },
  { icon: '📢', title: 'तक्रार निवारण', desc: 'नागरिक तक्रार नोंदणी व तक्रार स्थिती ट्रॅकिंग' },
  { icon: '🏛️', title: 'शासकीय योजना', desc: 'शासकीय योजना माहिती व लाभार्थी ट्रॅकिंग' },
  { icon: '📱', title: 'नोटिस बोर्ड', desc: 'ग्रामपंचायत नोटीस, ग्रामसभा माहिती WhatsApp/SMS द्वारे' },
  { icon: '📊', title: 'पारदर्शकता', desc: 'ग्रामपंचायतीचा खर्च व विकास कामांची माहिती' }
];

export default function Services() {
  return (
    <section className={styles.servicesSection} id="services">
      <div className={styles.header}>
        <h2>डिजिटल <span className={styles.highlight}>ग्रामपंचायत सेवा</span></h2>
        <p>सर्व शासकीय आणि स्थानिक कामे आता एकाच ठिकाणी, सुरक्षित आणि जलद.</p>
      </div>
      
      <div className={styles.grid}>
        {services.map((service, index) => (
          <div key={index} className={`${styles.card} glass-panel`}>
            <div className={styles.icon}>{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <button className={styles.cardBtn}>पुढे जा →</button>
          </div>
        ))}
      </div>
    </section>
  );
}
