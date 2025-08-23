import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface ResultCardData {
  id: string;
  type: string;
  title: string;
  content: string;
  timestamp: Date;
}

interface ProjectorSceneProps {
  isDualProjector: boolean;
  currentCaption: string;
  resultCards: ResultCardData[];
}

export const ProjectorScene: React.FC<ProjectorSceneProps> = ({
  isDualProjector,
  currentCaption,
  resultCards,
}) => {
  if (isDualProjector) {
    return (
      <View style={styles.dualProjectorContainer}>
        <View style={styles.leftProjector}>
          <View style={styles.captionsContainer}>
            <Text style={styles.captionsTitle}>Live Captions</Text>
            <View style={styles.captionBox}>
              <Text style={styles.captionText}>{currentCaption}</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.rightProjector}>
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Results & Media</Text>
            <ScrollView style={styles.resultsList}>
              {resultCards.map((card) => (
                <ResultCardComponent key={card.id} card={card} />
              ))}
            </ScrollView>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.singleProjectorContainer}>
      <View style={styles.captionsSection}>
        <Text style={styles.captionsTitle}>Live Captions</Text>
        <View style={styles.captionBox}>
          <Text style={styles.captionText}>{currentCaption}</Text>
        </View>
      </View>
      
      <View style={styles.resultsSection}>
        <Text style={styles.resultsTitle}>Results</Text>
        <ScrollView horizontal style={styles.horizontalResultsList}>
          {resultCards.map((card) => (
            <ResultCardComponent key={card.id} card={card} horizontal />
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

interface ResultCardProps {
  card: ResultCardData;
  horizontal?: boolean;
}

const ResultCardComponent: React.FC<ResultCardProps> = ({ card, horizontal = false }) => {
  const getCardGradient = (type: string): readonly [string, string] => {
    switch (type) {
      case 'search': return ['#8B5CF6', '#7C3AED'] as const;
      case 'payment': return ['#10B981', '#059669'] as const;
      case 'email': return ['#3B82F6', '#2563EB'] as const;
      default: return ['#6B7280', '#4B5563'] as const;
    }
  };

  return (
    <LinearGradient
      colors={getCardGradient(card.type)}
      style={[styles.resultCard, horizontal && styles.resultCardHorizontal]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Text style={styles.resultCardTitle}>{card.title}</Text>
      <Text style={styles.resultCardContent}>{card.content}</Text>
      <Text style={styles.resultCardTime}>
        {card.timestamp.toLocaleTimeString()}
      </Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  dualProjectorContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  leftProjector: {
    flex: 1,
    backgroundColor: '#0A0A0F',
    padding: 40,
    justifyContent: 'center',
  },
  rightProjector: {
    flex: 1,
    backgroundColor: '#1A1A2E',
    padding: 40,
  },
  singleProjectorContainer: {
    flex: 1,
    backgroundColor: '#0A0A0F',
    padding: 40,
  },
  captionsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  captionsSection: {
    flex: 2,
    justifyContent: 'center',
    marginBottom: 40,
  },
  captionsTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },
  captionBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    padding: 40,
    borderWidth: 2,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  captionText: {
    color: '#FFFFFF',
    fontSize: 28,
    lineHeight: 40,
    textAlign: 'center',
    fontWeight: '500',
  },
  resultsContainer: {
    flex: 1,
  },
  resultsSection: {
    flex: 1,
  },
  resultsTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  resultsList: {
    flex: 1,
  },
  horizontalResultsList: {
    flex: 1,
  },
  resultCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    minHeight: 120,
  },
  resultCardHorizontal: {
    marginRight: 16,
    marginBottom: 0,
    width: 280,
  },
  resultCardTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  resultCardContent: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
  },
  resultCardTime: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginTop: 8,
  },
});