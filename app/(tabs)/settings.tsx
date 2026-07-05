import { useMemo } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ActivityIndicator,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/contexts/theme-context';
import { useAuth } from '@/contexts/auth-context';
import { useGitHub } from '@/hooks/use-github';
import { useRouter } from 'expo-router';
const PADDING = 16;

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { colors: cp, scheme, toggle } = useTheme();
  const styles = useMemo(() => makeStyles(cp), [cp]);
  const { user, loading } = useGitHub();
  const { signOut } = useAuth();
  const router = useRouter();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>GitView</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerBtn}>
            <MaterialIcons name="notifications" size={20} color={cp.onSurfaceVariant} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.avatarSmall}>
            <Text style={styles.avatarText}>CP</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>Settings</Text>

        {loading ? (
          <ActivityIndicator color={cp.primary} size="large" />
        ) : user ? (
          <>
            <View style={styles.userCard}>
              <View style={styles.userInfo}>
                <View style={styles.userAvatar}>
                  <MaterialIcons name="person" size={28} color={cp.primary} />
                </View>
                <View>
                  <Text style={styles.userName}>
                    {user.name || user.login}
                  </Text>
                  <Text style={styles.userEmail}>@{user.login}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.logoutBtn}
                onPress={() => { signOut(); router.replace('/'); }}
              >
                <Text style={styles.logoutText}>Log Out</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionLabel}>Profile</Text>
              </View>
              <View style={styles.profileRow}>
                <Text style={styles.profileRowLabel}>Repositories</Text>
                <Text style={styles.profileRowValue}>{user.public_repos}</Text>
              </View>
              <View style={styles.infoDivider} />
              <View style={styles.profileRow}>
                <Text style={styles.profileRowLabel}>Followers</Text>
                <Text style={styles.profileRowValue}>{user.followers}</Text>
              </View>
              <View style={styles.infoDivider} />
              <View style={styles.profileRow}>
                <Text style={styles.profileRowLabel}>Following</Text>
                <Text style={styles.profileRowValue}>{user.following}</Text>
              </View>
              <View style={styles.infoDivider} />
              <View style={styles.profileRow}>
                <Text style={styles.profileRowLabel}>Member since</Text>
                <Text style={styles.profileRowValue}>
                  {new Date(user.created_at).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </>
        ) : null}

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>Appearance</Text>
          </View>
          <View style={styles.sectionRow}>
            <View style={styles.rowLeft}>
              <MaterialIcons name="dark-mode" size={20} color={cp.onSurfaceVariant} />
              <Text style={styles.rowText}>Dark Mode</Text>
            </View>
            <Switch
              value={scheme === 'dark'}
              onValueChange={toggle}
              trackColor={{ false: cp.outlineVariant, true: '#1f6feb' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionLabel}>API Configuration</Text>
            </View>
            <View style={styles.apiStatus}>
              <View style={styles.apiDot} />
              <Text style={styles.apiStatusText}>Active</Text>
            </View>
          </View>
          <View style={styles.apiCard}>
            <View style={styles.apiCardLeft}>
              <MaterialIcons name="api" size={24} color={cp.primary} />
              <View>
                <Text style={styles.apiLabel}>Connected to GitHub REST API</Text>
                <Text style={styles.apiInstance}>Instance: api.github.com</Text>
              </View>
            </View>
            <MaterialIcons name="chevron-right" size={20} color={cp.onSurfaceVariant} />
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>Information</Text>
          </View>
          <TouchableOpacity style={styles.infoRow}>
            <Text style={styles.infoText}>Privacy Policy</Text>
            <MaterialIcons name="open-in-new" size={16} color={cp.onSurfaceVariant} />
          </TouchableOpacity>
          <View style={styles.infoDivider} />
          <TouchableOpacity style={styles.infoRow}>
            <Text style={styles.infoText}>Terms of Service</Text>
            <MaterialIcons name="open-in-new" size={16} color={cp.onSurfaceVariant} />
          </TouchableOpacity>
          <View style={styles.infoDivider} />
          <TouchableOpacity style={styles.infoRow}>
            <Text style={styles.infoText}>About GitView</Text>
            <View style={styles.infoRight}>
              <Text style={styles.versionText}>v2.4.0</Text>
              <MaterialIcons name="chevron-right" size={16} color={cp.onSurfaceVariant} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

function makeStyles(cp: any) {
  return StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cp.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: PADDING,
    height: 56,
    backgroundColor: cp.surface,
    borderBottomWidth: 1,
    borderBottomColor: cp.outlineVariant,
  },
  headerLeft: {},
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: cp.primary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerBtn: {
    padding: 8,
  },
  headerBtnIcon: {
    fontSize: 20,
    color: cp.onSurfaceVariant,
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: cp.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: cp.outlineVariant,
  },
  avatarText: {
    fontSize: 11,
    fontWeight: '700',
    color: cp.onPrimaryContainer,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: PADDING,
    paddingBottom: 80,
    gap: 16,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: cp.onSurface,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#161b22',
    padding: PADDING,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#21262d',
    overflow: 'hidden',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: cp.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatarIcon: {
    fontSize: 28,
    color: cp.primary,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    color: cp.onSurface,
  },
  userEmail: {
    fontSize: 13,
    fontFamily: 'monospace',
    color: cp.onSurfaceVariant,
  },
  logoutBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: cp.outlineVariant,
    borderRadius: 8,
  },
  logoutText: {
    fontSize: 13,
    fontFamily: 'monospace',
    color: cp.onSurface,
  },
  sectionCard: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#21262d',
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: PADDING,
    paddingVertical: 8,
    backgroundColor: cp.surfaceContainerLow,
    borderBottomWidth: 1,
    borderBottomColor: cp.outlineVariant,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: cp.onSurfaceVariant,
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '500',
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: PADDING,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowIcon: {
    fontSize: 20,
    color: cp.onSurfaceVariant,
  },
  rowText: {
    fontSize: 14,
    color: cp.onSurface,
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: PADDING,
    paddingVertical: 14,
  },
  profileRowLabel: {
    fontSize: 14,
    color: cp.onSurface,
  },
  profileRowValue: {
    fontSize: 14,
    fontFamily: 'monospace',
    color: cp.onSurfaceVariant,
  },
  apiStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  apiDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: cp.secondary,
  },
  apiStatusText: {
    fontSize: 11,
    fontWeight: '700',
    color: cp.secondary,
    textTransform: 'uppercase',
  },
  apiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: PADDING,
    padding: PADDING,
    backgroundColor: cp.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: cp.outlineVariant,
    borderRadius: 8,
    overflow: 'hidden',
  },
  apiCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  apiIcon: {
    fontSize: 24,
    color: cp.primary,
  },
  apiLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: cp.onSurface,
  },
  apiInstance: {
    fontSize: 13,
    fontFamily: 'monospace',
    color: cp.onSurfaceVariant,
  },
  chevron: {
    fontSize: 20,
    color: cp.onSurfaceVariant,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: PADDING,
    paddingVertical: 14,
  },
  infoText: {
    fontSize: 14,
    color: cp.onSurface,
  },
  infoIcon: {
    fontSize: 16,
    color: cp.onSurfaceVariant,
  },
  infoDivider: {
    height: 1,
    backgroundColor: cp.outlineVariant,
    marginHorizontal: PADDING,
  },
  infoRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  versionText: {
    fontSize: 13,
    fontFamily: 'monospace',
    color: cp.onSurfaceVariant,
  },
});
}
