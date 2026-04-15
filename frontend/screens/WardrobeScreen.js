import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import api from '../services/api';

export default function WardrobeScreen() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('');
  const [color, setColor] = useState('');
  const [brand, setBrand] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchItems = async () => {
    try {
      const res = await api.get('/wardrobe/list');
      setItems(res.data);
    } catch (err) {
      console.log('Error fetching wardrobe items', err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItemItem = async () => {
    if (!category || !imageUrl) {
      Alert.alert('Error', 'Image URL and Category are required.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/wardrobe/upload', { category, color, brand, imageUrl });
      setCategory(''); setColor(''); setBrand(''); setImageUrl('');
      fetchItems();
    } catch (err) {
      Alert.alert('Error', err.response?.data?.message || 'Upload failed');
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Virtual Wardrobe</Text>

      <View style={styles.formCard}>
        <TextInput style={styles.input} placeholder="Image URL (e.g., https://img.jpg)" value={imageUrl} onChangeText={setImageUrl} />
        <TextInput style={styles.input} placeholder="Category (Tops, Bottoms)" value={category} onChangeText={setCategory} />
        <TextInput style={styles.input} placeholder="Color" value={color} onChangeText={setColor} />
        <TextInput style={styles.input} placeholder="Brand" value={brand} onChangeText={setBrand} />
        
        <TouchableOpacity style={styles.button} onPress={addItemItem} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Uploading...' : 'Add Item'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <Text style={styles.itemTitle}>{item.category} - {item.color}</Text>
            <Text style={styles.itemText}>Brand: {item.brand || 'N/A'}</Text>
            {/* Mocking the image URL if possible, otherwise just text */}
            <Text style={styles.itemUrl} numberOfLines={1}>{item.imageUrl}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#C8A2C8', marginBottom: 20, textAlign: 'center' },
  formCard: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 20, elevation: 4, marginBottom: 20 },
  input: { backgroundColor: '#F9F9F9', padding: 12, borderRadius: 10, marginBottom: 10, fontSize: 14 },
  button: { backgroundColor: '#E6D6FF', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#C8A2C8', fontSize: 16, fontWeight: 'bold' },
  itemCard: { backgroundColor: '#E6D6FF', padding: 15, borderRadius: 15, marginBottom: 15, elevation: 2 },
  itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  itemText: { fontSize: 14, color: '#555' },
  itemUrl: { fontSize: 12, color: '#888', marginTop: 5, fontStyle: 'italic' }
});
