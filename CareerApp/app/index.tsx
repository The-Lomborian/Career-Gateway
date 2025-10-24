import React, { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => router.push('/login'), 5000);
  }, [router]);

  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/images/career_gateway_logo_linkedin_style_v2.png')}
        style={styles.logo}
      />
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
    width: 120,
    height: 120,
  },
});