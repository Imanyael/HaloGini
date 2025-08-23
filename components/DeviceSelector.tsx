import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Headphones, Smartphone, Monitor } from 'lucide-react-native';

interface Device {
  id: string;
  name: string;
  type: 'microphone' | 'speaker' | 'camera';
  isActive: boolean;
}

export const DeviceSelector: React.FC = () => {
  const [selectedMic, setSelectedMic] = React.useState<string>('default');
  const [selectedSpeaker, setSelectedSpeaker] = React.useState<string>('default');

  const microphones: Device[] = [
    { id: 'default', name: 'Default Microphone', type: 'microphone', isActive: true },
    { id: 'bluetooth', name: 'AirPods Pro', type: 'microphone', isActive: false },
    { id: 'usb', name: 'USB Microphone', type: 'microphone', isActive: false },
  ];

  const speakers: Device[] = [
    { id: 'default', name: 'Default Speaker', type: 'speaker', isActive: true },
    { id: 'bluetooth', name: 'AirPods Pro', type: 'speaker', isActive: false },
    { id: 'hdmi', name: 'HDMI Audio', type: 'speaker', isActive: false },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Audio Devices</Text>
      
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Headphones size={16} color="#8B5CF6" />
          <Text style={styles.sectionTitle}>Microphone</Text>
        </View>
        
        {microphones.map((device) => (
          <TouchableOpacity
            key={device.id}
            style={[styles.deviceItem, selectedMic === device.id && styles.deviceItemActive]}
            onPress={() => setSelectedMic(device.id)}
          >
            <View style={styles.deviceInfo}>
              <Text style={[styles.deviceName, selectedMic === device.id && styles.deviceNameActive]}>
                {device.name}
              </Text>
              {device.isActive && (
                <View style={styles.activeIndicator}>
                  <Text style={styles.activeText}>Active</Text>
                </View>
              )}
            </View>
            <View style={[styles.radio, selectedMic === device.id && styles.radioActive]} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Smartphone size={16} color="#8B5CF6" />
          <Text style={styles.sectionTitle}>Speaker</Text>
        </View>
        
        {speakers.map((device) => (
          <TouchableOpacity
            key={device.id}
            style={[styles.deviceItem, selectedSpeaker === device.id && styles.deviceItemActive]}
            onPress={() => setSelectedSpeaker(device.id)}
          >
            <View style={styles.deviceInfo}>
              <Text style={[styles.deviceName, selectedSpeaker === device.id && styles.deviceNameActive]}>
                {device.name}
              </Text>
              {device.isActive && (
                <View style={styles.activeIndicator}>
                  <Text style={styles.activeText}>Active</Text>
                </View>
              )}
            </View>
            <View style={[styles.radio, selectedSpeaker === device.id && styles.radioActive]} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#8B5CF6',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  deviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
  },
  deviceItemActive: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderWidth: 1,
    borderColor: '#8B5CF6',
  },
  deviceInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  deviceNameActive: {
    color: '#8B5CF6',
  },
  activeIndicator: {
    backgroundColor: '#10B981',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  activeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#6B7280',
  },
  radioActive: {
    borderColor: '#8B5CF6',
    backgroundColor: '#8B5CF6',
  },
});