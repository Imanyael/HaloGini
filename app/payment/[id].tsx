import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { 
  DollarSign,
  CreditCard,
  CheckCircle,
  Copy,
  ExternalLink
} from "lucide-react-native";
import { useQuery } from "@tanstack/react-query";

export default function PaymentDetailScreen() {
  const { id } = useLocalSearchParams();

  const { data: payment } = useQuery({
    queryKey: ['payment', id],
    queryFn: async () => {
      // Mock data - replace with actual API call
      return {
        id,
        amount: 49.99,
        status: 'completed',
        method: 'card',
        cardLast4: '4242',
        cardBrand: 'Visa',
        userName: 'John Doe',
        userEmail: 'john@example.com',
        description: 'Premium subscription',
        autumnIntentId: 'pi_1234567890',
        stripeUrl: 'https://dashboard.stripe.com/payments/pi_1234567890',
        createdAt: new Date().toISOString(),
        metadata: {
          sessionId: '1247abc',
          plan: 'premium',
          period: 'monthly',
        },
      };
    },
  });

  if (!payment) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading payment...</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: "Payment Details",
        }} 
      />
      <ScrollView style={styles.container}>
        <View style={styles.amountSection}>
          <View style={styles.statusIcon}>
            <CheckCircle size={32} color="#10B981" />
          </View>
          <Text style={styles.amount}>${payment.amount.toFixed(2)}</Text>
          <Text style={styles.statusText}>Payment Successful</Text>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Transaction Details</Text>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Transaction ID</Text>
            <TouchableOpacity style={styles.copyButton}>
              <Text style={styles.detailValue}>{String(id).slice(0, 12)}...</Text>
              <Copy size={14} color="#8B5CF6" />
            </TouchableOpacity>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Date</Text>
            <Text style={styles.detailValue}>
              {new Date(payment.createdAt).toLocaleString()}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Description</Text>
            <Text style={styles.detailValue}>{payment.description}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Payment Method</Text>
            <View style={styles.cardInfo}>
              <CreditCard size={16} color="#8B5CF6" />
              <Text style={styles.detailValue}>
                {payment.cardBrand} •••• {payment.cardLast4}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Customer Information</Text>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Name</Text>
            <Text style={styles.detailValue}>{payment.userName}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Email</Text>
            <Text style={styles.detailValue}>{payment.userEmail}</Text>
          </View>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Metadata</Text>
          
          {Object.entries(payment.metadata).map(([key, value]) => (
            <React.Fragment key={key}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>{key}</Text>
                <Text style={styles.detailValue}>{String(value)}</Text>
              </View>
            </React.Fragment>
          ))}
        </View>

        <TouchableOpacity style={styles.stripeButton}>
          <Text style={styles.stripeButtonText}>View in Stripe Dashboard</Text>
          <ExternalLink size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0A0A0F',
  },
  loadingText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  amountSection: {
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A3E',
  },
  statusIcon: {
    marginBottom: 16,
  },
  amount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  statusText: {
    fontSize: 16,
    color: '#10B981',
    fontWeight: '500',
  },
  detailsSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A3E',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  detailValue: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stripeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8B5CF6',
    margin: 20,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  stripeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});