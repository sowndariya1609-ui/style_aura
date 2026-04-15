import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      const data = await AsyncStorage.getItem('userInfo');
      if (data) {
        setUserName(JSON.parse(data).name);
      }
    };
    fetchUser();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.greeting}>Hello, {userName}!</Text>
      <Text style={styles.subtext}>What are you wearing today?</Text>
      
      <View style={styles.cardContainer}>
        <TouchableOpacity style={styles.mainCard} onPress={() => navigation.navigate('StyleRecommendation')}>
          <Text style={styles.cardTitle}>Get Style Recommendation 👗</Text>
          <Text style={styles.cardDesc}>AI-powered suggestions based on occasion, weather & style.</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryCard} onPress={() => navigation.navigate('Wardrobe')}>
          <Text style={styles.cardTitle}>Upload Your Outfit 👕</Text>
          <Text style={styles.cardDesc}>Add to your virtual wardrobe.</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weather-based Suggestion</Text>
        <View style={styles.infoCard}>
          <Text style={{ fontSize: 16, color: '#555' }}>It's sunny today! ☀️ Pair a bright t-shirt with sunglasses.</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Trending Styles</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {['Minimal', 'Streetwear', 'Formal', 'Sporty'].map((style, i) => (
            <View key={i} style={styles.trendCard}>
              <Text style={styles.trendText}>{style}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#FAFAFA', padding: 20 },
  greeting: { fontSize: 26, fontWeight: 'bold', color: '#C8A2C8', marginTop: 10 },
  subtext: { fontSize: 16, color: '#888', marginBottom: 20 },
  cardContainer: { marginBottom: 20 },
  mainCard: { backgroundColor: '#E6D6FF', padding: 20, borderRadius: 20, marginBottom: 15, elevation: 4 },
  secondaryCard: { backgroundColor: '#FFFFFF', borderWidth: 2, borderColor: '#C8A2C8', padding: 20, borderRadius: 20, elevation: 2 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  cardDesc: { fontSize: 14, color: '#666' },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  infoCard: { backgroundColor: '#FFFFFF', padding: 15, borderRadius: 15, elevation: 2 },
  horizontalScroll: { flexDirection: 'row' },
  trendCard: { backgroundColor: '#C8A2C8', padding: 15, borderRadius: 15, marginRight: 15, width: 120, alignItems: 'center' },
  trendText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 }
});
