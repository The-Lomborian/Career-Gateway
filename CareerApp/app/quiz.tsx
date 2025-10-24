// app/quiz.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Quiz() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  
  const questions = [
    {
      question: "What is your current education level?",
      options: ["Matric passed", "Matric failed", "Matric rewriting", "TVET college", "University graduate", "No matric"]
    },
    {
      question: "What is your main goal?",
      options: ["Find a job", "Upgrade my marks", "Study further", "Short courses", "Career change", "Skills development"]
    },
    {
      question: "Which field interests you most?",
      options: ["Business", "Technology", "Healthcare", "Engineering", "Creative Arts", "Education", "Trades"]
    }
  ];

  const handleAnswer = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Question {currentQuestion + 1}/3</Text>
      <Text style={styles.question}>{questions[currentQuestion].question}</Text>
      
      {questions[currentQuestion].options.map((option, index) => (
        <TouchableOpacity key={index} style={styles.answerButton} onPress={handleAnswer}>
          <Text style={styles.answerText}>{option}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 10, color: '#666' },
  question: { fontSize: 22, fontWeight: '600', textAlign: 'center', marginBottom: 30, color: '#2563EB' },
  answerButton: { backgroundColor: '#f8fafc', padding: 15, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#e2e8f0' },
  answerText: { color: '#2563EB', textAlign: 'center', fontWeight: '500' }
});