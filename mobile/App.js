import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, FlatList } from 'react-native';
import axios from 'axios';

const services = [
  { id: 1, title: 'दाखले व नोंदी', icon: '📋', subtitle: 'जन्म-मृत्यु, रहिवाशी' },
  { id: 2, title: 'कर व पावत्या', icon: '💳', subtitle: 'घरपट्टी, पाणीपट्टी' },
  { id: 3, title: 'तक्रार निवारण', icon: '📢', subtitle: 'तक्रार नोंदणी' },
  { id: 4, title: 'शासकीय योजना', icon: '🏛️', subtitle: 'लाभार्थी ट्रॅकिंग' },
  { id: 5, title: 'नोटिस बोर्ड', icon: '📌', subtitle: 'ग्रामसभा माहिती' },
  { id: 6, title: 'पारदर्शकता', icon: '📊', subtitle: 'विकास कामे' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    axios.get("http://192.168.31.49:5000/notices")
      .then(res => {
        setNotices(res.data);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>कुची ग्रामपंचायत</Text>
          <Text style={styles.headerSubtitle}>डिजिटल सेवा पोर्टल</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn}>
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content Area */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {activeTab === 'Home' && (
          <>
            {/* Banner */}
            <View style={styles.heroCard}>
              <Text style={styles.heroBadge}>✨ नवीन सेवा</Text>
              <Text style={styles.heroTitle}>आपले सरकार,{'\n'}आपल्या दारी</Text>
              <TouchableOpacity style={styles.heroAction}>
                <Text style={styles.heroActionText}>ऑनलाईन कर भरा</Text>
              </TouchableOpacity>
            </View>

            {/* Section Heading */}
            <Text style={styles.sectionTitle}>ई-ग्रामपंचायत सुविधा</Text>
            
            {/* Services Grid */}
            <View style={styles.grid}>
              {services.map((svc) => (
                <TouchableOpacity key={svc.id} style={styles.card}>
                  <View style={styles.cardIconBox}>
                    <Text style={styles.cardIcon}>{svc.icon}</Text>
                  </View>
                  <Text style={styles.cardTitle}>{svc.title}</Text>
                  <Text style={styles.cardSubtitle}>{svc.subtitle}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {activeTab === 'Alerts' && (
          <View style={{padding:20}}>
            <Text style={{fontSize:24, color: '#F8FAFC', marginBottom: 20}}>Village Notices</Text>
            <FlatList
              data={notices}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({item}) => (
                <View style={{marginTop:20, backgroundColor: '#1E293B', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#334155'}}>
                  <Text style={{color: '#F8FAFC', fontSize: 16, fontWeight: 'bold'}}>{item.title}</Text>
                  <Text style={{color: '#94A3B8', marginTop: 5}}>{item.description}</Text>
                </View>
              )}
            />
          </View>
        )}

        {activeTab === 'Services' && (
          <>
            {/* Section Heading */}
            <Text style={styles.sectionTitle}>ई-ग्रामपंचायत सुविधा</Text>
            
            {/* Services Grid */}
            <View style={styles.grid}>
              {services.map((svc) => (
                <TouchableOpacity key={svc.id} style={styles.card}>
                  <View style={styles.cardIconBox}>
                    <Text style={styles.cardIcon}>{svc.icon}</Text>
                  </View>
                  <Text style={styles.cardTitle}>{svc.title}</Text>
                  <Text style={styles.cardSubtitle}>{svc.subtitle}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
        
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Home')}>
          <Text style={[styles.navIcon, activeTab === 'Home' && styles.activeIcon]}>🏠</Text>
          <Text style={[styles.navText, activeTab === 'Home' && styles.activeText]}>होम</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Services')}>
          <Text style={[styles.navIcon, activeTab === 'Services' && styles.activeIcon]}>📄</Text>
          <Text style={[styles.navText, activeTab === 'Services' && styles.activeText]}>सेवा</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Alerts')}>
          <Text style={[styles.navIcon, activeTab === 'Alerts' && styles.activeIcon]}>🔔</Text>
          <Text style={[styles.navText, activeTab === 'Alerts' && styles.activeText]}>सूचना</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#1E293B',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  headerTitle: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  profileBtn: {
    backgroundColor: '#334155',
    padding: 10,
    borderRadius: 50,
  },
  profileIcon: {
    fontSize: 18,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  heroCard: {
    backgroundColor: '#4F46E5',
    borderRadius: 20,
    padding: 24,
    marginBottom: 30,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  heroBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: '#FFF',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 15,
    overflow: 'hidden',
  },
  heroTitle: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  heroAction: {
    backgroundColor: '#FFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },
  heroActionText: {
    color: '#4F46E5',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionTitle: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#1E293B',
    width: '48%',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardIconBox: {
    backgroundColor: '#334155',
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  cardIcon: {
    fontSize: 20,
  },
  cardTitle: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardSubtitle: {
    color: '#94A3B8',
    fontSize: 11,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1E293B',
    paddingVertical: 15,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 22,
    color: '#94A3B8',
    marginBottom: 5,
  },
  navText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: 'bold',
  },
  activeIcon: {
    color: '#4F46E5',
  },
  activeText: {
    color: '#4F46E5',
  }
});
