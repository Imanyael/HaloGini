import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mic, MicOff, Settings, Activity, Play } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { VoiceHUD } from '@/components/VoiceHUD';
import { DeviceSelector } from '@/components/DeviceSelector';
import { LatencyChip } from '@/components/LatencyChip';
import { ConsentBar } from '@/components/ConsentBar';

export default function VoiceLobbyScreen() {
  const router = useRouter();
  const [hasPermission, setHasPermission] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [latency, setLatency] = useState<number>(45);

  useEffect(() => {
    checkMicPermission();
    const interval = setInterval(() => {
      setLatency(Math.floor(Math.random() * 50) + 20);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const checkMicPermission = async () => {
    if (Platform.OS === 'web') {
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        setHasPermission(true);
      } catch {
        setHasPermission(false);
      }
    } else {
      setHasPermission(true);
    }
  };

  const startVAPISession = () => {
    const sessionId = Date.now().toString();
    router.push(`/session/${sessionId}`);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTranscript('Listening for voice input...');
    } else {
      setTranscript('Processing your request...');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Voice AI Agent</Text>
          <Text style={styles.subtitle}>Ready to assist with voice commands</Text>
        </View>

        <View style={styles.permissionCard}>
          {hasPermission ? (
            <View style={styles.permissionGranted}>
              <Mic size={24} color="#10B981" />
              <Text style={styles.permissionText}>Microphone access granted</Text>
            </View>
          ) : (
            <View style={styles.permissionDenied}>
              <MicOff size={24} color="#EF4444" />
              <Text style={styles.permissionText}>Microphone permission required</Text>
              <TouchableOpacity style={styles.permissionButton} onPress={checkMicPermission}>
                <Text style={styles.permissionButtonText}>Grant Permission</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <DeviceSelector />
        
        <View style={styles.metricsRow}>
          <LatencyChip latency={latency} />
          <View style={styles.statusChip}>
            <Activity size={16} color="#10B981" />
            <Text style={styles.statusText}>Connected</Text>
          </View>
        </View>

        <VoiceHUD 
          isRecording={isRecording}
          onToggleRecording={toggleRecording}
          hasPermission={hasPermission}
        />

        <View style={styles.transcriptPreview}>
          <Text style={styles.transcriptLabel}>Live Transcript</Text>
          <View style={styles.transcriptBox}>
            <Text style={styles.transcriptText}>
              {transcript || 'Your voice input will appear here...'}
            </Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.startButton, !hasPermission && styles.startButtonDisabled]} 
          onPress={startVAPISession}
          disabled={!hasPermission}
        >
          <Play size={20} color="#FFFFFF" />
          <Text style={styles.startButtonText}>Start with VAPI</Text>
        </TouchableOpacity>

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/projector')}>
            <Settings size={18} color="#8B5CF6" />
            <Text style={styles.actionText}>Projector Mode</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/ops' as any)}>
            <Activity size={18} color="#8B5CF6" />
            <Text style={styles.actionText}>Operator Console</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      <ConsentBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  permissionCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  permissionGranted: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  permissionDenied: {
    alignItems: 'center',
  },
  permissionText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginLeft: 10,
    fontWeight: '500',
  },
  permissionButton: {
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 15,
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  statusText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  transcriptPreview: {
    marginBottom: 30,
  },
  transcriptLabel: {
    color: '#9CA3AF',
    fontSize: 14,
    marginBottom: 10,
    fontWeight: '500',
  },
  transcriptBox: {
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 16,
    minHeight: 80,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  transcriptText: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 24,
  },
  startButton: {
    backgroundColor: '#8B5CF6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  startButtonDisabled: {
    backgroundColor: '#4B5563',
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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