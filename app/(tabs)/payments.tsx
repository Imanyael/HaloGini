import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { 
  DollarSign,
  CreditCard,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  Clock,
  ChevronRight
} from "lucide-react-native";
import { useQuery } from "@tanstack/react-query";
import { LinearGradient } from "expo-linear-gradient";

interface Payment {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  method: 'card' | 'bank' | 'wallet';
  createdAt: string;
  description: string;
  autumnIntentId: string;
}

const PaymentCard: React.FC<{ payment: Payment }> = ({ payment }) => {
  const getStatusIcon = () => {
    switch (payment.status) {
      case 'completed': return <CheckCircle size={20} color="#10B981" />;
      case 'pending': return <Clock size={20} color="#F59E0B" />;
      case 'failed': return <XCircle size={20} color="#EF4444" />;
    }
  };

  const getMethodIcon = () => {
    switch (payment.method) {
      case 'card': return <CreditCard size={16} color="#8B5CF6" />;
      case 'bank': return <DollarSign size={16} color="#8B5CF6" />;
      case 'wallet': return <DollarSign size={16} color="#8B5CF6" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <TouchableOpacity 
      style={styles.paymentCard}
      onPress={() => router.push(`/payment/${payment.id}`)}
    >
      <View style={styles.paymentHeader}>
        <View style={styles.paymentInfo}>
          <Text style={styles.amount}>
            ${payment.amount.toFixed(2)}
          </Text>
          <Text style={styles.description}>{payment.description}</Text>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{payment.userName}</Text>
            <Text style={styles.date}>{formatDate(payment.createdAt)}</Text>
          </View>
        </View>
        <View style={styles.statusContainer}>
          {getStatusIcon()}
          <View style={styles.methodBadge}>
            {getMethodIcon()}
          </View>
        </View>
      </View>
      <ChevronRight 
        size={20} 
        color="#6B7280" 
        style={styles.chevron}
      />
    </TouchableOpacity>
  );
};

export default function PaymentsScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending' | 'failed'>('all');

  const { data: payments, refetch } = useQuery({
    queryKey: ['payments', filter],
    queryFn: async () => {
      // Mock data - replace with actual API call
      const mockPayments: Payment[] = [
        {
          id: 'pay_1',
          userId: 'user123',
          userName: 'John Doe',
          amount: 49.99,
          status: 'completed',
          method: 'card',
          createdAt: new Date().toISOString(),
          description: 'Premium subscription',
          autumnIntentId: 'pi_1234567890',
        },
        {
          id: 'pay_2',
          userId: 'user456',
          userName: 'Jane Smith',
          amount: 129.00,
          status: 'pending',
          method: 'bank',
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          description: 'Enterprise plan',
          autumnIntentId: 'pi_0987654321',
        },
        {
          id: 'pay_3',
          userId: 'user789',
          userName: 'Bob Wilson',
          amount: 19.99,
          status: 'failed',
          method: 'card',
          createdAt: new Date(Date.now() - 7200000).toISOString(),
          description: 'Basic plan',
          autumnIntentId: 'pi_1122334455',
        },
      ];

      if (filter === 'all') return mockPayments;
      return mockPayments.filter(p => p.status === filter);
    },
  });

  const { data: stats } = useQuery({
    queryKey: ['payment-stats'],
    queryFn: async () => ({
      totalRevenue: 15234.56,
      monthlyRevenue: 3456.78,
      successRate: 94.5,
      averageTransaction: 67.89,
    }),
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1A1A2E', '#0A0A0F']}
        style={styles.headerGradient}
      >
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Revenue</Text>
            <Text style={styles.statValue}>${stats?.totalRevenue.toLocaleString()}</Text>
            <View style={styles.statTrend}>
              <TrendingUp size={14} color="#10B981" />
              <Text style={styles.trendText}>+12.5%</Text>
            </View>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>This Month</Text>
            <Text style={styles.statValue}>${stats?.monthlyRevenue.toLocaleString()}</Text>
            <View style={styles.statTrend}>
              <TrendingUp size={14} color="#10B981" />
              <Text style={styles.trendText}>+8.3%</Text>
            </View>
          </View>
        </View>

        <View style={styles.filterContainer}>
          {(['all', 'completed', 'pending', 'failed'] as const).map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.filterButton,
                filter === status && styles.filterButtonActive
              ]}
              onPress={() => setFilter(status)}
            >
              <Text style={[
                styles.filterText,
                filter === status && styles.filterTextActive
              ]}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      <FlatList
        data={payments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PaymentCard payment={item} />}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#8B5CF6"
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <DollarSign size={48} color="#6B7280" />
            <Text style={styles.emptyTitle}>No payments found</Text>
            <Text style={styles.emptyText}>
              Payment transactions will appear here
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  headerGradient: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.2)',
  },
  statLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '500',
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1A1A2E',
  },
  filterButtonActive: {
    backgroundColor: '#8B5CF6',
  },
  filterText: {
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: 20,
    gap: 12,
  },
  paymentCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    padding: 16,
    position: 'relative',
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  paymentInfo: {
    flex: 1,
  },
  amount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  userInfo: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  userName: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  date: {
    fontSize: 12,
    color: '#6B7280',
  },
  statusContainer: {
    alignItems: 'center',
    gap: 8,
  },
  methodBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevron: {
    position: 'absolute',
    right: 16,
    top: '50%',
    marginTop: -10,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});