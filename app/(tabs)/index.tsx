import React from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Platform
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { 
  Activity, 
  DollarSign, 
  MessageSquare, 
  Mail,
  AlertCircle,
  TrendingUp,
  Clock,
  CheckCircle
} from "lucide-react-native";
import { useAgent } from "@/providers/AgentProvider";
import { useQuery } from "@tanstack/react-query";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: number;
  gradient: string[];
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend, gradient }) => (
  <LinearGradient
    colors={gradient}
    style={styles.statCard}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
  >
    <View style={styles.statCardHeader}>
      {icon}
      {trend !== undefined && (
        <View style={styles.trendContainer}>
          <TrendingUp size={14} color={trend > 0 ? '#10B981' : '#EF4444'} />
          <Text style={[styles.trendText, { color: trend > 0 ? '#10B981' : '#EF4444' }]}>
            {Math.abs(trend)}%
          </Text>
        </View>
      )}
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statTitle}>{title}</Text>
  </LinearGradient>
);

interface RecentActivityProps {
  type: 'session' | 'payment' | 'email' | 'error';
  title: string;
  subtitle: string;
  time: string;
  status?: 'success' | 'pending' | 'error';
}

const RecentActivity: React.FC<RecentActivityProps> = ({ type, title, subtitle, time, status }) => {
  const getIcon = () => {
    switch (type) {
      case 'session': return <MessageSquare size={20} color="#8B5CF6" />;
      case 'payment': return <DollarSign size={20} color="#10B981" />;
      case 'email': return <Mail size={20} color="#3B82F6" />;
      case 'error': return <AlertCircle size={20} color="#EF4444" />;
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'success': return <CheckCircle size={16} color="#10B981" />;
      case 'pending': return <Clock size={16} color="#F59E0B" />;
      case 'error': return <AlertCircle size={16} color="#EF4444" />;
      default: return null;
    }
  };

  return (
    <TouchableOpacity style={styles.activityItem}>
      <View style={styles.activityIcon}>{getIcon()}</View>
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle}>{title}</Text>
        <Text style={styles.activitySubtitle}>{subtitle}</Text>
      </View>
      <View style={styles.activityRight}>
        {getStatusIcon()}
        <Text style={styles.activityTime}>{time}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default function DashboardScreen() {
  const { stats, fetchDashboardStats } = useAgent();
  const [refreshing, setRefreshing] = React.useState(false);

  const { data: activities, isLoading } = useQuery({
    queryKey: ['recent-activities'],
    queryFn: async () => {
      // Mock data - replace with actual API call
      return [
        {
          type: 'session' as const,
          title: 'Voice Session #1247',
          subtitle: 'GPT-5 • 3 tools used',
          time: '2 min ago',
          status: 'success' as const,
        },
        {
          type: 'payment' as const,
          title: 'Payment Processed',
          subtitle: '$49.99 • Stripe',
          time: '15 min ago',
          status: 'success' as const,
        },
        {
          type: 'email' as const,
          title: 'Follow-up Sent',
          subtitle: 'Session notes to user',
          time: '1 hour ago',
          status: 'success' as const,
        },
        {
          type: 'error' as const,
          title: 'Tool Error Fixed',
          subtitle: 'Browser action retry',
          time: '2 hours ago',
          status: 'error' as const,
        },
      ];
    },
  });

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await fetchDashboardStats();
    setRefreshing(false);
  }, [fetchDashboardStats]);

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#8B5CF6"
        />
      }
    >
      <View style={styles.header}>
        <Text style={styles.greeting}>Agent Control Center</Text>
        <Text style={styles.subGreeting}>System Overview</Text>
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          title="Active Sessions"
          value={stats.activeSessions}
          icon={<Activity size={24} color="#FFFFFF" />}
          trend={12}
          gradient={['#8B5CF6', '#7C3AED']}
        />
        <StatCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          icon={<DollarSign size={24} color="#FFFFFF" />}
          trend={8}
          gradient={['#10B981', '#059669']}
        />
        <StatCard
          title="Messages Today"
          value={stats.messagesToday}
          icon={<MessageSquare size={24} color="#FFFFFF" />}
          gradient={['#3B82F6', '#2563EB']}
        />
        <StatCard
          title="Emails Sent"
          value={stats.emailsSent}
          icon={<Mail size={24} color="#FFFFFF" />}
          gradient={['#F59E0B', '#D97706']}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {isLoading ? (
          <ActivityIndicator size="small" color="#8B5CF6" style={styles.loader} />
        ) : (
          <View style={styles.activityList}>
            {activities?.map((activity, index) => (
              <RecentActivity key={index} {...activity} />
            ))}
          </View>
        )}
      </View>

      <View style={styles.systemStatus}>
        <LinearGradient
          colors={['#065F46', '#047857']}
          style={styles.statusCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <CheckCircle size={20} color="#FFFFFF" />
          <Text style={styles.statusText}>All Systems Operational</Text>
        </LinearGradient>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 10 : 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    gap: 10,
  },
  statCard: {
    flex: 1,
    minWidth: '47%',
    padding: 16,
    borderRadius: 16,
    minHeight: 100,
  },
  statCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  seeAll: {
    fontSize: 14,
    color: '#8B5CF6',
    fontWeight: '500',
  },
  activityList: {
    gap: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  activitySubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  activityRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  activityTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  systemStatus: {
    marginTop: 24,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  statusText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  loader: {
    marginTop: 20,
  },
});