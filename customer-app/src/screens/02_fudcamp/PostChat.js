// src/screens/02_fudcamp/PostChat.js [PART 1 OF 2]
import React, { useState, useRef } from 'react';
import propTypes from 'prop-types';
import { StyleSheet, Text, View, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore';
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';

const MOCK_MESSAGES = [
  { chat_id: 'm1', sender_username: '@Foodie_Kibaha', message_text: 'The chili level rating inside the flavor matrix is accurate, perfectly balanced.', created_at: Date.now() - 1800000 },
  { chat_id: 'm2', sender_username: '@Dar_Gourmet', message_text: 'Does this vendor cook via wood-fire charcoal? The savory telemetry is distinct.', created_at: Date.now() - 900000 }
];

export default function PostChat({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { currentTheme } = useThemeStore();
  const { language } = useApp();

  const [messageStream, setMessageStream] = useState(MOCK_MESSAGES);
  const [typedMessage, setTypedMessage] = useState('');
  const flatListRef = useRef(null);

  const lang = language === 'sw' ? 'sw' : 'en';

  const dispatchOutgoingMessagePayload = () => {
    if (typedMessage.trim().length === 0) return;

    const formattedMessagePayload = {
      chat_id: Math.random().toString(36).substring(7),
      sender_username: '@ActiveUser', // Automatically references user claimed handle
      message_text: typedMessage.substring(0, 250), // Hard capped at 250 character limitations
      created_at: Date.now()
    };

    setMessageStream((current) => [...current, formattedMessagePayload]);
    setTypedMessage('');

    // Smooth execution snap pushes view block to latest row entry point
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };
// src/screens/02_fudcamp/PostChat.js [PART 2 OF 2]
  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: currentTheme.background, paddingTop: insets.top }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      {/* Header Context Bar displaying hard structural deletion notifications */}
      <View style={[styles.headerTitleBar, { borderBottomColor: currentTheme.border }]}>
        <TouchableOpacity style={styles.backButtonCell} onPress={() => navigation.goBack()}>
          <CustomIcon name="close" size={20} color={currentTheme.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleContent}>
          <Text style={[styles.headerTitleString, { color: currentTheme.text }]}>LIVE DISAPPEARING LOG</Text>
          <Text style={[styles.headerWipeSubtext, { color: '#D62246' }]}>
            {lang === 'en' ? 'HARD WIPE ACTIVE AT POST EXPIRATION' : 'FUTWA KABISA BAADA YA MASAA 24'}
          </Text>
        </View>
        <View style={styles.backButtonCell} />
      </View>

      {/* Main Messaging Conversation Stream */}
      <FlatList
        ref={flatListRef}
        data={messageStream}
        keyExtractor={(item) => item.chat_id}
        contentContainerStyle={styles.messageScrollPadding}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        renderItem={({ item }) => (
          <View style={[styles.chatBubbleContainer, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}>
            <View style={styles.bubbleHeaderRow}>
              <Text style={[styles.bubbleSenderText, { color: currentTheme.primary }]}>{item.sender_username}</Text>
              <Text style={[styles.bubbleTimeText, { color: currentTheme.muted }]}>
                {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </View>
            <Text style={[styles.bubbleMessageContent, { color: currentTheme.text }]}>{item.message_text}</Text>
          </View>
        )}
      />

      {/* Fixed Bottom Horizontal Entry Input Bar */}
      <View style={[styles.inputDockRow, { borderTopColor: currentTheme.border, backgroundColor: currentTheme.surface, paddingBottom: Math.max(insets.bottom, 12) }]}>
        <TextInput 
          style={[styles.textInputBox, { color: currentTheme.text, backgroundColor: currentTheme.background, borderColor: currentTheme.border }]}
          placeholder={lang === 'en' ? 'Type a temporary message (250 char cap)...' : 'Andika ujumbe wa muda...'}
          placeholderTextColor={currentTheme.muted}
          maxLength={250}
          value={typedMessage}
          onChangeText={setTypedMessage}
        />
        <TouchableOpacity 
          style={[styles.sendButtonCapsule, { backgroundColor: currentTheme.primary }]}
          activeOpacity={0.8}
          onPress={dispatchOutgoingMessagePayload}
        >
          <CustomIcon name="plus" size={16} color={currentTheme.background} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

PostChat.propTypes = {
  route: propTypes.shape({
    params: propTypes.shape({
      postId: propTypes.string,
    }),
  }),
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired,
    navigate: propTypes.func,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerTitleBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 56, paddingHorizontal: 16, borderBottomWidth: 1 },
  backButtonCell: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitleContent: { alignItems: 'center' },
  headerTitleString: { fontSize: 13, fontWeight: '800', letterSpacing: 0.5 },
  headerWipeSubtext: { fontSize: 9, fontWeight: '700', letterSpacing: 0.5, marginTop: 2 },
  messageScrollPadding: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24 },
  chatBubbleContainer: { padding: 12, borderRadius: 16, borderWidth: 1, marginBottom: 12, width: '100%' },
  bubbleHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  bubbleSenderText: { fontSize: 12, fontWeight: '700' },
  bubbleTimeText: { fontSize: 10, fontWeight: '600' },
  bubbleMessageContent: { fontSize: 14, lineHeight: 20 },
  inputDockRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1 },
  textInputBox: { flex: 1, height: 40, borderRadius: 20, borderWidth: 1, paddingHorizontal: 16, fontSize: 14, marginRight: 10 },
  sendButtonCapsule: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' }
});
