import { useMemo } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/contexts/theme-context';
import { useGitHub, GitHubEvent } from '@/hooks/use-github';

const PADDING = 16;
const GRID_LEVELS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function eventTitle(event: GitHubEvent) {
  const repo = event.repo.name.split('/')[1];
  if (event.type === 'PushEvent') return `push: ${repo}`;
  if (event.type === 'CreateEvent') {
    const ref = event.payload.ref_type;
    return `create: ${ref} ${repo}`;
  }
  return `${event.type.replace('Event', '').toLowerCase()}: ${repo}`;
}

function ContributionGrid({ styles: s }: { styles: ReturnType<typeof makeStyles> }) {
  const cells = useMemo(
    () =>
      Array.from({ length: 140 }, () =>
        GRID_LEVELS[Math.floor(Math.random() * GRID_LEVELS.length)],
      ),
    [],
  );

  return (
    <View style={s.gridWrapper}>
      <View style={s.gridContainer}>
        {Array.from({ length: 20 }, (_, col) => (
          <View key={col} style={s.gridCol}>
            {Array.from({ length: 7 }, (_, row) => {
              const idx = row * 20 + col;
              return (
                <View
                  key={row}
                  style={[s.gridCell, { backgroundColor: cells[idx] }]}
                />
              );
            })}
          </View>
        ))}
      </View>
      <View style={s.gridLegend}>
        <Text style={s.legendText}>Less</Text>
        {GRID_LEVELS.map((l, i) => (
          <View key={i} style={[s.legendCell, { backgroundColor: l }]} />
        ))}
        <Text style={s.legendText}>More</Text>
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const { colors: cp } = useTheme();
  const styles = useMemo(() => makeStyles(cp), [cp]);
  const { user, events, repos, loading, error } = useGitHub();

  function eventIcon(type: string) {
    if (type === 'PushEvent') return { icon: 'history' as const, color: cp.primary };
    if (type === 'CreateEvent') return { icon: 'auto-awesome' as const, color: cp.tertiary };
    if (type === 'IssuesEvent') return { icon: 'bug-report' as const, color: cp.secondary };
    return { icon: 'history' as const, color: cp.primary };
  }

  const langCounts: Record<string, number> = {};
  repos.forEach((r) => {
    if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
  });
  const topLang =
    Object.entries(langCounts).sort(([, a], [, b]) => b - a)[0]?.[0] ?? 'N/A';

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.headerLogo}
          />
          <Text style={styles.headerTitle}>GitView</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerBtn}>
            <MaterialIcons name="search" size={20} color={cp.onSurfaceVariant} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn}>
            <MaterialIcons name="notifications" size={20} color={cp.onSurfaceVariant} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <ActivityIndicator color={cp.primary} size="large" />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : user ? (
          <>
            <View style={styles.profileCard}>
              <View style={styles.profileAvatarWrapper}>
                <Image
                  source={{ uri: user.avatar_url }}
                  style={styles.profileAvatar}
                />
                <View style={styles.statusDot} />
              </View>
              <View>
                <Text style={styles.profileName}>{user.name || user.login}</Text>
                <Text style={styles.profileHandle}>@{user.login}</Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.streakCard}>
                <Text style={styles.sectionLabel}>Public Repos</Text>
                <View style={styles.streakValueRow}>
                  <Text style={styles.streakValue}>{user.public_repos}</Text>
                  <Text style={styles.streakEmoji}>📦</Text>
                </View>
                <ContributionGrid styles={styles} />
              </View>
              <View style={styles.statsColumn}>
                <View style={styles.statCard}>
                  <MaterialIcons name="commit" size={28} color={cp.primary} style={styles.statIconMb} />
                  <Text style={styles.sectionLabel}>Followers</Text>
                  <Text style={styles.statValue}>{user.followers}</Text>
                  <Text style={styles.statTrend}>{user.following} following</Text>
                </View>
                <View style={styles.statCard}>
                  <MaterialIcons name="terminal" size={28} color={cp.tertiary} style={styles.statIconMb} />
                  <Text style={styles.sectionLabel}>Top Language</Text>
                  <Text style={styles.statValue}>{topLang}</Text>
                  <View style={styles.langBar}>
                    <View style={styles.langBarFill} />
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.activitySection}>
              <View style={styles.activityHeader}>
                <Text style={styles.activityTitle}>Recent Activity</Text>
                <TouchableOpacity>
                  <Text style={styles.activityViewAll}>View All</Text>
                </TouchableOpacity>
              </View>
              {events.map((item) => {
                const ei = eventIcon(item.type);
                return (
                  <TouchableOpacity key={item.id} style={styles.activityCard}>
                    <View
                      style={[styles.activityIcon, { backgroundColor: ei.color + '20' }]}
                    >
                      <MaterialIcons name={ei.icon} size={16} color={ei.color} />
                    </View>
                    <View style={styles.activityContent}>
                      <View style={styles.activityTopRow}>
                        <Text style={styles.activityTitleText}>
                          {eventTitle(item)}
                        </Text>
                        <Text style={styles.activityTime}>
                          {timeAgo(item.created_at)}
                        </Text>
                      </View>
                      <Text style={styles.activityDesc}>
                        {item.payload.ref ?? item.repo.name}
                      </Text>
                      <View style={styles.activityMeta}>
                        <View style={styles.activityRepo}>
                          <View
                            style={[styles.repoDot, { backgroundColor: cp.primary }]}
                          />
                          <Text style={styles.repoName}>{item.repo.name}</Text>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        ) : null}
      </ScrollView>

      <TouchableOpacity style={styles.fab}>
        <MaterialIcons name="add" size={28} color={cp.onPrimary} />
      </TouchableOpacity>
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
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    headerLogo: {
      width: 28,
      height: 28,
      borderRadius: 6,
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: cp.primary,
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
    headerBtn: {
      padding: 8,
      position: 'relative',
    },
    notifDot: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: cp.primary,
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      padding: PADDING,
      paddingBottom: 80,
      gap: 16,
    },
    errorText: {
      color: cp.error,
      textAlign: 'center',
      marginTop: 40,
    },
    profileCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
      backgroundColor: '#161b22',
      padding: PADDING,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#21262d',
    },
    profileAvatarWrapper: {
      position: 'relative',
    },
    profileAvatar: {
      width: 64,
      height: 64,
      borderRadius: 32,
      borderWidth: 2,
      borderColor: cp.primary,
    },
    statusDot: {
      position: 'absolute',
      bottom: 2,
      right: 2,
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor: cp.secondary,
      borderWidth: 2,
      borderColor: '#161b22',
    },
    profileName: {
      fontSize: 24,
      fontWeight: '600',
      color: cp.onSurface,
    },
    profileHandle: {
      fontSize: 13,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
    },
    statsRow: {
      flexDirection: 'row',
      gap: 12,
    },
    streakCard: {
      flex: 1,
      backgroundColor: '#161b22',
      padding: PADDING,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#21262d',
      overflow: 'hidden',
    },
    sectionLabel: {
      fontSize: 11,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
      letterSpacing: 1,
      textTransform: 'uppercase',
      marginBottom: 8,
      fontWeight: '500',
    },
    streakValueRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 12,
    },
    streakValue: {
      fontSize: 32,
      fontWeight: '700',
      color: cp.onSurface,
    },
    streakEmoji: {
      fontSize: 24,
    },
    gridWrapper: {
      gap: 4,
      overflow: 'hidden',
    },
    gridContainer: {
      flexDirection: 'row',
      gap: 1,
    },
    gridCol: {
      gap: 1,
    },
    gridCell: {
      width: 5,
      height: 5,
      borderRadius: 1,
    },
    gridLegend: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
      justifyContent: 'flex-end',
    },
    legendText: {
      fontSize: 8,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
    },
    legendCell: {
      width: 8,
      height: 8,
      borderRadius: 1,
    },
    statsColumn: {
      flex: 1,
      gap: 12,
    },
    statCard: {
      flex: 1,
      backgroundColor: '#161b22',
      padding: PADDING,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#21262d',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    statIconMb: {
      marginBottom: 8,
    },
    statValue: {
      fontSize: 20,
      fontWeight: '600',
      fontFamily: 'monospace',
      color: cp.onSurface,
      marginTop: 4,
    },
    statTrend: {
      fontSize: 11,
      fontFamily: 'monospace',
      color: cp.secondary,
      marginTop: 4,
    },
    langBar: {
      width: '100%',
      height: 4,
      backgroundColor: cp.surfaceVariant,
      borderRadius: 2,
      marginTop: 12,
      overflow: 'hidden',
    },
    langBarFill: {
      width: '85%',
      height: '100%',
      backgroundColor: cp.primary,
      borderRadius: 2,
    },
    activitySection: {
      gap: 12,
    },
    activityHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    activityTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: cp.onSurface,
    },
    activityViewAll: {
      fontSize: 13,
      fontFamily: 'monospace',
      color: cp.primary,
    },
    activityCard: {
      flexDirection: 'row',
      gap: 16,
      backgroundColor: '#161b22',
      padding: PADDING,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#21262d',
    },
    activityIcon: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 4,
    },
    activityContent: {
      flex: 1,
    },
    activityTopRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    activityTitleText: {
      fontSize: 16,
      color: cp.onSurface,
      flex: 1,
    },
    activityTime: {
      fontSize: 11,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
    },
    activityDesc: {
      fontSize: 14,
      color: cp.onSurfaceVariant,
      marginTop: 4,
    },
    activityMeta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
      marginTop: 12,
    },
    activityRepo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    repoDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    repoName: {
      fontSize: 12,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
    },
    fab: {
      position: 'absolute',
      bottom: 100,
      right: 24,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: cp.primary,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 6,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
  });
}
