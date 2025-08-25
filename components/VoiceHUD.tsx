import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Platform } from 'react-native';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface VoiceHUDProps {
  isRecording: boolean;
  onToggleRecording: () => void;
  hasPermission: boolean;
  volume?: number;
  networkJitter?: number;
}

export const VoiceHUD: React.FC<VoiceHUDProps> = ({
  isRecording,
  onToggleRecording,
  hasPermission,
  volume = 0,
  networkJitter = 0,
}) => {
  const [pulseAnim] = useState(new Animated.Value(1));
  const [vuMeterAnim] = useState(new Animated.Value(0));
  const [state, setState] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const pulseLoopRef = useRef<Animated.CompositeAnimation | null>(null);
  const vuLoopRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    if (isRecording) {
      setState('listening');
      // Prevent duplicate loops by stopping any existing ones first
      if (pulseLoopRef.current && (pulseLoopRef.current as any).stop) {
        (pulseLoopRef.current as any).stop();
      }
      if (vuLoopRef.current && (vuLoopRef.current as any).stop) {
        (vuLoopRef.current as any).stop();
      }
      pulseLoopRef.current = startPulseAnimation();
      vuLoopRef.current = startVUMeterAnimation();
    } else {
      setState('idle');
      if (pulseLoopRef.current && (pulseLoopRef.current as any).stop) {
        (pulseLoopRef.current as any).stop();
        pulseLoopRef.current = null;
      }
      if (vuLoopRef.current && (vuLoopRef.current as any).stop) {
        (vuLoopRef.current as any).stop();
        vuLoopRef.current = null;
      }
      stopAnimations();
    }
  }, [isRecording]);

  const startPulseAnimation = () => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return loop;
  };

  const startVUMeterAnimation = () => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(vuMeterAnim, {
          toValue: Math.random() * 0.8 + 0.2,
          duration: 100,
          useNativeDriver: false,
        }),
      ])
    );
    loop.start();
    return loop;
  };

  const stopAnimations = () => {
    // Stop any running animations and reset safely
    pulseAnim.stopAnimation();
    vuMeterAnim.stopAnimation();
    Animated.timing(pulseAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  // Cleanup on unmount to avoid animation leaks
  useEffect(() => {
    return () => {
      try { pulseLoopRef.current && (pulseLoopRef.current as any).stop && (pulseLoopRef.current as any).stop(); } catch {}
      try { vuLoopRef.current && (vuLoopRef.current as any).stop && (vuLoopRef.current as any).stop(); } catch {}
      stopAnimations();
    };
  }, []);

  const getStateColor = () => {
    switch (state) {
      case 'listening': return '#10B981';
      case 'thinking': return '#F59E0B';
      case 'speaking': return '#3B82F6';
      default: return '#6B7280';
    }
  };

  const getStateText = () => {
    switch (state) {
      case 'listening': return 'Listening...';
      case 'thinking': return 'Processing...';
      case 'speaking': return 'Speaking...';
      default: return 'Ready';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.hudCard}>
        <View style={styles.stateIndicator}>
          <View style={[styles.stateDot, { backgroundColor: getStateColor() }]} />
          <Text style={styles.stateText}>{getStateText()}</Text>
        </View>

        <Animated.View style={[styles.micContainer, { transform: [{ scale: pulseAnim }] }]}>
          <TouchableOpacity
            style={[styles.micButton, !hasPermission && styles.micButtonDisabled]}
            onPress={onToggleRecording}
            disabled={!hasPermission}
          >
            <LinearGradient
              colors={isRecording ? ['#10B981', '#059669'] : ['#8B5CF6', '#7C3AED']}
              style={styles.micGradient}
            >
              {isRecording ? (
                <Mic size={32} color="#FFFFFF" />
              ) : (
                <MicOff size={32} color="#FFFFFF" />
              )}
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.vuMeter}>
          <Text style={styles.vuLabel}>Volume</Text>
          <View style={styles.vuBarContainer}>
            {Array.from({ length: 10 }).map((_, i) => (
              <Animated.View
                key={i}
                style={[
                  styles.vuBar,
                  {
                    opacity: vuMeterAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [i < 3 ? 0.3 : 0.1, i < 7 ? 1 : 0.3],
                    }),
                    backgroundColor: i < 6 ? '#10B981' : i < 8 ? '#F59E0B' : '#EF4444',
                  },
                ]}
              />
            ))}
          </View>
        </View>

        {networkJitter > 0 && (
          <View style={styles.networkChip}>
            <Text style={styles.networkText}>Jitter: {networkJitter}ms</Text>
          </View>
        )}

        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlButton}>
            <Volume2 size={20} color="#8B5CF6" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.controlButton}>
            <VolumeX size={20} color="#8B5CF6" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 30,
  },
  hudCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2D2D44',
    minWidth: 280,
  },
  stateIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stateDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  stateText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  micContainer: {
    marginBottom: 20,
  },
  micButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
  },
  micButtonDisabled: {
    opacity: 0.5,
  },
  micGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  vuMeter: {
    alignItems: 'center',
    marginBottom: 20,
  },
  vuLabel: {
    color: '#9CA3AF',
    fontSize: 12,
    marginBottom: 8,
  },
  vuBarContainer: {
    flexDirection: 'row',
    gap: 2,
    alignItems: 'flex-end',
  },
  vuBar: {
    width: 3,
    height: 20,
    borderRadius: 1.5,
  },
  networkChip: {
    backgroundColor: '#374151',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 16,
  },
  networkText: {
    color: '#F59E0B',
    fontSize: 10,
    fontWeight: '600',
  },
  controls: {
    flexDirection: 'row',
    gap: 16,
  },
  controlButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#8B5CF6',
  },
});