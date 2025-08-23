import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  TextInput,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { 
  Search, 
  Mic, 
  Clock, 
  User,
  ChevronRight,
  Filter
} from "lucide-react-native";
import { useQuery } from "@tanstack/react-query";
import { LinearGradient } from "expo-linear-gradient";

interface Session {
  id: string;
  userId: string;
  userName: string;
  startedAt: string;
  endedAt?: string;
  duration: number;
  messageCount: number;
  toolsUsed: string[];
  status: 'active' | 'completed' | 'error';
  model: 'GPT-5' | 'Claude 4';
}

const SessionCard: React.FC<{ session: Session }> = ({ session }) => {
  const getStatusColor = () => {
    switch (session.status) {
      case 'active': return '#10B981';
      case 'completed': return '#8B5CF6';
      case 'error': return '#EF4444';
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <TouchableOpacity 
      style={styles.sessionCard}
      onPress={() => router.push(`/session/${session.id}`)}
    >
      <View style={styles.sessionHeader}>
        <View style={styles.sessionUser}>
          <View style={styles.userAvatar}>
            <User size={16} color="#FFFFFF" />
          </View>
          <View>
            <Text style={styles.userName}>{session.userName}</Text>
            <Text style={styles.sessionId}>Session #{session.id.slice(0, 8)}</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + '20' }]}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
          <Text style={[styles.statusText, { color: getStatusColor() }]}>
            {session.status}
          </Text>
        </View>
      </View>

      <View style={styles.sessionStats}>
        <View style={styles.statItem}>
          <Clock size={14} color="#6B7280" />
          <Text style={styles.statText}>{formatDuration(session.duration)}</Text>
        </View>
        <View style={styles.statItem}>
          <Mic size={14} color="#6B7280" />
          <Text style={styles.statText}>{session.messageCount} messages</Text>
        </View>
        <View style={styles.modelBadge}>
          <Text style={styles.modelText}>{session.model}</Text>
        </View>
      </View>

      {session.toolsUsed.length > 0 && (
        <View style={styles.toolsContainer}>
          <Text style={styles.toolsLabel}>Tools used:</Text>
          <View style={styles.toolsList}>
            {session.toolsUsed.slice(0, 3).map((tool, index) => (
              <View key={index} style={styles.toolBadge}>
                <Text style={styles.toolText}>{tool}</Text>
              </View>
            ))}
            {session.toolsUsed.length > 3 && (
              <Text style={styles.moreTools}>+{session.toolsUsed.length - 3}</Text>
            )}
          </View>
        </View>
      )}

      <ChevronRight 
        size={20} 
        color="#6B7280" 
        style={styles.chevron}
      />
    </TouchableOpacity>
  );
};

export default function SessionsScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const { data: sessions, refetch } = useQuery({
    queryKey: ['sessions', searchQuery],
    queryFn: async () => {
      // Mock data - replace with actual API call
      const mockSessions: Session[] = [
        {
          id: '1247abc',
          userId: 'user123',
          userName: 'John Doe',
          startedAt: new Date().toISOString(),
          duration: 245,
          messageCount: 12,
          toolsUsed: ['Browser Use', 'AgentMail', 'Autumn'],
          status: 'active',
          model: 'GPT-5',
        },
        {
          id: '1246def',
          userId: 'user456',
          userName: 'Jane Smith',
          startedAt: new Date(Date.now() - 3600000).toISOString(),
          endedAt: new Date(Date.now() - 1800000).toISOString(),
          duration: 1800,
          messageCount: 45,
          toolsUsed: ['Kernel', 'Dedalus', 'Claude 4', 'Interfere'],
          status: 'completed',
          model: 'Claude 4',
        },
        {
          id: '1245ghi',
          userId: 'user789',
          userName: 'Bob Wilson',
          startedAt: new Date(Date.now() - 7200000).toISOString(),
          endedAt: new Date(Date.now() - 6000000).toISOString(),
          duration: 720,
          messageCount: 28,
          toolsUsed: ['Browser Use'],
          status: 'error',
          model: 'GPT-5',
        },
      ];

      if (searchQuery) {
        return mockSessions.filter(s => 
          s.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.id.includes(searchQuery)
        );
      }
      return mockSessions;
    },
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const activeSessions = sessions?.filter(s => s.status === 'active').length || 0;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1A1A2E', '#0A0A0F']}
        style={styles.headerGradient}
      >
        <View style={styles.searchContainer}>
          <Search size={20} color="#6B7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search sessions..."
            placeholderTextColor="#6B7280"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterButton}>
            <Filter size={20} color="#8B5CF6" />
          </TouchableOpacity>
        </View>

        {activeSessions > 0 && (
          <View style={styles.activeIndicator}>
            <View style={styles.activeDot} />
            <Text style={styles.activeText}>
              {activeSessions} active session{activeSessions !== 1 ? 's' : ''}
            </Text>
          </View>
        )}
      </LinearGradient>

      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SessionCard session={item} />}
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
            <Mic size={48} color="#6B7280" />
            <Text style={styles.emptyTitle}>No sessions found</Text>
            <Text style={styles.emptyText}>
              {searchQuery ? 'Try adjusting your search' : 'Voice sessions will appear here'}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#FFFFFF',
  },
  filterButton: {
    padding: 4,
  },
  activeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  activeText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '500',
  },
  listContent: {
    padding: 20,
    gap: 12,
  },
  sessionCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    padding: 16,
    position: 'relative',
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sessionUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  userAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  sessionId: {
    fontSize: 12,
    color: '#6B7280',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  sessionStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  modelBadge: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  modelText: {
    fontSize: 11,
    color: '#8B5CF6',
    fontWeight: '600',
  },
  toolsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toolsLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  toolsList: {
    flexDirection: 'row',
    gap: 6,
    flex: 1,
  },
  toolBadge: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  toolText: {
    fontSize: 11,
    color: '#94A3B8',
  },
  moreTools: {
    fontSize: 11,
    color: '#6B7280',
    alignSelf: 'center',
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