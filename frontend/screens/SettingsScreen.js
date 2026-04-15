import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen({ navigation }) {
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const data = await AsyncStorage.getItem('userInfo');
      if (data) setUserInfo(JSON.parse(data));
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userInfo');
    // Using replace fallback or reset logic if context missing
    // Since App.js uses state for Login/Main we need to handle this properly,
    // For now we assume a restart or navigate works, React Navigation supports navigate to Login
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Profile Settings</Text>
        {userInfo && (
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>Name: <Text style={styles.bold}>{userInfo.name}</Text></Text>
            <Text style={styles.infoText}>Email: <Text style={styles.bold}>{userInfo.email}</Text></Text>
            <Text style={styles.infoText}>Style: <Text style={styles.bold}>{userInfo.stylePreference}</Text></Text>
          </View>
        )}

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E6D6FF', padding: 20 },
  card: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 20, marginTop: 20, elevation: 5 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#C8A2C8', marginBottom: 20 },
  infoBox: { marginBottom: 30 },
  infoText: { fontSize: 16, marginBottom: 10, color: '#333' },
  bold: { fontWeight: 'bold' },
  button: { backgroundColor: '#C8A2C8', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 15 },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  logoutButton: { backgroundColor: '#F9F9F9', borderWidth: 1, borderColor: '#C8A2C8' },
  logoutText: { color: '#C8A2C8', fontSize: 18, fontWeight: 'bold' }
});
