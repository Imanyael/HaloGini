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
import { 
  Mail,
  Send,
  CheckCircle,
  AlertCircle,
  Clock,
  Paperclip,
  User
} from "lucide-react-native";
import { useQuery } from "@tanstack/react-query";

interface Email {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  preview: string;
  sentAt: string;
  status: 'sent' | 'pending' | 'failed';
  hasAttachments: boolean;
  agentmailThreadId: string;
  sessionId?: string;
}

const EmailCard: React.FC<{ email: Email }> = ({ email }) => {
  const getStatusIcon = () => {
    switch (email.status) {
      case 'sent': return <CheckCircle size={16} color="#10B981" />;
      case 'pending': return <Clock size={16} color="#F59E0B" />;
      case 'failed': return <AlertCircle size={16} color="#EF4444" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) {
      const mins = Math.floor(diff / (1000 * 60));
      return `${mins}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <TouchableOpacity style={styles.emailCard}>
      <View style={styles.emailHeader}>
        <View style={styles.userAvatar}>
          <User size={16} color="#FFFFFF" />
        </View>
        <View style={styles.emailContent}>
          <View style={styles.emailMeta}>
            <Text style={styles.userName}>{email.userName}</Text>
            <View style={styles.statusContainer}>
              {getStatusIcon()}
              <Text style={styles.sentTime}>{formatDate(email.sentAt)}</Text>
            </View>
          </View>
          <Text style={styles.subject} numberOfLines={1}>
            {email.subject}
          </Text>
          <Text style={styles.preview} numberOfLines={2}>
            {email.preview}
          </Text>
          <View style={styles.emailFooter}>
            {email.hasAttachments && (
              <View style={styles.attachmentBadge}>
                <Paperclip size={12} color="#8B5CF6" />
                <Text style={styles.attachmentText}>Attachments</Text>
              </View>
            )}
            {email.sessionId && (
              <View style={styles.sessionBadge}>
                <Text style={styles.sessionText}>Session #{email.sessionId.slice(0, 6)}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function EmailsScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const { data: emails, refetch } = useQuery({
    queryKey: ['emails'],
    queryFn: async () => {
      // Mock data - replace with actual API call
      const mockEmails: Email[] = [
        {
          id: 'email_1',
          userId: 'user123',
          userName: 'John Doe',
          subject: 'Session Summary - Voice Assistant Interaction',
          preview: 'Thank you for using our AI assistant. Here\'s a summary of your conversation including the tools used and actions taken...',
          sentAt: new Date(Date.now() - 1800000).toISOString(),
          status: 'sent',
          hasAttachments: true,
          agentmailThreadId: 'thread_123',
          sessionId: '1247abc',
        },
        {
          id: 'email_2',
          userId: 'user456',
          userName: 'Jane Smith',
          subject: 'Payment Receipt - Transaction Completed',
          preview: 'Your payment of $129.00 has been successfully processed. Transaction ID: pi_0987654321...',
          sentAt: new Date(Date.now() - 7200000).toISOString(),
          status: 'sent',
          hasAttachments: true,
          agentmailThreadId: 'thread_456',
        },
        {
          id: 'email_3',
          userId: 'user789',
          userName: 'Bob Wilson',
          subject: 'Error Report - Browser Action Failed',
          preview: 'We encountered an issue during your browser automation request. Our system automatically attempted to fix...',
          sentAt: new Date(Date.now() - 10800000).toISOString(),
          status: 'pending',
          hasAttachments: false,
          agentmailThreadId: 'thread_789',
          sessionId: '1245ghi',
        },
      ];
      return mockEmails;
    },
  });

  const { data: stats } = useQuery({
    queryKey: ['email-stats'],
    queryFn: async () => ({
      totalSent: 1234,
      todaySent: 45,
      successRate: 98.5,
      avgResponseTime: '2.3 min',
    }),
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Send size={16} color="#8B5CF6" />
          <Text style={styles.statValue}>{stats?.todaySent}</Text>
          <Text style={styles.statLabel}>Today</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Mail size={16} color="#10B981" />
          <Text style={styles.statValue}>{stats?.totalSent}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <CheckCircle size={16} color="#F59E0B" />
          <Text style={styles.statValue}>{stats?.successRate}%</Text>
          <Text style={styles.statLabel}>Success</Text>
        </View>
      </View>

      <FlatList
        data={emails}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <EmailCard email={item} />}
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
            <Mail size={48} color="#6B7280" />
            <Text style={styles.emptyTitle}>No emails sent</Text>
            <Text style={styles.emptyText}>
              AgentMail messages will appear here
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
  statsBar: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A3E',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#2A2A3E',
    marginVertical: 4,
  },
  listContent: {
    padding: 20,
    gap: 12,
  },
  emailCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    padding: 16,
  },
  emailHeader: {
    flexDirection: 'row',
    gap: 12,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emailContent: {
    flex: 1,
  },
  emailMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sentTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  subject: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  preview: {
    fontSize: 13,
    color: '#9CA3AF',
    lineHeight: 18,
    marginBottom: 8,
  },
  emailFooter: {
    flexDirection: 'row',
    gap: 8,
  },
  attachmentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  attachmentText: {
    fontSize: 11,
    color: '#8B5CF6',
  },
  sessionBadge: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  sessionText: {
    fontSize: 11,
    color: '#94A3B8',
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