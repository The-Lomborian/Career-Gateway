// app/signup.tsx
import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function SignUp() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      
      <TextInput style={styles.input} placeholder="Full Name" />
      <TextInput style={styles.input} placeholder="Email" />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry />
      
      <TouchableOpacity style={styles.signUpButton} onPress={() => router.push('/quiz-intro')}>
        <Text style={styles.signUpText}>Create Account</Text>
      </TouchableOpacity>
      
      <Text style={styles.or}>OR</Text>
      
      <TouchableOpacity style={styles.googleButton} onPress={() => router.push('/quiz-intro')}>
        <Text style={styles.socialText}>Sign up with Google</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 15, borderRadius: 8, marginBottom: 15 },
  signUpButton: { backgroundColor: '#2563EB', padding: 15, borderRadius: 8, marginBottom: 20 },
  signUpText: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
  or: { textAlign: 'center', marginBottom: 20, color: '#666' },
  googleButton: { backgroundColor: '#DB4437', padding: 15, borderRadius: 8 },
  socialText: { color: 'white', textAlign: 'center', fontWeight: 'bold' }
});