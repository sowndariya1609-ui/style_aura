import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await api.post('/auth/login', { email, password });
      await AsyncStorage.setItem('userToken', res.data.token);
      await AsyncStorage.setItem('userInfo', JSON.stringify(res.data));
      // App.js should use a context or state management to re-render.
      // For simplicity, we navigate or require a reload/context update. 
      // To simulate App.js re-evaluation, we can just replace to Main if it was in the same stack.
      // Since it's conditional in App.js based on state, we should ideally use Context.
      // For this app, let's just use navigation.replace if it works, or we can prompt to restart app.
      navigation.replace('Main');
    } catch (err) {
      Alert.alert('Login Failed', err.response?.data?.message || 'Error occurred');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Style Aura</Text>
      <Text style={styles.subtitle}>Your Personal AI Stylist</Text>
      
      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('Register')}>
          <Text style={styles.linkText}>Don't have an account? Sign up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E6D6FF', justifyContent: 'center', padding: 20 },
  logo: { fontSize: 36, fontWeight: 'bold', color: '#C8A2C8', textAlign: 'center', marginBottom: 10 },
  subtitle: { fontSize: 18, color: '#333', textAlign: 'center', marginBottom: 30 },
  card: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  input: { backgroundColor: '#F9F9F9', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 16 },
  button: { backgroundColor: '#C8A2C8', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  linkButton: { marginTop: 15, alignItems: 'center' },
  linkText: { color: '#C8A2C8', fontSize: 16 }
});
