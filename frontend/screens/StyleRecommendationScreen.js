import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import api from '../services/api';

export default function StyleRecommendationScreen() {
  const [occasion, setOccasion] = useState('');
  const [weather, setWeather] = useState('');
  const [styleType, setStyleType] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const getRecommendation = async () => {
    if (!occasion || !weather || !styleType) {
      Alert.alert('Required', 'Please fill all fields.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/style/recommend', { occasion, weather, styleType });
      setRecommendation(res.data);
    } catch (err) {
      Alert.alert('Error', err.response?.data?.message || 'Failed to fetch recommendation.');
    }
    setLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>AI Stylist Generator</Text>
      
      <View style={styles.formCard}>
        <TextInput style={styles.input} placeholder="Occasion (e.g., Party, College)" value={occasion} onChangeText={setOccasion} />
        <TextInput style={styles.input} placeholder="Weather (e.g., Hot, Cold, Rainy)" value={weather} onChangeText={setWeather} />
        <TextInput style={styles.input} placeholder="Style Type (e.g., Streetwear, Minimal)" value={styleType} onChangeText={setStyleType} />
        
        <TouchableOpacity style={styles.button} onPress={getRecommendation} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Generating...' : 'Get Recommendation'}</Text>
        </TouchableOpacity>
      </View>

      {recommendation && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Outfit Match:</Text>
          <Text style={styles.outfitText}>{recommendation.suggestedOutfit}</Text>
          <Text style={styles.resultTitle}>Why it works:</Text>
          <Text style={styles.explanationText}>{recommendation.explanation}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#FAFAFA', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#C8A2C8', marginBottom: 20, textAlign: 'center' },
  formCard: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 20, elevation: 4, marginBottom: 20 },
  input: { backgroundColor: '#F9F9F9', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 16 },
  button: { backgroundColor: '#C8A2C8', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  resultCard: { backgroundColor: '#E6D6FF', padding: 20, borderRadius: 20, elevation: 3 },
  resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginTop: 10, marginBottom: 5 },
  outfitText: { fontSize: 16, color: '#333', marginBottom: 10, fontWeight: '500' },
  explanationText: { fontSize: 14, color: '#555', fontStyle: 'italic' },
});
