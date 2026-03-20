import React, { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Login.module.css';
import axios from 'axios';

export default function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

try {
  const response = await axios.post("http://localhost:5000/users", {
    name,
    email,
    password
  });

  console.log(response.data);
  alert("User registered successfully");

  window.location.href = "/login";

} catch (error) {
  console.error(error);
  alert("Registration failed");
}

  };

  return (
    <> <Head> <title>Register | Kuchi Village</title> </Head>

      <main>
        <Navbar />

        <section className={styles.loginSection}>
          <div className={styles.loginContainer}>
            <div className={styles.iconBox}>K</div>

            <h2>User Registration</h2>

            <p className={styles.subtitle}>
              Create an account to submit required documents and track your applications.
            </p>

            <form className={styles.loginForm} onSubmit={handleRegister}>

              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Email Address or Mobile</label>
                <input
                  type="text"
                  placeholder="Enter your email or mobile"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className={styles.loginBtn}>
                Register Now
              </button>

              <p className={styles.signupText}>
                Already have an account? <a href="/login">Login here</a>
              </p>

            </form>
          </div>
        </section>

        <Footer />
      </main>
    </>

);
}