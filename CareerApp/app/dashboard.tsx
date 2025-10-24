// app/dashboard.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { useRouter } from 'expo-router';

export default function Dashboard() {
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image 
          source={require('../assets/images/career_gateway_logo_linkedin_style_v2.png')}
          style={styles.logo}
        />
        <TouchableOpacity style={styles.homeButton}>
          <Text style={styles.homeText}>Home</Text>
        </TouchableOpacity>
        <View style={styles.rightButtons}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>💼</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => setShowDropdown(!showDropdown)}
          >
            <Text style={styles.iconText}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Dropdown Menu */}
      {showDropdown && (
        <View style={styles.dropdown}>
          <TouchableOpacity style={styles.dropdownItem}>
            <Text style={styles.dropdownText}>👤 Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dropdownItem}>
            <Text style={styles.dropdownText}>⭐ My Reviews</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dropdownItem}>
            <Text style={styles.dropdownText}>⚙️ Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dropdownItem}>
            <Text style={styles.dropdownText}>❓ Help</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dropdownItem}>
            <Text style={styles.dropdownText}>🔒 Private Centre</Text>
          </TouchableOpacity>
          <View style={styles.footer}>
            <TouchableOpacity style={styles.signOutButton}>
              <Text style={styles.signOutText}>🚪 Sign Out</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Content */}
      <ScrollView style={styles.feed}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="🔍 Search jobs, companies, keywords..."
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.headerTitle}>Jobs for you</Text>
          <Text style={styles.headerSubtitle}>Jobs based on your activity on Career Gateway</Text>
        </View>

        <View style={styles.jobCard}>
          <View style={styles.urgentBadge}>
            <Text style={styles.urgentText}>Urgently hiring</Text>
          </View>
          <Text style={styles.jobTitle}>Psychometrist</Text>
          <Text style={styles.company}>Genius Premium Tuition ⭐4.8</Text>
          <Text style={styles.location}>📍 Johannesburg North, Gauteng</Text>
          <View style={styles.jobDetails}>
            <Text style={styles.salary}>R24,000 - R35,000 a month</Text>
            <Text style={styles.jobType}>Full-time</Text>
          </View>
          <TouchableOpacity 
            style={styles.applyButton}
            onPress={() => router.push('/jobdetails')}
          >
            <Text style={styles.applyText}>Apply Now</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.jobCard}>
          <View style={styles.urgentBadge}>
            <Text style={styles.urgentText}>Urgently hiring</Text>
          </View>
          <Text style={styles.jobTitle}>Accounts Receivable Clerk</Text>
          <Text style={styles.company}>Flor Do Tejo Seafoods</Text>
          <Text style={styles.location}>📍 Centurion, Gauteng 0157</Text>
          <TouchableOpacity 
            style={styles.applyButton}
            onPress={() => router.push('/jobdetails')}
          >
            <Text style={styles.applyText}>Apply Now</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.jobCard}>
          <Text style={styles.jobTitle}>SALES GENERATOR/ PROMOTER PRETORIA CBD</Text>
          <Text style={styles.company}>Foot Gear SA | Pretoria, Gauteng</Text>
          <Text style={styles.applySite}>Apply on company site</Text>
          <Text style={styles.fullJobDesc}>Full job description</Text>
          <Text style={styles.jobDescription}>Do you have outstanding people skills, a competitive nature and a flair for business? If so, this opportunity might be the right fit for you.</Text>
          <TouchableOpacity 
            style={styles.companyApplyButton}
            onPress={() => router.push('/jobdetails')}
          >
            <Text style={styles.companyApplyText}>Apply on Company Site</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 15, 
    paddingTop: 50,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3
  },
  logo: { width: 40, height: 40, marginRight: 15 },
  homeButton: { paddingHorizontal: 15 },
  homeText: { fontSize: 16, fontWeight: '600', color: '#0a66c2' },
  rightButtons: { flexDirection: 'row', marginLeft: 'auto', gap: 15 },
  iconButton: { padding: 8 },
  iconText: { fontSize: 18 },
  dropdown: {
    position: 'absolute',
    top: 100,
    right: 15,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    zIndex: 1000,
    width: 220,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8
  },
  dropdownItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#f8f8f8' },
  dropdownText: { fontSize: 14, color: '#333', fontWeight: '500' },
  footer: { padding: 15, borderTopWidth: 1, borderTopColor: '#e0e0e0', backgroundColor: '#f8f8f8' },
  signOutButton: { padding: 12, backgroundColor: '#ff4444', borderRadius: 8 },
  signOutText: { textAlign: 'center', color: '#fff', fontWeight: '600' },
  feed: { flex: 1, padding: 16 },
  searchContainer: { marginBottom: 20 },
  searchInput: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2
  },
  sectionHeader: { marginBottom: 20 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#0a66c2', marginBottom: 5 },
  headerSubtitle: { fontSize: 14, color: '#666' },
  jobCard: { 
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 12, 
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3
  },
  urgentBadge: { 
    backgroundColor: '#fff0f0', 
    padding: 8, 
    borderRadius: 6, 
    alignSelf: 'flex-start',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ff4444'
  },
  urgentText: { fontSize: 12, fontWeight: 'bold', color: '#ff4444' },
  jobTitle: { fontSize: 18, fontWeight: 'bold', color: '#1a0dab', marginBottom: 8 },
  company: { fontSize: 14, color: '#666', marginBottom: 6, fontWeight: '500' },
  location: { fontSize: 13, color: '#888', marginBottom: 12 },
  jobDetails: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  salary: { fontSize: 14, color: '#0ca941', fontWeight: '500' },
  jobType: { fontSize: 13, color: '#666', backgroundColor: '#f0f0f0', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  applySite: { fontSize: 14, color: '#0a66c2', marginBottom: 10, fontWeight: '500' },
  fullJobDesc: { fontSize: 14, fontWeight: 'bold', color: '#000', marginBottom: 8 },
  jobDescription: { fontSize: 14, color: '#666', lineHeight: 20, marginBottom: 16 },
  applyButton: { 
    backgroundColor: '#0a66c2',
    padding: 16, 
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#0a66c2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6
  },
  applyText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold'
  },
  companyApplyButton: { 
    backgroundColor: '#059669',
    padding: 16, 
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6
  },
  companyApplyText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold'
  }
});