import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import styles from '../styles/Admin.module.css';

const TABS = {
  DASHBOARD: 'dashboard',
  COMPLAINTS: 'complaints',
  DOCUMENTS: 'documents',
  NOTICES: 'notices',
  EVENTS: 'events',
  CONTACTS: 'contacts',
  USERS: 'users'
};

export default function Admin() {
  const [activeTab, setActiveTab] = useState(TABS.DASHBOARD);

  const [documents, setDocuments] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [notices, setNotices] = useState([]);
  const [events, setEvents] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});

  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeDescription, setNoticeDescription] = useState('');
  const [eventTitle, setEventTitle] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [eventDate, setEventDate] = useState('');

  const fetchData = () => {
    axios.get('http://localhost:5000/stats').then((res) => setStats(res.data));
    axios.get('http://localhost:5000/users').then((res) => setUsers(res.data));
    axios.get('http://localhost:5000/documents').then((res) => setDocuments(res.data));
    axios.get('http://localhost:5000/complaints').then((res) => setComplaints(res.data));
    axios.get('http://localhost:5000/contact').then((res) => setContacts(res.data));
    axios.get('http://localhost:5000/notices').then((res) => setNotices(res.data));
    axios.get('http://localhost:5000/events').then((res) => setEvents(res.data));
  };

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
      window.location.href = '/login';
    } else {
      fetchData();
    }
  }, []);

  const refresh = () => {
    fetchData();
  };

  const updateDocumentStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/documents/${id}`, { status });
    refresh();
  };

  const updateComplaintStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/complaints/${id}`, { status });
    refresh();
  };

  const addNotice = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/notices', {
      title: noticeTitle,
      description: noticeDescription
    });
    setNoticeTitle('');
    setNoticeDescription('');
    refresh();
  };

  const deleteNotice = async (id) => {
    await axios.delete(`http://localhost:5000/notices/${id}`);
    refresh();
  };

  const addEvent = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/events', {
      title: eventTitle,
      description: eventDescription,
      event_date: eventDate
    });
    setEventTitle('');
    setEventDescription('');
    setEventDate('');
    refresh();
  };

  const deleteEvent = async (id) => {
    await axios.delete(`http://localhost:5000/events/${id}`);
    refresh();
  };

  const complaintStatusBadge = (status) => {
    const normalized = (status || 'OPEN').toUpperCase();
    const statusClass = {
      OPEN: styles.statusOpen,
      IN_PROGRESS: styles.statusInProgress,
      RESOLVED: styles.statusResolved,
      CLOSED: styles.statusClosed
    }[normalized] || styles.statusOpen;

    return (
      <span className={`${styles.statusBadge} ${statusClass}`}>{normalized}</span>
    );
  };

  const statsRows = useMemo(
    () => [
      { label: 'Users', value: stats.users ?? 0 },
      { label: 'Document Requests', value: stats.documents ?? 0 },
      { label: 'Complaints', value: stats.complaints ?? 0 },
      { label: 'Notices', value: stats.notices ?? 0 },
      { label: 'Events', value: stats.events ?? 0 }
    ],
    [stats]
  );

  return (
    <div>
      <Navbar />
      <div className={styles.adminLayout}>
        <aside className={styles.adminSidebar}>
          <div className={styles.sidebarTitle}>Admin Panel</div>

          <nav className={styles.sidebarNav}>
            <button
              className={`${styles.sidebarLink} ${activeTab === TABS.DASHBOARD ? styles.sidebarLinkActive : ''}`}
              onClick={() => setActiveTab(TABS.DASHBOARD)}
            >
              Dashboard
            </button>
            <button
              className={`${styles.sidebarLink} ${activeTab === TABS.COMPLAINTS ? styles.sidebarLinkActive : ''}`}
              onClick={() => setActiveTab(TABS.COMPLAINTS)}
            >
              Complaints
            </button>
            <button
              className={`${styles.sidebarLink} ${activeTab === TABS.DOCUMENTS ? styles.sidebarLinkActive : ''}`}
              onClick={() => setActiveTab(TABS.DOCUMENTS)}
            >
              Document Requests
            </button>
            <button
              className={`${styles.sidebarLink} ${activeTab === TABS.NOTICES ? styles.sidebarLinkActive : ''}`}
              onClick={() => setActiveTab(TABS.NOTICES)}
            >
              Notices
            </button>
            <button
              className={`${styles.sidebarLink} ${activeTab === TABS.EVENTS ? styles.sidebarLinkActive : ''}`}
              onClick={() => setActiveTab(TABS.EVENTS)}
            >
              Events
            </button>
            <button
              className={`${styles.sidebarLink} ${activeTab === TABS.CONTACTS ? styles.sidebarLinkActive : ''}`}
              onClick={() => setActiveTab(TABS.CONTACTS)}
            >
              Contacts
            </button>
            <button
              className={`${styles.sidebarLink} ${activeTab === TABS.USERS ? styles.sidebarLinkActive : ''}`}
              onClick={() => setActiveTab(TABS.USERS)}
            >
              Users
            </button>
          </nav>
        </aside>

        <main className={styles.adminMain}>
          {activeTab === TABS.DASHBOARD && (
            <section className={styles.adminSection}>
              <h2 className={styles.adminSectionTitle}>Dashboard</h2>
              <div className={styles.statsGrid}>
                {statsRows.map((stat) => (
                  <div key={stat.label} className={styles.statCard}>
                    <div className={styles.statTitle}>{stat.label}</div>
                    <div className={styles.statValue}>{stat.value}</div>
                  </div>
                ))}
              </div>
              <div className={styles.card}>
                <h3 className={styles.adminSectionTitle}>Quick Actions</h3>
                <p>
                  Use the sidebar to manage complaints, approve documents, post notices, create events, and review contact messages.
                </p>
              </div>
            </section>
          )}

          {activeTab === TABS.COMPLAINTS && (
            <section className={styles.adminSection}>
              <h2 className={styles.adminSectionTitle}>Complaints</h2>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Subject</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.map((c) => (
                      <tr key={c.id}>
                        <td>{c.id}</td>
                        <td>{c.name}</td>
                        <td>{c.subject}</td>
                        <td>{complaintStatusBadge(c.status)}</td>
                        <td>
                          <button
                            className={`${styles.btn} ${styles.btnPrimary}`}
                            onClick={() => updateComplaintStatus(c.id, 'IN_PROGRESS')}
                          >
                            In Progress
                          </button>
                          <button
                            className={`${styles.btn} ${styles.btnSecondary}`}
                            onClick={() => updateComplaintStatus(c.id, 'RESOLVED')}
                          >
                            Resolve
                          </button>
                          <button
                            className={`${styles.btn} ${styles.btnDanger}`}
                            onClick={() => updateComplaintStatus(c.id, 'CLOSED')}
                          >
                            Close
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === TABS.DOCUMENTS && (
            <section className={styles.adminSection}>
              <h2 className={styles.adminSectionTitle}>Document Requests</h2>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Document</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documents.map((doc) => (
                      <tr key={doc.id}>
                        <td>{doc.id}</td>
                        <td>{doc.name}</td>
                        <td>{doc.document_type}</td>
                        <td>{doc.status || 'Pending'}</td>
                        <td>
                          <button
                            className={`${styles.btn} ${styles.btnPrimary}`}
                            onClick={() => updateDocumentStatus(doc.id, 'Approved')}
                          >
                            Approve
                          </button>
                          <button
                            className={`${styles.btn} ${styles.btnDanger}`}
                            onClick={() => updateDocumentStatus(doc.id, 'Rejected')}
                          >
                            Reject
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === TABS.NOTICES && (
            <section className={styles.adminSection}>
              <h2 className={styles.adminSectionTitle}>Notices</h2>
              <div className={styles.card}>
                <h3 className={styles.adminSectionTitle}>Add New Notice</h3>
                <form onSubmit={addNotice} style={{ display: 'grid', gap: '1rem' }}>
                  <input
                    value={noticeTitle}
                    onChange={(e) => setNoticeTitle(e.target.value)}
                    placeholder="Notice title"
                    required
                    style={{ padding: '0.8rem 1rem', borderRadius: '10px', border: '1px solid #e5e7eb' }}
                  />
                  <textarea
                    value={noticeDescription}
                    onChange={(e) => setNoticeDescription(e.target.value)}
                    placeholder="Notice description"
                    required
                    style={{ padding: '0.8rem 1rem', borderRadius: '10px', border: '1px solid #e5e7eb', minHeight: '120px' }}
                  />
                  <button className={`${styles.btn} ${styles.btnSecondary}`} type="submit">
                    Publish Notice
                  </button>
                </form>
              </div>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {notices.map((n) => (
                      <tr key={n.id}>
                        <td>{n.id}</td>
                        <td>{n.title}</td>
                        <td>{n.description}</td>
                        <td>
                          <button
                            className={`${styles.btn} ${styles.btnDanger}`}
                            onClick={() => deleteNotice(n.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === TABS.EVENTS && (
            <section className={styles.adminSection}>
              <h2 className={styles.adminSectionTitle}>Events</h2>
              <div className={styles.card}>
                <h3 className={styles.adminSectionTitle}>Add New Event</h3>
                <form onSubmit={addEvent} style={{ display: 'grid', gap: '1rem' }}>
                  <input
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    placeholder="Event title"
                    required
                    style={{ padding: '0.8rem 1rem', borderRadius: '10px', border: '1px solid #e5e7eb' }}
                  />
                  <textarea
                    value={eventDescription}
                    onChange={(e) => setEventDescription(e.target.value)}
                    placeholder="Description"
                    required
                    style={{ padding: '0.8rem 1rem', borderRadius: '10px', border: '1px solid #e5e7eb', minHeight: '100px' }}
                  />
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    required
                    style={{ padding: '0.8rem 1rem', borderRadius: '10px', border: '1px solid #e5e7eb' }}
                  />
                  <button className={`${styles.btn} ${styles.btnSecondary}`} type="submit">
                    Add Event
                  </button>
                </form>
              </div>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((e) => (
                      <tr key={e.id}>
                        <td>{e.id}</td>
                        <td>{e.title}</td>
                        <td>{e.description}</td>
                        <td>{e.event_date}</td>
                        <td>
                          <button
                            className={`${styles.btn} ${styles.btnDanger}`}
                            onClick={() => deleteEvent(e.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === TABS.CONTACTS && (
            <section className={styles.adminSection}>
              <h2 className={styles.adminSectionTitle}>Contact Messages</h2>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((msg) => (
                      <tr key={msg.id}>
                        <td>{msg.id}</td>
                        <td>{msg.name}</td>
                        <td>{msg.email}</td>
                        <td>{msg.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === TABS.USERS && (
            <section className={styles.adminSection}>
              <h2 className={styles.adminSectionTitle}>Registered Users</h2>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
