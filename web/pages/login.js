import React, { useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Login.module.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/login", { email, password });
      const user = res.data;
      
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('role', user.role);
      localStorage.setItem('userEmail', user.email);

      if (user.role === 'admin') {
        window.location.href = '/admin';
      } else {
        window.location.href = '/my-requests';
      }
    } catch (err) {
      alert("Invalid Credentials. Please try again.");
    }
  };

  return (
    <>
      <Head>
        <title>Login | Kuchi Village</title>
      </Head>
      
      <main>
        <Navbar />
        <section className={styles.loginSection}>
          <div className={styles.loginContainer}>
            <div className={styles.iconBox}>K</div>
            <h2>User Login</h2>
            <p className={styles.subtitle}>
              Login to submit required documents and track your applications.
            </p>
            
            <form className={styles.loginForm}>
              <div className={styles.formGroup}>
                <label>Email Address or Mobile</label>
                <input 
                  type="text" 
                  placeholder="Enter your email or mobile" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Password</label>
                <input 
                  type="password" 
                  placeholder="Enter your password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              
              <div className={styles.formOptions}>
                <label className={styles.remember}>
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#" className={styles.forgot}>Forgot Password?</a>
              </div>

              <button 
                type="button" 
                className={styles.loginBtn} 
                onClick={handleLogin}
              >
                Login to Account
              </button>
              
              <p className={styles.signupText}>
                Don't have an account? <a href="/register">Register here</a>
              </p>
            </form>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
