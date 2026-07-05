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
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/contexts/theme-context';
import { useGitHub } from '@/hooks/use-github';

const PADDING = 16;

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const { colors: cp } = useTheme();
  const styles = useMemo(() => makeStyles(cp), [cp]);
  const { repos, loading, error } = useGitHub();

  const stats = useMemo(() => {
    const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
    const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);

    const langMap: Record<string, number> = {};
    repos.forEach((r) => {
      if (r.language) langMap[r.language] = (langMap[r.language] || 0) + 1;
    });
    const total = Object.values(langMap).reduce((a, b) => a + b, 0) || 1;
    const langList = Object.entries(langMap)
      .map(([name, count]) => ({
        name,
        usage: `${count} repo${count > 1 ? 's' : ''}`,
        pct: Math.round((count / total) * 100),
        color:
          name === 'TypeScript'
            ? '#1f6feb'
            : name === 'JavaScript'
              ? '#facc15'
              : name === 'Python'
                ? '#22c55e'
                : name === 'Rust'
                  ? '#ea580c'
                  : name === 'Go'
                    ? '#06b6d4'
                    : name === 'Jupyter Notebook'
                      ? '#d97706'
                      : '#8b919d',
      }))
      .sort((a, b) => b.pct - a.pct);

    return { totalStars, totalForks, langList };
  }, [repos]);

  function ContributionGridSmall() {
    const levels = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];
    const cols = 28;

    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.contribGrid}>
          {Array.from({ length: cols }, (_, col) => (
            <View key={col} style={styles.contribCol}>
              {Array.from({ length: 7 }, (_, row) => {
                const lvl = Math.floor(Math.random() * 5);
                return (
                  <View
                    key={row}
                    style={[styles.contribCell, { backgroundColor: levels[lvl] }]}
                  />
                );
              })}
            </View>
          ))}
        </View>
      </ScrollView>
    );
  }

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
          <TouchableOpacity style={styles.headerBtn}>
            <MaterialIcons name="search" size={20} color={cp.onSurfaceVariant} />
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
        ) : (
          <>
            <View style={styles.welcomeSection}>
              <Text style={styles.welcomeLabel}>Repository Insights</Text>
              <Text style={styles.welcomeTitle}>Analytics Overview</Text>
            </View>

            <View style={styles.bentoGrid}>
              <View style={styles.repoPerformance}>
                <View style={styles.perfHeader}>
                  <Text style={styles.sectionLabel}>Repo Performance</Text>
                  <MaterialIcons name="analytics" size={20} color={cp.primary} />
                </View>
                <View style={styles.perfStats}>
                  <View style={styles.perfRow}>
                    <Text style={styles.perfValue}>{stats.totalStars}</Text>
                    <View style={styles.perfMeta}>
                      <Text style={styles.perfTrend}>Total Stars</Text>
                      <Text style={styles.perfLabel}>Across all repos</Text>
                    </View>
                  </View>
                  <View style={styles.perfRow}>
                    <Text style={styles.perfValue}>{stats.totalForks}</Text>
                    <View style={styles.perfMeta}>
                      <Text style={styles.perfTrend}>Total Forks</Text>
                      <Text style={styles.perfLabel}>Across all repos</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.perfBarRow}>
                  <View style={[styles.perfBar, { backgroundColor: cp.primary }]} />
                  <View
                    style={[styles.perfBar, { backgroundColor: cp.secondary, opacity: 0.5 }]}
                  />
                  <View
                    style={[styles.perfBar, { backgroundColor: cp.outlineVariant }]}
                  />
                </View>
              </View>

              <View style={styles.languageDist}>
                <View style={styles.langHeader}>
                  <Text style={styles.sectionLabel}>Language Distribution</Text>
                  <MaterialIcons name="code" size={20} color={cp.onSurfaceVariant} />
                </View>
                <View style={styles.langContent}>
                  <View style={styles.langLegendFull}>
                    {stats.langList.map((lang, i) => (
                      <View key={i} style={styles.langItemFull}>
                        <View
                          style={[
                            styles.langIndicator,
                            { borderLeftColor: lang.color },
                          ]}
                        >
                          <View>
                            <Text style={styles.langName}>{lang.name}</Text>
                            <Text style={styles.langUsage}>{lang.usage}</Text>
                          </View>
                          <Text style={[styles.langPct, { color: cp.primary }]}>
                            {lang.pct}%
                          </Text>
                        </View>
                        <View style={styles.langBarOuter}>
                          <View
                            style={[
                              styles.langBarInner,
                              {
                                width: `${lang.pct}%`,
                                backgroundColor: lang.color,
                              },
                            ]}
                          />
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.trendsCard}>
              <View style={styles.trendsHeader}>
                <View>
                  <Text style={styles.trendsTitle}>Contribution Trends</Text>
                  <Text style={styles.trendsSub}>Activity over last 30 days</Text>
                </View>
                <View style={styles.trendFilters}>
                  <TouchableOpacity style={styles.filterBtn}>
                    <Text style={styles.filterText}>Daily</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.filterBtnActive}>
                    <Text style={styles.filterTextActive}>Weekly</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.chartArea}>
                <View style={styles.gridLines}>
                  {[1, 2, 3, 4].map((i) => (
                    <View key={i} style={styles.gridLine} />
                  ))}
                </View>
                <View style={styles.chartBars}>
                  {[
                    0.2, 0.4, 0.35, 0.6, 0.55, 0.7, 0.45, 0.8, 0.65, 0.9, 0.75,
                    0.5,
                  ].map((h, i) => (
                    <View key={i} style={styles.chartBar}>
                      <View
                        style={[
                          styles.chartBarFill,
                          { height: `${h * 100}%`, backgroundColor: cp.primary },
                        ]}
                      />
                    </View>
                  ))}
                </View>
              </View>
              <View style={styles.chartXLabels}>
                <Text style={styles.xLabel}>01 Oct</Text>
                <Text style={styles.xLabel}>08 Oct</Text>
                <Text style={styles.xLabel}>15 Oct</Text>
                <Text style={styles.xLabel}>22 Oct</Text>
                <Text style={styles.xLabel}>29 Oct</Text>
              </View>
            </View>

            <View style={styles.streaksCard}>
              <View style={styles.streaksHeader}>
                <Text style={styles.sectionLabel}>Active Coding Streaks</Text>
                <Text style={styles.streaksCount}>
                  {repos.length} repositories
                </Text>
              </View>
              <ContributionGridSmall />
            </View>
          </>
        )}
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
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: cp.primary,
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    headerBtn: {
      padding: 8,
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
    welcomeSection: {
      gap: 4,
    },
    welcomeLabel: {
      fontSize: 11,
      fontFamily: 'monospace',
      color: cp.primary,
      letterSpacing: 1,
      textTransform: 'uppercase',
      fontWeight: '500',
    },
    welcomeTitle: {
      fontSize: 26,
      fontWeight: '700',
      color: cp.onSurface,
    },
    bentoGrid: {
      gap: 12,
    },
    repoPerformance: {
      backgroundColor: '#161b22',
      padding: 20,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#21262d',
      overflow: 'hidden',
    },
    perfHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 24,
    },
    sectionLabel: {
      fontSize: 11,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
      letterSpacing: 1,
      textTransform: 'uppercase',
      fontWeight: '500',
    },
    perfStats: {
      gap: 24,
    },
    perfRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 12,
    },
    perfValue: {
      fontSize: 40,
      fontWeight: '600',
      fontFamily: 'monospace',
      color: cp.onSurface,
      lineHeight: 40,
    },
    perfMeta: {
      marginBottom: 4,
    },
    perfTrend: {
      fontSize: 13,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
    },
    perfLabel: {
      fontSize: 10,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
      textTransform: 'uppercase',
    },
    perfBarRow: {
      flexDirection: 'row',
      gap: 8,
      marginTop: 32,
    },
    perfBar: {
      height: 4,
      flex: 1,
      borderRadius: 2,
    },
    languageDist: {
      backgroundColor: '#161b22',
      padding: 20,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#21262d',
      overflow: 'hidden',
    },
    langHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    langContent: {
      paddingVertical: 12,
    },
    langLegendFull: {
      gap: 16,
    },
    langItemFull: {
      gap: 6,
    },
    langIndicator: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderLeftWidth: 4,
      paddingLeft: 12,
    },
    langName: {
      fontSize: 14,
      fontWeight: '600',
      color: cp.onSurface,
    },
    langUsage: {
      fontSize: 11,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
    },
    langPct: {
      fontSize: 13,
      fontFamily: 'monospace',
      color: cp.primary,
    },
    langBarOuter: {
      height: 6,
      backgroundColor: cp.surfaceVariant,
      borderRadius: 3,
      overflow: 'hidden',
    },
    langBarInner: {
      height: '100%',
      borderRadius: 3,
    },
    trendsCard: {
      backgroundColor: '#161b22',
      padding: 20,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#21262d',
      overflow: 'hidden',
    },
    trendsHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 24,
    },
    trendsTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: cp.onSurface,
    },
    trendsSub: {
      fontSize: 13,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
      marginTop: 4,
    },
    trendFilters: {
      flexDirection: 'row',
      gap: 8,
    },
    filterBtn: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: cp.outlineVariant,
    },
    filterText: {
      fontSize: 13,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
    },
    filterBtnActive: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 8,
      backgroundColor: cp.primaryContainer,
    },
    filterTextActive: {
      fontSize: 13,
      fontFamily: 'monospace',
      color: cp.onPrimaryContainer,
      fontWeight: '600',
    },
    chartArea: {
      height: 150,
      position: 'relative',
      marginBottom: 8,
    },
    gridLines: {
      position: 'absolute',
      inset: 0,
      justifyContent: 'space-between',
    },
    gridLine: {
      borderTopWidth: 1,
      borderTopColor: cp.onSurface + '15',
    },
    chartBars: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 4,
      paddingTop: 20,
    },
    chartBar: {
      flex: 1,
      height: '100%',
      justifyContent: 'flex-end',
    },
    chartBarFill: {
      width: '100%',
      borderRadius: 2,
      minHeight: 2,
    },
    chartXLabels: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 8,
    },
    xLabel: {
      fontSize: 10,
      fontFamily: 'monospace',
      color: cp.onSurfaceVariant,
      textTransform: 'uppercase',
      letterSpacing: -0.5,
    },
    streaksCard: {
      backgroundColor: '#161b22',
      padding: 20,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#21262d',
      overflow: 'hidden',
    },
    streaksHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    streaksCount: {
      fontSize: 11,
      fontFamily: 'monospace',
      color: cp.secondary,
    },
    contribGrid: {
      flexDirection: 'row',
      gap: 1,
      overflow: 'hidden',
    },
    contribCol: {
      gap: 1,
    },
    contribCell: {
      width: 6,
      height: 6,
      borderRadius: 1,
    },
  });
}
