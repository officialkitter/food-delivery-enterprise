import React, { useContext, useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { THEMES } from './theme';

export default function DmRoom({ route, navigation }) {
  const { activeTheme } = useContext(AppContext);
  const theme = THEMES[activeTheme?.tier_level] || THEMES.BASIC;
  const { username } = route.params;
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    // Mimics real-time cascade deletion listener loops
    const initialMessages = [
      { id: '101', text: 'Did you trace the delivery timestamp?', sender: 'them', timestamp: Date.now() - 600000 },
      { id: '102', text: 'Confirmed, system dropping in 2 hours.', sender: 'me', timestamp: Date.now() },
    ];
    setMessages(initialMessages);
  }, []);

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'me',
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, newMessage]);
    setInputText('');
  };

  const renderItem = ({ item }) => {
    const isMe = item.sender === 'me';
    return (
      <View style={[styles.messageWrapper, isMe ? styles.myWrapper : styles.theirWrapper]}>
        <View style={[
          styles.bubble, 
          isMe 
            ? { backgroundColor: theme.accent, borderBottomRightRadius: 4 }
            : { backgroundColor: theme.cardBackground, borderColor: theme.border, borderWidth: 1, borderBottomLeftRadius: 4 }
        ]}>
          <Text style={[styles.messageText, { color: isMe ? '#FFFFFF' : theme.text }]}>{item.text}</Text>
        </View>
        <Text style={[styles.timeLabel, { color: theme.subText }]}>Expires in 23h</Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <View style={[styles.headerActions, { borderColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.navigate('MuteUser', { username })}>
          <Text style={{ color: theme.accent, fontWeight: '600' }}>Mute Preferences</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('UserBlock', { username })}>
          <Text style={{ color: '#E50914', fontWeight: '600' }}>Block User</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />

      <View style={[styles.inputRow, { backgroundColor: theme.cardBackground, borderTopColor: theme.border }]}>
        <TouchableOpacity 
          style={[styles.mediaButton, { backgroundColor: theme.glow }]}
          onPress={() => navigation.navigate('DmMedia')}
        >
          <Text style={{ color: theme.accent, fontWeight: '700' }}>+</Text>
        </TouchableOpacity>
        <TextInput
          style={[styles.input, { color: theme.text, borderColor: theme.border }]}
          placeholder="Type secure message..."
          placeholderTextColor={theme.subText}
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity style={[styles.sendButton, { backgroundColor: theme.accent }]} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerActions: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1 },
  listContent: { padding: 16 },
  messageWrapper: { marginBottom: 16, maxWidth: '80%' },
  myWrapper: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  theirWrapper: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  bubble: { padding: 12, borderRadius: 16 },
  messageText: { fontSize: 15 },
  timeLabel: { fontSize: 10, marginTop: 4, uppercase: true },
  inputRow: { flexDirection: 'row', padding: 12, alignItems: 'center', borderTopWidth: 1 },
  mediaButton: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  input: { flex: 1, height: 40, borderWidth: 1, borderRadius: 20, paddingHorizontal: 16, marginRight: 8, fontSize: 14 },
  sendButton: { paddingHorizontal: 16, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  sendButtonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
});
