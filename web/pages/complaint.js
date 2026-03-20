import React, { useState } from 'react';
import Head from 'next/head';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Complaint.module.css';

export default function Complaint() {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [complaint, setComplaint] = useState('');
  const [loading, setLoading] = useState(false);

  const submitComplaint = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await axios.post('http://localhost:5000/complaints', {
        user_id: 1,
        name,
        subject,
        complaint
      });

      alert('Complaint submitted successfully');
      setName('');
      setSubject('');
      setComplaint('');
    } catch (err) {
      console.error(err);
      alert('Unable to submit complaint right now. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Submit a Complaint | Kuchi Village</title>
        <meta name="description" content="Submit a complaint or feedback to Gram Panchayat Kuchi" />
      </Head>

      <main>
        <Navbar />

        <div className={styles.pageWrapper}>
          <header className={styles.pageHeader}>
            <h1 className={styles.pageTitle}>Submit a Complaint</h1>
            <p className={styles.pageSubtitle}>
              We’re here to listen. Share your concern and our team will follow up as soon as possible.
              Please be as detailed as possible so we can help quickly.
            </p>
          </header>

          <div className={styles.card}>
            <form onSubmit={submitComplaint}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Complaint subject"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="complaint">Complaint Details</label>
                <textarea
                  id="complaint"
                  value={complaint}
                  onChange={(e) => setComplaint(e.target.value)}
                  placeholder="Describe the issue or concern in detail"
                  required
                />
              </div>

              <button className={styles.submitBtn} type="submit" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Complaint'}
              </button>
            </form>

            <div className={styles.infoBox}>
              <strong>Need immediate assistance?</strong>
              <p>
                Call the Gram Panchayat office at <strong>+91 98765 43210</strong> or email{' '}
                <strong>info@kuchigp.gov.in</strong>.
              </p>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    </>
  );
}
