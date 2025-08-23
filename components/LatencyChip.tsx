import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Wifi, WifiOff } from 'lucide-react-native';

interface LatencyChipProps {
  latency: number;
  threshold?: number;
}

export const LatencyChip: React.FC<LatencyChipProps> = ({ 
  latency, 
  threshold = 100 
}) => {
  const getLatencyColor = () => {
    if (latency < 50) return '#10B981';
    if (latency < threshold) return '#F59E0B';
    return '#EF4444';
  };

  const getLatencyStatus = () => {
    if (latency < 50) return 'Excellent';
    if (latency < threshold) return 'Good';
    return 'Poor';
  };

  return (
    <View style={[styles.container, { borderColor: getLatencyColor() }]}>
      {latency < threshold ? (
        <Wifi size={14} color={getLatencyColor()} />
      ) : (
        <WifiOff size={14} color={getLatencyColor()} />
      )}
      <Text style={[styles.latencyText, { color: getLatencyColor() }]}>
        {latency}ms
      </Text>
      <Text style={styles.statusText}>
        {getLatencyStatus()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    gap: 4,
  },
  latencyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statusText: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: '500',
  },
});