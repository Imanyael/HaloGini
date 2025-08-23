import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { 
  User,
  Bot,
  Clock,
  Book,
  AlertCircle,
  CheckCircle
} from "lucide-react-native";
import { useQuery } from "@tanstack/react-query";

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  toolCalls?: string[];
}

const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.role === 'user';
  
  return (
    <View style={[
      styles.messageBubble,
      isUser ? styles.userBubble : styles.assistantBubble
    ]}>
      <View style={styles.messageHeader}>
        <View style={[
          styles.messageAvatar,
          { backgroundColor: isUser ? '#8B5CF6' : '#10B981' }
        ]}>
          {isUser ? <User size={14} color="#FFFFFF" /> : <Bot size={14} color="#FFFFFF" />}
        </View>
        <Text style={styles.messageRole}>
          {isUser ? 'User' : 'Assistant'}
        </Text>
        <Text style={styles.messageTime}>
          {new Date(message.timestamp).toLocaleTimeString()}
        </Text>
      </View>
      <Text style={styles.messageContent}>{message.content}</Text>
      {message.toolCalls && message.toolCalls.length > 0 && (
        <View style={styles.toolCallsContainer}>
          <Book size={12} color="#8B5CF6" />
          <Text style={styles.toolCallsText}>
            Used: {message.toolCalls.join(', ')}
          </Text>
        </View>
      )}
    </View>
  );
};

export default function SessionDetailScreen() {
  const { id } = useLocalSearchParams();

  const { data: session } = useQuery({
    queryKey: ['session', id],
    queryFn: async () => {
      // Mock data - replace with actual API call
      return {
        id,
        userName: 'John Doe',
        startedAt: new Date(Date.now() - 3600000).toISOString(),
        endedAt: new Date().toISOString(),
        duration: 3600,
        status: 'completed',
        model: 'GPT-5',
        messages: [
          {
            id: '1',
            role: 'user' as const,
            content: 'Find me the best Italian restaurants nearby and make a reservation for tonight',
            timestamp: new Date(Date.now() - 3500000).toISOString(),
          },
          {
            id: '2',
            role: 'assistant' as const,
            content: 'I\'ll help you find Italian restaurants and make a reservation. Let me search for the best options in your area.',
            timestamp: new Date(Date.now() - 3400000).toISOString(),
            toolCalls: ['Browser Use', 'Kernel'],
          },
          {
            id: '3',
            role: 'assistant' as const,
            content: 'I found 3 excellent Italian restaurants nearby. La Bella Vista has availability at 7:30 PM and 8:00 PM tonight. Would you like me to make a reservation?',
            timestamp: new Date(Date.now() - 3300000).toISOString(),
          },
          {
            id: '4',
            role: 'user' as const,
            content: 'Yes, please book for 7:30 PM for 2 people',
            timestamp: new Date(Date.now() - 3200000).toISOString(),
          },
          {
            id: '5',
            role: 'assistant' as const,
            content: 'Perfect! I\'ve successfully made a reservation for 2 people at La Bella Vista for 7:30 PM tonight. I\'ll send you the confirmation details via email.',
            timestamp: new Date(Date.now() - 3100000).toISOString(),
            toolCalls: ['AgentMail'],
          },
        ],
        toolsUsed: ['Browser Use', 'Kernel', 'AgentMail'],
        errors: [],
      };
    },
  });

  if (!session) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading session...</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: `Session #${String(id).slice(0, 8)}`,
        }} 
      />
      <ScrollView style={styles.container}>
        <View style={styles.sessionInfo}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>User</Text>
            <Text style={styles.infoValue}>{session.userName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Duration</Text>
            <Text style={styles.infoValue}>
              {Math.floor(session.duration / 60)}m {session.duration % 60}s
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Model</Text>
            <Text style={styles.infoValue}>{session.model}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Status</Text>
            <View style={styles.statusBadge}>
              <CheckCircle size={14} color="#10B981" />
              <Text style={styles.statusText}>{session.status}</Text>
            </View>
          </View>
        </View>

        <View style={styles.messagesSection}>
          <Text style={styles.sectionTitle}>Conversation</Text>
          {session.messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </View>

        <View style={styles.toolsSection}>
          <Text style={styles.sectionTitle}>Tools Used</Text>
          <View style={styles.toolsList}>
            {session.toolsUsed.map((tool, index) => (
              <View key={index} style={styles.toolItem}>
                <Book size={16} color="#8B5CF6" />
                <Text style={styles.toolName}>{tool}</Text>
              </View>
            ))}
          </View>
        </View>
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
  sessionInfo: {
    backgroundColor: '#1A1A2E',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A3E',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  messagesSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  messageBubble: {
    marginBottom: 16,
    padding: 12,
    borderRadius: 12,
  },
  userBubble: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderLeftWidth: 3,
    borderLeftColor: '#8B5CF6',
  },
  assistantBubble: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderLeftWidth: 3,
    borderLeftColor: '#10B981',
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  messageAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageRole: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
    flex: 1,
  },
  messageTime: {
    fontSize: 11,
    color: '#6B7280',
  },
  messageContent: {
    fontSize: 14,
    color: '#E5E7EB',
    lineHeight: 20,
  },
  toolCallsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  toolCallsText: {
    fontSize: 12,
    color: '#8B5CF6',
  },
  toolsSection: {
    padding: 20,
    paddingTop: 0,
  },
  toolsList: {
    gap: 8,
  },
  toolItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1A1A2E',
    padding: 12,
    borderRadius: 8,
  },
  toolName: {
    fontSize: 14,
    color: '#FFFFFF',
  },
});