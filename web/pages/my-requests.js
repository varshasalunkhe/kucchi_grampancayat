import { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/MyRequests.module.css';

export default function MyRequests() {
  const [documents, setDocuments] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const email = localStorage.getItem('userEmail');

    if (!email) {
      window.location.href = '/login';
      return;
    }

    setUserEmail(email);

    axios.get('http://localhost:5000/documents').then((res) => {
      const userDocs = res.data.filter((doc) => doc.email === email);
      setDocuments(userDocs);
    });

    axios.get('http://localhost:5000/complaints').then((res) => {
      // Complaints currently don't store email, so we show all complaints as a placeholder.
      // In future, store user email when submitting complaints and filter here.
      setComplaints(res.data);
    });
  }, []);

  const statusBadge = (status) => {
    const normalized = (status || 'Pending').toLowerCase();
    const base = styles.badge;
    const variant =
      normalized === 'approved'
        ? styles.approved
        : normalized === 'rejected'
        ? styles.rejected
        : styles.pending;

    return (
      <span className={`${base} ${variant}`}>
        {status || 'Pending'}
      </span>
    );
  };

  return (
    <>
      <Head>
        <title>My Requests | Kuchi Village</title>
      </Head>

      <main>
        <Navbar />

        <div className={styles.pageWrapper}>
          <header className={styles.header}>
            <h1 className={styles.title}>My Requests</h1>
            <p className={styles.subtitle}>
              Welcome, <strong>{userEmail}</strong>! Track your submitted requests and check their status below.
            </p>
          </header>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3>Document Requests</h3>
              <div className={styles.statValue}>{documents.length}</div>
            </div>
            <div className={styles.statCard}>
              <h3>Complaints Submitted</h3>
              <div className={styles.statValue}>{complaints.length}</div>
            </div>
          </div>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Document Requests</h2>
            {documents.length === 0 ? (
              <div className={styles.emptyState}>
                <strong>No document requests yet.</strong> Submit a request from the Documents page and check back here for updates.
              </div>
            ) : (
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Document</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documents.map((doc) => (
                      <tr key={doc.id}>
                        <td>{doc.document_type}</td>
                        <td>{statusBadge(doc.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Complaints</h2>
            {complaints.length === 0 ? (
              <div className={styles.emptyState}>
                <strong>No complaints submitted yet.</strong> Your complaints will appear here once submitted.
              </div>
            ) : (
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.map((c) => (
                      <tr key={c.id}>
                        <td>{c.subject}</td>
                        <td>{c.complaint}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        <Footer />
      </main>
    </>
  );
}
