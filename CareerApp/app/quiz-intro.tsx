// app/quiz-intro.tsx
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Image, Animated } from 'react-native';
import { useRouter } from 'expo-router';

export default function QuizIntro() {
  const router = useRouter();
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 100,
      duration: 3000,
      useNativeDriver: false,
    }).start();

    setTimeout(() => router.push('/quiz'), 3000);
  }, [router, progressAnim]);

  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/images/career_gateway_logo_linkedin_style_v2.png')}
        style={styles.logo}
      />
      <Text style={styles.subtitle}>Analyzing your professional profile...</Text>
      <View style={styles.loadingBar}>
        <Animated.View style={[
          styles.loadingFill, 
          { width: progressAnim.interpolate({
            inputRange: [0, 100],
            outputRange: ['0%', '100%']
          }) }
        ]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  loadingBar: {
    width: 100,
    height: 3,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
  },
  loadingFill: {
    height: '100%',
    backgroundColor: '#0a66c2',
    borderRadius: 2,
  },
});