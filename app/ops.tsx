import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Activity, AlertCircle, CheckCircle, Clock, RefreshCw } from 'lucide-react-native';

interface LogEntry {
  id: string;
  timestamp: Date;
  level: 'info' | 'warning' | 'error' | 'success';
  source: string;
  message: string;
  details?: any;
}

interface ToolCall {
  id: string;
  tool: string;
  status: 'pending' | 'success' | 'error' | 'retrying';
  timestamp: Date;
  duration?: number;
  error?: string;
}

export default function OperatorConsoleScreen() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [toolCalls, setToolCalls] = useState<ToolCall[]>([]);
  const [isConnected, setIsConnected] = useState<boolean>(true);

  useEffect(() => {
    const mockLogs: LogEntry[] = [
      {
        id: '1',
        timestamp: new Date(),
        level: 'info',
        source: 'VAPI',
        message: 'Voice session started',
      },
      {
        id: '2',
        timestamp: new Date(Date.now() - 30000),
        level: 'success',
        source: 'GPT-5',
        message: 'Tool call completed successfully',
      },
      {
        id: '3',
        timestamp: new Date(Date.now() - 60000),
        level: 'warning',
        source: 'Interfere',
        message: 'Retry attempt initiated',
      },
    ];

    const mockToolCalls: ToolCall[] = [
      {
        id: '1',
        tool: 'Browser Use',
        status: 'success',
        timestamp: new Date(),
        duration: 1200,
      },
      {
        id: '2',
        tool: 'Autumn Payment',
        status: 'pending',
        timestamp: new Date(Date.now() - 15000),
      },
      {
        id: '3',
        tool: 'AgentMail',
        status: 'error',
        timestamp: new Date(Date.now() - 45000),
        error: 'Authentication failed',
      },
    ];

    setLogs(mockLogs);
    setToolCalls(mockToolCalls);
  }, []);

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'success': return <CheckCircle size={16} color="#10B981" />;
      case 'warning': return <AlertCircle size={16} color="#F59E0B" />;
      case 'error': return <AlertCircle size={16} color="#EF4444" />;
      default: return <Activity size={16} color="#6B7280" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle size={16} color="#10B981" />;
      case 'error': return <AlertCircle size={16} color="#EF4444" />;
      case 'retrying': return <RefreshCw size={16} color="#F59E0B" />;
      default: return <Clock size={16} color="#6B7280" />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Operator Console</Text>
        <View style={styles.statusIndicator}>
          <View style={[styles.statusDot, { backgroundColor: isConnected ? '#10B981' : '#EF4444' }]} />
          <Text style={styles.statusText}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </Text>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tool Call Timeline</Text>
          <View style={styles.card}>
            {toolCalls.map((call) => (
              <View key={call.id} style={styles.toolCallItem}>
                <View style={styles.toolCallHeader}>
                  {getStatusIcon(call.status)}
                  <Text style={styles.toolCallName}>{call.tool}</Text>
                  <Text style={styles.toolCallTime}>
                    {call.timestamp.toLocaleTimeString()}
                  </Text>
                </View>
                {call.duration && (
                  <Text style={styles.toolCallDuration}>
                    Duration: {call.duration}ms
                  </Text>
                )}
                {call.error && (
                  <Text style={styles.toolCallError}>
                    Error: {call.error}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Real-time Logs</Text>
          <View style={styles.card}>
            {logs.map((log) => (
              <View key={log.id} style={styles.logItem}>
                <View style={styles.logHeader}>
                  {getLevelIcon(log.level)}
                  <Text style={styles.logSource}>{log.source}</Text>
                  <Text style={styles.logTime}>
                    {log.timestamp.toLocaleTimeString()}
                  </Text>
                </View>
                <Text style={styles.logMessage}>{log.message}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionButton}>
              <RefreshCw size={20} color="#8B5CF6" />
              <Text style={styles.actionText}>Retry Failed</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <Activity size={20} color="#8B5CF6" />
              <Text style={styles.actionText}>Clear Logs</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  toolCallItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
  },
  toolCallHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  toolCallName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
    flex: 1,
  },
  toolCallTime: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  toolCallDuration: {
    color: '#9CA3AF',
    fontSize: 12,
    marginLeft: 24,
  },
  toolCallError: {
    color: '#EF4444',
    fontSize: 12,
    marginLeft: 24,
  },
  logItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
  },
  logHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  logSource: {
    color: '#8B5CF6',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
    flex: 1,
  },
  logTime: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  logMessage: {
    color: '#FFFFFF',
    fontSize: 14,
    marginLeft: 24,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#1A1A2E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  actionText: {
    color: '#8B5CF6',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
});