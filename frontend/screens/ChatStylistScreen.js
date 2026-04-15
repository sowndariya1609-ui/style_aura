import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import api from '../services/api';

export default function ChatStylistScreen() {
  const [messages, setMessages] = useState([
    { id: '1', text: "Welcome to Style Aura! I'm your AI personal stylist. How can I help you dress today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now().toString(), text: input, sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/chat', { message: userMsg.text });
      const aiMsg = { id: (Date.now() + 1).toString(), text: res.data.aiResponse, sender: 'ai' };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const errorMsg = { id: (Date.now() + 1).toString(), text: "Sorry, I'm having trouble connecting right now.", sender: 'ai' };
      setMessages((prev) => [...prev, errorMsg]);
    }
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={[styles.messageBubble, item.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
            <Text style={[styles.messageText, item.sender === 'user' ? styles.userText : styles.aiText]}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ask a fashion question..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage} disabled={loading}>
          <Text style={styles.sendButtonText}>{loading ? '...' : 'Send'}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA', padding: 15 },
  messageBubble: { padding: 15, borderRadius: 20, marginBottom: 15, maxWidth: '80%' },
  userBubble: { backgroundColor: '#C8A2C8', alignSelf: 'flex-end', borderBottomRightRadius: 5 },
  aiBubble: { backgroundColor: '#E6D6FF', alignSelf: 'flex-start', borderBottomLeftRadius: 5 },
  messageText: { fontSize: 16 },
  userText: { color: '#FFFFFF' },
  aiText: { color: '#333' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 10, borderRadius: 30, elevation: 5 },
  input: { flex: 1, paddingLeft: 15, fontSize: 16 },
  sendButton: { backgroundColor: '#C8A2C8', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 25 },
  sendButtonText: { color: '#FFFFFF', fontWeight: 'bold' }
});
