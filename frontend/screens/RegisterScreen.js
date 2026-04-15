import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export default function RegisterScreen({ navigation }) {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', gender: '', age: '', bodyType: '', stylePreference: ''
  });

  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleRegister = async () => {
    try {
      const res = await api.post('/auth/register', formData);
      await AsyncStorage.setItem('userToken', res.data.token);
      await AsyncStorage.setItem('userInfo', JSON.stringify(res.data));
      navigation.replace('Main');
    } catch (err) {
      Alert.alert('Registration Failed', err.response?.data?.message || 'Error occurred');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>Style Aura</Text>
      
      <View style={styles.card}>
        <TextInput style={styles.input} placeholder="Name" value={formData.name} onChangeText={(v) => handleChange('name', v)} />
        <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" autoCapitalize="none" value={formData.email} onChangeText={(v) => handleChange('email', v)} />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry value={formData.password} onChangeText={(v) => handleChange('password', v)} />
        <TextInput style={styles.input} placeholder="Gender" value={formData.gender} onChangeText={(v) => handleChange('gender', v)} />
        <TextInput style={styles.input} placeholder="Age" keyboardType="numeric" value={formData.age} onChangeText={(v) => handleChange('age', v)} />
        <TextInput style={styles.input} placeholder="Body Type (e.g., Athletic, Slim)" value={formData.bodyType} onChangeText={(v) => handleChange('bodyType', v)} />
        <TextInput style={styles.input} placeholder="Style Preference (e.g., Minimal, Streetwear)" value={formData.stylePreference} onChangeText={(v) => handleChange('stylePreference', v)} />
        
        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.linkText}>Already have an account? Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#E6D6FF', justifyContent: 'center', padding: 20 },
  logo: { fontSize: 28, fontWeight: 'bold', color: '#C8A2C8', textAlign: 'center', marginBottom: 20 },
  card: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  input: { backgroundColor: '#F9F9F9', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 16 },
  button: { backgroundColor: '#C8A2C8', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  linkButton: { marginTop: 15, alignItems: 'center' },
  linkText: { color: '#C8A2C8', fontSize: 16 }
});
