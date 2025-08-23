import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Platform,
} from "react-native";
import { 
  User,
  Bell,
  Shield,
  Database,
  Key,
  Globe,
  HelpCircle,
  LogOut,
  ChevronRight,
  Zap,
  Server
} from "lucide-react-native";
import { useAgent } from "@/providers/AgentProvider";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

interface SettingItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
}

const SettingItem: React.FC<SettingItemProps> = ({ 
  icon, 
  title, 
  subtitle, 
  onPress, 
  rightElement 
}) => (
  <TouchableOpacity 
    style={styles.settingItem} 
    onPress={onPress}
    disabled={!onPress && !rightElement}
  >
    <View style={styles.settingIcon}>{icon}</View>
    <View style={styles.settingContent}>
      <Text style={styles.settingTitle}>{title}</Text>
      {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
    </View>
    {rightElement || (onPress && <ChevronRight size={20} color="#6B7280" />)}
  </TouchableOpacity>
);

export default function SettingsScreen() {
  const { settings, updateSettings } = useAgent();

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Logout", 
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.clear();
            router.replace('/');
          }
        }
      ]
    );
  };

  const handleClearCache = () => {
    Alert.alert(
      "Clear Cache",
      "This will clear all cached data. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Clear", 
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.removeItem('cache');
            Alert.alert("Success", "Cache cleared successfully");
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileSection}>
        <View style={styles.profileAvatar}>
          <User size={32} color="#FFFFFF" />
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Admin User</Text>
          <Text style={styles.profileEmail}>admin@agentcontrol.ai</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Agent Configuration</Text>
        <SettingItem
          icon={<Zap size={20} color="#8B5CF6" />}
          title="Primary Model"
          subtitle="GPT-5"
          onPress={() => Alert.alert("Model Settings", "Configure AI models in the web dashboard")}
        />
        <SettingItem
          icon={<Server size={20} color="#8B5CF6" />}
          title="Fallback Model"
          subtitle="Claude 4 Sonnet"
          onPress={() => Alert.alert("Model Settings", "Configure AI models in the web dashboard")}
        />
        <SettingItem
          icon={<Database size={20} color="#8B5CF6" />}
          title="Supabase Connection"
          subtitle="Connected"
          rightElement={
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
            </View>
          }
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <SettingItem
          icon={<Bell size={20} color="#8B5CF6" />}
          title="Push Notifications"
          subtitle="Get alerts for new sessions"
          rightElement={
            <Switch
              value={settings.notifications}
              onValueChange={(value) => updateSettings({ notifications: value })}
              trackColor={{ false: "#3A3A4E", true: "#8B5CF6" }}
              thumbColor="#FFFFFF"
            />
          }
        />
        <SettingItem
          icon={<Bell size={20} color="#8B5CF6" />}
          title="Email Alerts"
          subtitle="Receive system alerts via email"
          rightElement={
            <Switch
              value={settings.emailAlerts}
              onValueChange={(value) => updateSettings({ emailAlerts: value })}
              trackColor={{ false: "#3A3A4E", true: "#8B5CF6" }}
              thumbColor="#FFFFFF"
            />
          }
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security</Text>
        <SettingItem
          icon={<Shield size={20} color="#8B5CF6" />}
          title="Two-Factor Authentication"
          subtitle="Not configured"
          onPress={() => Alert.alert("2FA", "Configure 2FA in the web dashboard")}
        />
        <SettingItem
          icon={<Key size={20} color="#8B5CF6" />}
          title="API Keys"
          subtitle="Manage service integrations"
          onPress={() => Alert.alert("API Keys", "Manage API keys in the web dashboard")}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>System</Text>
        <SettingItem
          icon={<Database size={20} color="#8B5CF6" />}
          title="Clear Cache"
          subtitle="Free up storage space"
          onPress={handleClearCache}
        />
        <SettingItem
          icon={<Globe size={20} color="#8B5CF6" />}
          title="Language"
          subtitle="English"
          onPress={() => Alert.alert("Language", "Language settings coming soon")}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <SettingItem
          icon={<HelpCircle size={20} color="#8B5CF6" />}
          title="Help & Support"
          onPress={() => Alert.alert("Support", "Visit support.agentcontrol.ai")}
        />
        <SettingItem
          icon={<Globe size={20} color="#8B5CF6" />}
          title="Version"
          subtitle="1.0.0"
        />
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <LogOut size={20} color="#EF4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Agent Control Center v1.0.0</Text>
        <Text style={styles.footerSubtext}>Powered by GPT-5 & Claude 4</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A3E',
  },
  profileAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  statusBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    marginHorizontal: 20,
    marginTop: 32,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#EF4444',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  footerText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#4B5563',
  },
});