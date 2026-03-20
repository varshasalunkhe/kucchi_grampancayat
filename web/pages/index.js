import React from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Panchayat from '../components/Panchayat';
import History from '../components/History';
import Notices from '../components/Notices';
import Events from '../components/Events';
import LocalBusinesses from '../components/LocalBusinesses';
import ScrollingAnnouncement from '../components/ScrollingAnnouncement';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Home | Kuchi Village</title>
        <meta name="description" content="Official website of Gram Panchayat Kuchi" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <main>
        <Navbar />
        <ScrollingAnnouncement />
        <Hero />
        <Panchayat />
        <History />
        <Notices />
        <Events />
        <LocalBusinesses />
        <Footer />
      </main>
    </>
  );
}
