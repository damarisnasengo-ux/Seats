import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, ROLE_COLORS, MOCK_USERS } from '../constants';
import { getConversation, sendMessage } from '../services/store';

export default function ChatScreen({ user }) {
  const [contactId, setContactId] = useState(null);
  const [messages,  setMessages]  = useState([]);
  const [input,     setInput]     = useState('');
  const scrollRef = useRef(null);

  const contacts = MOCK_USERS.filter(u => u.id !== user.id);
  const contact  = contacts.find(c => c.id === contactId);

  useEffect(() => {
    if (!contactId) return;
    setMessages(getConversation(user.id, contactId));
  }, [contactId]);

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages]);

  function send() {
    if (!input.trim() || !contactId) return;
    const msg = sendMessage({
      senderId:   user.id,
      receiverId: contactId,
      text:       input.trim(),
      timestamp:  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setMessages(prev => [...prev, msg]);
    setInput('');
    // Auto-reply
    setTimeout(() => {
      const reply = sendMessage({
        senderId:   contactId,
        receiverId: user.id,
        text:       "Understood. I'll get back to you shortly.",
        timestamp:  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      setMessages(prev => [...prev, reply]);
    }, 1400);
  }

  if (!contactId) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.contactListWrapper}>
          <Text style={styles.pageTitle}>Messages</Text>
          <Text style={styles.pageSub}>Direct campus communication</Text>
          {contacts.map(c => {
            const rc = ROLE_COLORS[c.role] || COLORS.primary;
            return (
              <TouchableOpacity key={c.id} onPress={() => setContactId(c.id)} style={styles.contactCard} activeOpacity={0.8}>
                <View style={[styles.contactAvatar, { backgroundColor: rc }]}>
                  <Text style={styles.contactAvatarText}>{c.name[0]}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.contactName}>{c.name}</Text>
                  <Text style={[styles.contactRole, { color: rc }]}>{c.role}</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </SafeAreaView>
    );
  }

  const rc = ROLE_COLORS[contact?.role] || COLORS.primary;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={0}>
        {/* Chat header */}
        <View style={styles.chatHeader}>
          <TouchableOpacity onPress={() => setContactId(null)} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹</Text>
          </TouchableOpacity>
          <View style={[styles.chatAvatar, { backgroundColor: rc }]}>
            <Text style={styles.chatAvatarText}>{contact?.name[0]}</Text>
          </View>
          <View>
            <Text style={styles.chatName}>{contact?.name}</Text>
            <Text style={[styles.chatRole, { color: rc }]}>{contact?.role} · Online</Text>
          </View>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          style={styles.messagesScroll}
          contentContainerStyle={styles.messagesContent}
        >
          {messages.map(msg => {
            const isMe = msg.senderId === user.id;
            return (
              <View key={msg.id} style={[styles.bubbleRow, isMe && styles.bubbleRowMe]}>
                <View style={[
                  styles.bubble,
                  isMe
                    ? [styles.bubbleMe, { backgroundColor: COLORS.primary }]
                    : styles.bubbleThem,
                ]}>
                  <Text style={[styles.bubbleText, isMe && { color: '#FFF' }]}>{msg.text}</Text>
                  <Text style={[styles.bubbleTime, isMe && { color: '#ffffff55' }]}>{msg.timestamp}</Text>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* Input */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.textInput}
            value={input}
            onChangeText={setInput}
            placeholder="Type a message…"
            placeholderTextColor={COLORS.slate400}
            multiline
            onSubmitEditing={send}
          />
          <TouchableOpacity onPress={send} style={[styles.sendBtn, { backgroundColor: COLORS.primary }]} activeOpacity={0.8}>
            <Text style={styles.sendBtnText}>↑</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:               { flex: 1, backgroundColor: COLORS.bg },
  contactListWrapper: { flex: 1, padding: 20 },
  pageTitle:          { fontSize: 26, fontWeight: '900', color: COLORS.primary },
  pageSub:            { fontSize: 13, color: COLORS.slate400, marginBottom: 20, marginTop: 4, fontWeight: '500' },
  contactCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#FFF', borderRadius: 16, padding: 14, marginBottom: 10,
    borderWidth: 1, borderColor: '#E2E8F0',
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  contactAvatar:     { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  contactAvatarText: { color: '#FFF', fontWeight: '900', fontSize: 18 },
  contactName:       { fontWeight: '700', fontSize: 15, color: COLORS.primary },
  contactRole:       { fontSize: 10, fontWeight: '900', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 },
  chevron:           { fontSize: 24, color: COLORS.slate400 },
  chatHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#FFF', paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#F1F5F9',
  },
  backBtn:         { paddingRight: 4 },
  backBtnText:     { fontSize: 32, color: COLORS.primary, lineHeight: 36 },
  chatAvatar:      { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  chatAvatarText:  { color: '#FFF', fontWeight: '900', fontSize: 16 },
  chatName:        { fontWeight: '700', fontSize: 15, color: COLORS.primary },
  chatRole:        { fontSize: 9, fontWeight: '900', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 },
  messagesScroll:  { flex: 1, backgroundColor: '#F8FAFC' },
  messagesContent: { padding: 16, gap: 10 },
  bubbleRow:       { flexDirection: 'row', justifyContent: 'flex-start' },
  bubbleRowMe:     { justifyContent: 'flex-end' },
  bubble: {
    maxWidth: '75%', paddingHorizontal: 14, paddingVertical: 10,
    borderRadius: 18, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },
  bubbleMe:      { borderBottomRightRadius: 4 },
  bubbleThem:    { backgroundColor: '#FFF', borderBottomLeftRadius: 4 },
  bubbleText:    { fontSize: 14, fontWeight: '500', color: '#1E293B' },
  bubbleTime:    { fontSize: 9, fontWeight: '700', color: COLORS.slate400, marginTop: 4, letterSpacing: 0.5 },
  inputBar: {
    flexDirection: 'row', alignItems: 'flex-end', gap: 10,
    paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#FFF',
    borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  textInput: {
    flex: 1, backgroundColor: '#F8FAFC', borderRadius: 14, borderWidth: 1,
    borderColor: '#E2E8F0', paddingHorizontal: 14, paddingVertical: 10,
    fontSize: 14, color: COLORS.primary, maxHeight: 100,
  },
  sendBtn:     { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  sendBtnText: { color: '#FFF', fontSize: 20, fontWeight: '900' },
});
