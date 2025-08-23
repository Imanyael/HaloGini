import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { User, Bot, Copy, Clock } from 'lucide-react-native';

interface ConversationTurn {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  model?: 'GPT-5' | 'Claude 4 Sonnet';
  toolCalls?: string[];
}

interface TurnListProps {
  turns: ConversationTurn[];
}

export const TurnList: React.FC<TurnListProps> = ({ turns }) => {
  const copyToClipboard = (content: string) => {
    console.log('Copying to clipboard:', content);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {turns.map((turn) => (
        <View key={turn.id} style={styles.turnContainer}>
          <View style={styles.turnHeader}>
            <View style={styles.roleContainer}>
              <View style={[
                styles.roleIcon,
                { backgroundColor: turn.role === 'user' ? '#8B5CF6' : '#10B981' }
              ]}>
                {turn.role === 'user' ? (
                  <User size={14} color="#FFFFFF" />
                ) : (
                  <Bot size={14} color="#FFFFFF" />
                )}
              </View>
              <Text style={styles.roleName}>
                {turn.role === 'user' ? 'User' : 'Assistant'}
              </Text>
              {turn.model && (
                <View style={styles.modelBadge}>
                  <Text style={styles.modelText}>{turn.model}</Text>
                </View>
              )}
            </View>
            
            <View style={styles.turnActions}>
              <View style={styles.timestampContainer}>
                <Clock size={12} color="#6B7280" />
                <Text style={styles.timestamp}>
                  {turn.timestamp.toLocaleTimeString()}
                </Text>
              </View>
              <TouchableOpacity 
                style={styles.copyButton}
                onPress={() => copyToClipboard(turn.content)}
              >
                <Copy size={14} color="#8B5CF6" />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.turnContent}>{turn.content}</Text>

          {turn.toolCalls && turn.toolCalls.length > 0 && (
            <View style={styles.toolCallsContainer}>
              <Text style={styles.toolCallsLabel}>Tools used:</Text>
              <View style={styles.toolCallsList}>
                {turn.toolCalls.map((tool, index) => (
                  <View key={index} style={styles.toolCallBadge}>
                    <Text style={styles.toolCallText}>{tool}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  turnContainer: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#0F0F1A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  turnHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  roleIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  roleName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  modelBadge: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  modelText: {
    color: '#8B5CF6',
    fontSize: 10,
    fontWeight: '500',
  },
  turnActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timestampContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timestamp: {
    color: '#6B7280',
    fontSize: 11,
  },
  copyButton: {
    padding: 4,
  },
  turnContent: {
    color: '#E5E7EB',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  toolCallsContainer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#2D2D44',
  },
  toolCallsLabel: {
    color: '#9CA3AF',
    fontSize: 12,
    marginBottom: 4,
  },
  toolCallsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  toolCallBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  toolCallText: {
    color: '#3B82F6',
    fontSize: 10,
    fontWeight: '500',
  },
});