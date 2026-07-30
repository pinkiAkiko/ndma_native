import { useState } from 'react';
import { Alert, Dimensions, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { NDMA_COLORS } from '@/constants/theme';
import { useAppSettings } from '@/context/SettingsContext';
import { useContactPage } from '@/hooks/usePageContent';
import { submitContactMessage } from '@/services/api/contactService';
import { HtmlContent } from '@/components/common/HtmlContent';

// Screen padding is 20 and the info card adds 18 on each side.
const CONTENT_WIDTH = Dimensions.get('window').width - (20 + 18) * 2;

export default function ContactScreen() {
  const { t } = useAppSettings();
  const { page: contactPage } = useContactPage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('Required', 'Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      await submitContactMessage({ name, email, subject, message });
      Alert.alert('Sent', t.contact.successMsg);
      setName(''); setEmail(''); setSubject(''); setMessage('');
    } catch (err) {
      Alert.alert('Failed to send', err instanceof Error ? err.message : 'Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* NDMA contact info — pulled from the real "Contact Us" page on ndma.gov.in */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>{t.contact.address}</Text>
          {contactPage ? (
            <HtmlContent html={contactPage.body} contentWidth={CONTENT_WIDTH} tone="onDark" />
          ) : (
            <Text style={styles.infoText}>Loading…</Text>
          )}
        </View>

        {/* Contact form */}
        <Text style={styles.formTitle}>{t.contact.sendMessage}</Text>

        <Text style={styles.label}>{t.contact.name} *</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder={t.contact.namePlaceholder}
          placeholderTextColor={NDMA_COLORS.text.muted}
        />

        <Text style={styles.label}>Email *</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder={t.contact.emailPlaceholder}
          placeholderTextColor={NDMA_COLORS.text.muted}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>{t.contact.subject}</Text>
        <TextInput
          style={styles.input}
          value={subject}
          onChangeText={setSubject}
          placeholder={t.contact.subjectPlaceholder}
          placeholderTextColor={NDMA_COLORS.text.muted}
        />

        <Text style={styles.label}>{t.contact.message} *</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          value={message}
          onChangeText={setMessage}
          placeholder={t.contact.messagePlaceholder}
          placeholderTextColor={NDMA_COLORS.text.muted}
          multiline
          numberOfLines={5}
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={[styles.submitBtn, submitting && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={submitting}>
          <Text style={styles.submitBtnText}>
            {submitting ? 'Sending…' : t.contact.submit}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flex: 1, backgroundColor: NDMA_COLORS.background },
  content: { padding: 20, paddingBottom: 40 },
  infoCard: {
    backgroundColor: NDMA_COLORS.primary,
    borderRadius: 10,
    padding: 18,
    marginBottom: 24,
    gap: 4,
  },
  infoTitle: { color: 'rgba(255,255,255,0.65)', fontSize: 12, fontWeight: '600', marginTop: 8 },
  infoText: { color: NDMA_COLORS.white, fontSize: 14, lineHeight: 20 },
  formTitle: { fontSize: 18, fontWeight: '700', color: NDMA_COLORS.text.primary, marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: NDMA_COLORS.text.primary, marginBottom: 6 },
  input: {
    backgroundColor: NDMA_COLORS.white,
    borderWidth: 1,
    borderColor: NDMA_COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: NDMA_COLORS.text.primary,
    marginBottom: 16,
  },
  textarea: { height: 120 },
  submitBtn: {
    backgroundColor: NDMA_COLORS.primary,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 4,
  },
  submitBtnDisabled: { opacity: 0.6 },
  submitBtnText: { color: NDMA_COLORS.white, fontSize: 16, fontWeight: '700' },
});
