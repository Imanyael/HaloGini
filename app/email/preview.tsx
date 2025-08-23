import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Mail, Send, Edit3, Paperclip, Check } from 'lucide-react-native';

interface EmailAttachment {
  id: string;
  name: string;
  type: string;
  size: string;
}

export default function EmailPreviewScreen() {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [emailSent, setEmailSent] = useState<boolean>(false);
  const [subject, setSubject] = useState<string>('Voice AI Session Summary - January 23, 2025');
  const [body, setBody] = useState<string>(`Hi there!

Here's a summary of our voice AI conversation from today:

## Key Highlights:
• Successfully searched for Italian restaurants in San Francisco
• Found 5 highly-rated options with availability tonight
• Processed payment for dinner reservation ($49.99)
• Sent confirmation details to your email

## Actions Completed:
1. Restaurant search using Browser Use tool
2. Payment processing via Autumn (Stripe)
3. Email confirmation sent via AgentMail

## Attachments:
- Restaurant search results (PDF)
- Payment receipt
- Reservation confirmation

Thanks for using our voice AI assistant! Feel free to reach out if you need any clarification.

Best regards,
Your AI Assistant`);

  const attachments: EmailAttachment[] = [
    { id: '1', name: 'restaurant-search-results.pdf', type: 'PDF', size: '245 KB' },
    { id: '2', name: 'payment-receipt.pdf', type: 'PDF', size: '89 KB' },
    { id: '3', name: 'reservation-confirmation.pdf', type: 'PDF', size: '156 KB' },
  ];

  const handleSend = () => {
    setEmailSent(true);
    setTimeout(() => {
      router.back();
    }, 2000);
  };

  if (emailSent) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.successContainer}>
          <Check size={64} color="#10B981" />
          <Text style={styles.successTitle}>Email Sent!</Text>
          <Text style={styles.successMessage}>
            Your conversation summary has been sent successfully.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Mail size={24} color="#8B5CF6" />
          <Text style={styles.headerTitle}>Email Preview</Text>
        </View>
        <TouchableOpacity 
          style={styles.editButton}
          onPress={() => setIsEditing(!isEditing)}
        >
          <Edit3 size={18} color="#8B5CF6" />
          <Text style={styles.editButtonText}>
            {isEditing ? 'Done' : 'Edit'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.emailCard}>
          <View style={styles.emailHeader}>
            <Text style={styles.label}>To:</Text>
            <Text style={styles.recipient}>user@example.com</Text>
          </View>

          <View style={styles.subjectSection}>
            <Text style={styles.label}>Subject:</Text>
            {isEditing ? (
              <TextInput
                style={styles.subjectInput}
                value={subject}
                onChangeText={setSubject}
                multiline
              />
            ) : (
              <Text style={styles.subjectText}>{subject}</Text>
            )}
          </View>

          <View style={styles.bodySection}>
            <Text style={styles.label}>Message:</Text>
            {isEditing ? (
              <TextInput
                style={styles.bodyInput}
                value={body}
                onChangeText={setBody}
                multiline
                textAlignVertical="top"
              />
            ) : (
              <Text style={styles.bodyText}>{body}</Text>
            )}
          </View>

          {attachments.length > 0 && (
            <View style={styles.attachmentsSection}>
              <View style={styles.attachmentsHeader}>
                <Paperclip size={18} color="#8B5CF6" />
                <Text style={styles.attachmentsTitle}>
                  Attachments ({attachments.length})
                </Text>
              </View>
              
              {attachments.map((attachment) => (
                <View key={attachment.id} style={styles.attachmentItem}>
                  <View style={styles.attachmentInfo}>
                    <Text style={styles.attachmentName}>{attachment.name}</Text>
                    <Text style={styles.attachmentMeta}>
                      {attachment.type} • {attachment.size}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.oauthSection}>
          <Text style={styles.oauthTitle}>Gmail OAuth Status</Text>
          <View style={styles.oauthStatus}>
            <View style={[styles.statusDot, { backgroundColor: '#10B981' }]} />
            <Text style={styles.oauthText}>Connected to Gmail</Text>
          </View>
          <Text style={styles.oauthNote}>
            This email will be sent from your connected Gmail account
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Send size={20} color="#FFFFFF" />
          <Text style={styles.sendButtonText}>Send Email</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 12,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  editButtonText: {
    color: '#8B5CF6',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  emailCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  emailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
    width: 60,
  },
  recipient: {
    fontSize: 16,
    color: '#FFFFFF',
    flex: 1,
  },
  subjectSection: {
    marginBottom: 20,
  },
  subjectInput: {
    backgroundColor: '#0A0A0F',
    borderRadius: 8,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#2D2D44',
    marginTop: 8,
  },
  subjectText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 4,
    fontWeight: '500',
  },
  bodySection: {
    marginBottom: 20,
  },
  bodyInput: {
    backgroundColor: '#0A0A0F',
    borderRadius: 8,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#2D2D44',
    marginTop: 8,
    minHeight: 200,
  },
  bodyText: {
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 20,
    marginTop: 8,
  },
  attachmentsSection: {
    borderTopWidth: 1,
    borderTopColor: '#2D2D44',
    paddingTop: 16,
  },
  attachmentsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  attachmentsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  attachmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#0A0A0F',
    borderRadius: 8,
    marginBottom: 8,
  },
  attachmentInfo: {
    flex: 1,
  },
  attachmentName: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  attachmentMeta: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  oauthSection: {
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  oauthTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  oauthStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  oauthText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '500',
  },
  oauthNote: {
    fontSize: 12,
    color: '#9CA3AF',
    lineHeight: 16,
  },
  footer: {
    padding: 20,
  },
  sendButton: {
    backgroundColor: '#8B5CF6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 20,
    marginBottom: 12,
  },
  successMessage: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 24,
  },
});