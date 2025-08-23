import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Shield, Mail, CreditCard, X } from 'lucide-react-native';

export const ConsentBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [consents, setConsents] = useState({
    recording: false,
    analytics: false,
    email: false,
    payments: false,
  });

  if (!isVisible) return null;

  const toggleConsent = (type: keyof typeof consents) => {
    setConsents(prev => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const allConsentsGiven = Object.values(consents).every(Boolean);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Shield size={16} color="#8B5CF6" />
        <Text style={styles.title}>Privacy & Consent</Text>
        <TouchableOpacity onPress={() => setIsVisible(false)}>
          <X size={16} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      <View style={styles.consentList}>
        <TouchableOpacity 
          style={styles.consentItem}
          onPress={() => toggleConsent('recording')}
        >
          <View style={[styles.checkbox, consents.recording && styles.checkboxActive]} />
          <Text style={styles.consentText}>Voice recording & transcription</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.consentItem}
          onPress={() => toggleConsent('analytics')}
        >
          <View style={[styles.checkbox, consents.analytics && styles.checkboxActive]} />
          <Text style={styles.consentText}>Usage analytics</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.consentItem}
          onPress={() => toggleConsent('email')}
        >
          <Mail size={14} color="#8B5CF6" />
          <View style={[styles.checkbox, consents.email && styles.checkboxActive]} />
          <Text style={styles.consentText}>Email follow-ups (AgentMail)</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.consentItem}
          onPress={() => toggleConsent('payments')}
        >
          <CreditCard size={14} color="#8B5CF6" />
          <View style={[styles.checkbox, consents.payments && styles.checkboxActive]} />
          <Text style={styles.consentText}>Payment processing (Autumn/Stripe)</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity>
          <Text style={styles.linkText}>Terms & Conditions</Text>
        </TouchableOpacity>
        <Text style={styles.separator}>•</Text>
        <TouchableOpacity>
          <Text style={styles.linkText}>Privacy Policy</Text>
        </TouchableOpacity>
      </View>

      {allConsentsGiven && (
        <View style={styles.successBanner}>
          <Shield size={14} color="#10B981" />
          <Text style={styles.successText}>All permissions granted</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1A1A2E',
    borderTopWidth: 1,
    borderTopColor: '#2D2D44',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginLeft: 8,
  },
  consentList: {
    gap: 8,
    marginBottom: 12,
  },
  consentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#6B7280',
  },
  checkboxActive: {
    backgroundColor: '#8B5CF6',
    borderColor: '#8B5CF6',
  },
  consentText: {
    color: '#FFFFFF',
    fontSize: 12,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  linkText: {
    color: '#8B5CF6',
    fontSize: 11,
    textDecorationLine: 'underline',
  },
  separator: {
    color: '#6B7280',
    fontSize: 11,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginTop: 8,
    gap: 6,
  },
  successText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '500',
  },
});