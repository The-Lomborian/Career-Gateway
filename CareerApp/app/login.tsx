// app/login.tsx
import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Login() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>
      
      <TextInput style={styles.input} placeholder="Email" />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry />
      
      <TouchableOpacity>
        <Text style={styles.forgotPassword}>Forgot Password?</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.signInButton} onPress={() => router.push('/dashboard')}>
        <Text style={styles.signInText}>Sign In</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.signUpButton} onPress={() => router.push('/signup')}>
        <Text style={styles.signUpText}>Create Account</Text>
      </TouchableOpacity>
      
      <Text style={styles.or}>OR</Text>
      
      <TouchableOpacity style={styles.googleButton} onPress={() => router.push('/dashboard')}>
        <Text style={styles.socialText}>Sign in with Google</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 15, borderRadius: 8, marginBottom: 15 },
  forgotPassword: { color: '#2563EB', textAlign: 'right', marginBottom: 20 },
  signInButton: { backgroundColor: '#2563EB', padding: 15, borderRadius: 8, marginBottom: 10 },
  signInText: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
  signUpButton: { borderWidth: 1, borderColor: '#2563EB', padding: 15, borderRadius: 8, marginBottom: 20 },
  signUpText: { color: '#2563EB', textAlign: 'center', fontWeight: 'bold' },
  or: { textAlign: 'center', marginBottom: 20, color: '#666' },
  googleButton: { backgroundColor: '#DB4437', padding: 15, borderRadius: 8 },
  socialText: { color: 'white', textAlign: 'center', fontWeight: 'bold' }
});