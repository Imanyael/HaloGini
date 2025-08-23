import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { 
  Globe, 
  CreditCard, 
  Mail, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Loader,
  ExternalLink 
} from 'lucide-react-native';

interface ToolActivity {
  id: string;
  type: 'browser' | 'payment' | 'email' | 'interfere';
  title: string;
  description: string;
  status: 'running' | 'success' | 'error';
  timestamp: Date;
  details?: any;
}

interface ToolActivityFeedProps {
  activities: ToolActivity[];
}

export const ToolActivityFeed: React.FC<ToolActivityFeedProps> = ({ activities }) => {
  const getIcon = (type: string, status: string) => {
    const iconProps = { size: 16, color: getStatusColor(status) };
    
    switch (type) {
      case 'browser': 
        return <Globe {...iconProps} />;
      case 'payment': 
        return <CreditCard {...iconProps} />;
      case 'email': 
        return <Mail {...iconProps} />;
      case 'interfere': 
        return <AlertTriangle {...iconProps} />;
      default: 
        return <Globe {...iconProps} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return '#F59E0B';
      case 'success': return '#10B981';
      case 'error': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getStatusIcon = (status: string) => {
    const color = getStatusColor(status);
    switch (status) {
      case 'running': return <Loader size={12} color={color} />;
      case 'success': return <CheckCircle size={12} color={color} />;
      case 'error': return <AlertTriangle size={12} color={color} />;
      default: return <Clock size={12} color={color} />;
    }
  };

  const formatTime = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    
    if (minutes > 0) {
      return `${minutes}m ago`;
    }
    return `${seconds}s ago`;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.filterContainer}>
        <TouchableOpacity style={[styles.filterButton, styles.filterButtonActive]}>
          <Text style={[styles.filterText, styles.filterTextActive]}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Globe size={14} color="#6B7280" />
          <Text style={styles.filterText}>Browser</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <CreditCard size={14} color="#6B7280" />
          <Text style={styles.filterText}>Payment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Mail size={14} color="#6B7280" />
          <Text style={styles.filterText}>Email</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.activitiesList}>
        {activities.map((activity) => (
          <TouchableOpacity key={activity.id} style={styles.activityItem}>
            <View style={styles.activityHeader}>
              <View style={styles.activityIcon}>
                {getIcon(activity.type, activity.status)}
              </View>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>{activity.title}</Text>
                <Text style={styles.activityDescription}>{activity.description}</Text>
              </View>
              <View style={styles.activityStatus}>
                {getStatusIcon(activity.status)}
                <ExternalLink size={12} color="#6B7280" />
              </View>
            </View>
            
            <View style={styles.activityFooter}>
              <Text style={styles.activityTime}>{formatTime(activity.timestamp)}</Text>
              <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(activity.status)}20` }]}>
                <Text style={[styles.statusText, { color: getStatusColor(activity.status) }]}>
                  {activity.status}
                </Text>
              </View>
            </View>

            {activity.status === 'running' && (
              <View style={styles.progressBar}>
                <View style={styles.progressFill} />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {activities.length === 0 && (
        <View style={styles.emptyState}>
          <Clock size={32} color="#6B7280" />
          <Text style={styles.emptyText}>No tool activity yet</Text>
          <Text style={styles.emptySubtext}>Tool calls will appear here as they execute</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#0F0F1A',
    borderWidth: 1,
    borderColor: '#2D2D44',
    gap: 4,
  },
  filterButtonActive: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    borderColor: '#8B5CF6',
  },
  filterText: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#8B5CF6',
  },
  activitiesList: {
    gap: 12,
  },
  activityItem: {
    backgroundColor: '#0F0F1A',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1A1A2E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  activityDescription: {
    color: '#9CA3AF',
    fontSize: 12,
    lineHeight: 16,
  },
  activityStatus: {
    alignItems: 'center',
    gap: 4,
  },
  activityFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityTime: {
    color: '#6B7280',
    fontSize: 11,
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  progressBar: {
    height: 2,
    backgroundColor: '#2D2D44',
    borderRadius: 1,
    marginTop: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '60%',
    backgroundColor: '#F59E0B',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 16,
    fontWeight: '500',
    marginTop: 12,
  },
  emptySubtext: {
    color: '#6B7280',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
});