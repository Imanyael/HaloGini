import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { X, Monitor, Maximize, Settings } from 'lucide-react-native';
import { ProjectorScene } from '@/components/ProjectorScene';

const { width, height } = Dimensions.get('window');

export default function ProjectorModeScreen() {
  const router = useRouter();
  const [isDualProjector, setIsDualProjector] = useState<boolean>(false);
  const [currentCaption, setCurrentCaption] = useState<string>('');
  const [resultCards, setResultCards] = useState<any[]>([]);

  useEffect(() => {
    // Mock live captions
    const captions = [
      'Welcome to the voice AI demonstration',
      'I can help you with various tasks using voice commands',
      'Let me show you how I can search for information',
      'Processing your request using multiple AI tools...',
    ];

    let index = 0;
    const interval = setInterval(() => {
      setCurrentCaption(captions[index % captions.length]);
      index++;
    }, 3000);

    // Mock result cards
    setResultCards([
      {
        id: '1',
        type: 'search',
        title: 'Restaurant Search Results',
        content: 'Found 5 highly-rated Italian restaurants in San Francisco',
        timestamp: new Date(),
      },
      {
        id: '2',
        type: 'payment',
        title: 'Payment Processed',
        content: '$49.99 charged to card ending in 4242',
        timestamp: new Date(),
      },
    ]);

    return () => clearInterval(interval);
  }, []);

  const toggleDualProjector = () => {
    setIsDualProjector(!isDualProjector);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton} onPress={() => router.back()}>
            <X size={20} color="#FFFFFF" />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>Projector Mode</Text>
          
          <View style={styles.headerActions}>
            <TouchableOpacity 
              style={[styles.headerButton, isDualProjector && styles.headerButtonActive]}
              onPress={toggleDualProjector}
            >
              <Monitor size={20} color="#FFFFFF" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.headerButton}>
              <Maximize size={20} color="#FFFFFF" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.headerButton}>
              <Settings size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        <ProjectorScene
          isDualProjector={isDualProjector}
          currentCaption={currentCaption}
          resultCards={resultCards}
        />

        <View style={styles.footer}>
          <View style={styles.statusIndicators}>
            <View style={styles.indicator}>
              <View style={[styles.indicatorDot, { backgroundColor: '#10B981' }]} />
              <Text style={styles.indicatorText}>Live</Text>
            </View>
            
            <View style={styles.indicator}>
              <View style={[styles.indicatorDot, { backgroundColor: '#F59E0B' }]} />
              <Text style={styles.indicatorText}>Recording</Text>
            </View>
            
            <View style={styles.indicator}>
              <View style={[styles.indicatorDot, { backgroundColor: '#8B5CF6' }]} />
              <Text style={styles.indicatorText}>AI Active</Text>
            </View>
          </View>

          <Text style={styles.footerText}>
            Press ESC to exit • Space for push-to-talk • G+B for browser panel
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerButtonActive: {
    backgroundColor: '#8B5CF6',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  footer: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#1F2937',
  },
  statusIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 8,
  },
  indicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  indicatorText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  footerText: {
    color: '#9CA3AF',
    fontSize: 11,
    textAlign: 'center',
  },
});