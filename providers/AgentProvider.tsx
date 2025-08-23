import React, { useState, useEffect, useCallback } from 'react';
import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface AgentSettings {
  notifications: boolean;
  emailAlerts: boolean;
  primaryModel: string;
  fallbackModel: string;
}

interface DashboardStats {
  activeSessions: number;
  totalRevenue: number;
  messagesToday: number;
  emailsSent: number;
}

interface AgentContextType {
  settings: AgentSettings;
  updateSettings: (updates: Partial<AgentSettings>) => void;
  stats: DashboardStats;
  fetchDashboardStats: () => Promise<void>;
  isLoading: boolean;
}

const SETTINGS_KEY = 'agent_settings';
const STATS_KEY = 'dashboard_stats';

export const [AgentProvider, useAgent] = createContextHook<AgentContextType>(() => {
  const queryClient = useQueryClient();
  
  const [settings, setSettings] = useState<AgentSettings>({
    notifications: true,
    emailAlerts: false,
    primaryModel: 'GPT-5',
    fallbackModel: 'Claude 4 Sonnet',
  });

  const [stats, setStats] = useState<DashboardStats>({
    activeSessions: 0,
    totalRevenue: 0,
    messagesToday: 0,
    emailsSent: 0,
  });

  // Load settings from AsyncStorage
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const stored = await AsyncStorage.getItem(SETTINGS_KEY);
        if (stored) {
          setSettings(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Failed to load settings:', error);
      }
    };
    loadSettings();
  }, []);

  // Fetch dashboard stats
  const { isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      // Mock API call - replace with actual endpoint
      const mockStats: DashboardStats = {
        activeSessions: 3,
        totalRevenue: 15234.56,
        messagesToday: 142,
        emailsSent: 89,
      };
      
      setStats(mockStats);
      await AsyncStorage.setItem(STATS_KEY, JSON.stringify(mockStats));
      return mockStats;
    },
    staleTime: 30000, // 30 seconds
    refetchInterval: 60000, // 1 minute
  });

  // Update settings mutation
  const settingsMutation = useMutation({
    mutationFn: async (updates: Partial<AgentSettings>) => {
      const newSettings = { ...settings, ...updates };
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
      return newSettings;
    },
    onSuccess: (newSettings) => {
      setSettings(newSettings);
    },
  });

  const updateSettings = useCallback((updates: Partial<AgentSettings>) => {
    settingsMutation.mutate(updates);
  }, [settingsMutation]);

  const fetchDashboardStats = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
  }, [queryClient]);

  return {
    settings,
    updateSettings,
    stats,
    fetchDashboardStats,
    isLoading,
  };
});