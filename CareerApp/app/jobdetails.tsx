
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function JobDetails() {
  return (
    <View style={styles.container}>
      <View style={styles.spacer} />
      <ScrollView style={styles.content}>
        
        <View style={styles.header}>
          <Text style={styles.jobTitle}>Psychometrist</Text>
          <Text style={styles.company}>Genius Premium Tuition</Text>
          <Text style={styles.location}>Johannesburg North, Gauteng</Text>
          <Text style={styles.salary}>R24,000 - R35,000 per month</Text>
        </View>

        <View style={styles.divider} />

        
        <Text style={styles.sectionTitle}>Job Details</Text>

        <View style={styles.detailSection}>
          <Text style={styles.detailLabel}>Salary</Text>
          <Text style={styles.detailValue}>R24,000 - R35,000 per month</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.detailLabel}>Employment Type</Text>
          <View style={styles.chipContainer}>
            <Text style={styles.chip}>Permanent</Text>
            <Text style={styles.chip}>Full-time</Text>
          </View>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.detailLabel}>Location</Text>
          <Text style={styles.detailValue}>Johannesburg North, Gauteng</Text>
        </View>

        <View style={styles.divider} />

       
        <Text style={styles.sectionTitle}>Job Description</Text>
        <Text style={styles.description}>
          This full-time, on-site role is perfect for psychology graduates. You will be responsible for conducting psychological assessments, interpreting test results, and providing detailed reports.
        </Text>

        <Text style={styles.sectionTitle}>Responsibilities</Text>
        <Text style={styles.description}>
          • Conduct psychological assessments and tests{'\n'}
          • Interpret and analyze test results{'\n'}
          • Prepare detailed assessment reports{'\n'}
          • Provide feedback to clients and stakeholders{'\n'}
          • Maintain confidential client records
        </Text>

        <Text style={styles.sectionTitle}>Requirements</Text>
        <Text style={styles.description}>
          • Bachelor&apos;s degree in Psychology{'\n'}
          • Registered with HPCSA{'\n'}
          • 1-2 years experience preferred{'\n'}
          • Strong analytical skills{'\n'}
          • Excellent communication skills
        </Text>

        <TouchableOpacity style={styles.finalApplyButton}>
          <Text style={styles.finalApplyText}>Apply for Position</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  spacer: { height: 80 },
  content: { flex: 1, padding: 20 },
  header: { marginBottom: 20 },
  jobTitle: { fontSize: 22, fontWeight: '600', color: '#000000', marginBottom: 4 },
  company: { fontSize: 16, color: '#666666', marginBottom: 2, fontWeight: '500' },
  location: { fontSize: 14, color: '#888888', marginBottom: 8 },
  salary: { fontSize: 16, color: '#0ca941', fontWeight: '500' },
  divider: { height: 1, backgroundColor: '#e0e0e0', marginVertical: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#000000', marginBottom: 12, marginTop: 8 },
  detailSection: { marginBottom: 16 },
  detailLabel: { fontSize: 14, fontWeight: '500', color: '#666666', marginBottom: 4 },
  detailValue: { fontSize: 14, color: '#000000' },
  chipContainer: { flexDirection: 'row', gap: 8, marginTop: 4 },
  chip: { 
    backgroundColor: '#f0f0f0', 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 12,
    fontSize: 12,
    color: '#666666',
    fontWeight: '500'
  },
  description: { fontSize: 14, color: '#444444', lineHeight: 20, marginBottom: 20 },
  finalApplyButton: { 
    backgroundColor: '#0a66c2',
    padding: 16,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
    width: '100%'
  },
  finalApplyText: { color: '#ffffff', fontSize: 16, fontWeight: '600' }
});