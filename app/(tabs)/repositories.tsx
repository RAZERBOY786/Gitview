import { useState, useMemo } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/contexts/theme-context';
import { useGitHub } from '@/hooks/use-github';
const PADDING = 16;

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3b82f6',
  JavaScript: '#facc15',
  Python: '#22c55e',
  Rust: '#ea580c',
  Go: '#06b6d4',
  Java: '#f97316',
  Kotlin: '#a855f7',
  Swift: '#ef4444',
  'Jupyter Notebook': '#d97706',
};

export default function RepositoriesScreen() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [search, setSearch] = useState('');
  const insets = useSafeAreaInsets();
  const { colors: cp } = useTheme();
  const styles = useMemo(() => makeStyles(cp), [cp]);
  const { repos, loading, error } = useGitHub();

  const filtered = repos.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()),
  );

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
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Repositories</Text>
          <Text style={styles.pageDesc}>
            {repos.length} active repositories
          </Text>
        </View>

        <View style={styles.controls}>
          <View style={styles.searchContainer}>
            <MaterialIcons name="search" size={18} color={cp.onSurfaceVariant} style={{ marginRight: 8 }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Find a repository..."
              placeholderTextColor={cp.onSurfaceVariant}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <View style={styles.controlActions}>
            <View style={styles.sortContainer}>
              <TouchableOpacity
                style={styles.sortBtn}
                onPress={() => setShowDropdown(!showDropdown)}
              >
                <Text style={styles.sortLabel}>Sort:</Text>
                <Text style={styles.sortValue}>Last Updated</Text>
                <MaterialIcons name="expand-more" size={18} color={cp.onSurfaceVariant} />
              </TouchableOpacity>
              {showDropdown && (
                <View style={styles.dropdown}>
                  <TouchableOpacity style={styles.dropdownItem}>
                    <Text style={styles.dropdownText}>Last Updated</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.dropdownItem}>
                    <Text style={styles.dropdownText}>Stars</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.dropdownItem}>
                    <Text style={styles.dropdownText}>Name</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
            <TouchableOpacity style={styles.newBtn}>
              <MaterialIcons name="add" size={20} color={cp.onPrimary} />
              <Text style={styles.newBtnText}>New</Text>
            </TouchableOpacity>
          </View>
        </View>

        {loading ? (
          <ActivityIndicator color={cp.primary} size="large" />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          <View style={styles.repoList}>
            {filtered.map((repo) => (
              <TouchableOpacity key={repo.name} style={styles.repoCard}>
                <View style={styles.repoContent}>
                  <View style={styles.repoTop}>
                    <Text style={styles.repoName}>{repo.name}</Text>
                    <View style={styles.repoVisibility}>
                      <Text style={styles.repoVisibilityText}>
                        {repo.private ? 'Private' : 'Public'}
                      </Text>
                    </View>
                  </View>
                  {repo.description && (
                    <Text style={styles.repoDesc}>{repo.description}</Text>
                  )}
                  <View style={styles.repoMeta}>
                    {repo.language && (
                      <View style={styles.repoLang}>
                        <View
                          style={[
                            styles.langDot,
                            { backgroundColor: LANG_COLORS[repo.language] || '#8b919d' },
                          ]}
                        />
                        <Text style={styles.metaText}>{repo.language}</Text>
                      </View>
                    )}
                    <View style={styles.repoStat}>
                    <MaterialIcons name="star" size={14} color="#eab308" />
                    <Text style={styles.metaText}>{repo.stargazers_count}</Text>
                    </View>
                    <View style={styles.repoStat}>
                    <MaterialIcons name="fork-right" size={14} color={cp.onSurfaceVariant} />
                    <Text style={styles.metaText}>{repo.forks_count}</Text>
                    </View>
                    <Text style={styles.metaText}>
                      Updated {new Date(repo.updated_at).toLocaleDateString()}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.starBtn}>
                  <MaterialIcons name="star" size={16} color={cp.onSurface} />
                  <Text style={styles.starBtnText}>Star</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.momentumCard}>
          <Text style={styles.sectionLabel}>CONTRIBUTION MOMENTUM</Text>
          <View style={styles.momentumGrid}>
            {Array.from({ length: 28 }, (_, i) => {
              const level = Math.floor(Math.random() * 5);
              const colors = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];
              return (
                <View
                  key={i}
                  style={[styles.momentumCell, { backgroundColor: colors[level] }]}
                />
              );
            })}
          </View>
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
  pageHeader: {
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: cp.onSurface,
    marginBottom: 8,
  },
  pageDesc: {
    fontSize: 14,
    color: cp.onSurfaceVariant,
  },
  errorText: {
    color: cp.error,
    textAlign: 'center',
    marginTop: 40,
  },
  controls: {
    gap: 12,
  },
  searchContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cp.surfaceContainerLow,
    borderWidth: 1,
    borderColor: cp.outlineVariant,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  searchIcon: {
    fontSize: 18,
    color: cp.onSurfaceVariant,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 14,
    color: cp.onSurface,
  },
  controlActions: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  sortContainer: {
    position: 'relative',
    flex: 1,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: cp.surfaceContainer,
    borderWidth: 1,
    borderColor: cp.outlineVariant,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  sortLabel: {
    fontSize: 14,
    color: cp.onSurface,
    fontWeight: '500',
  },
  sortValue: {
    fontSize: 14,
    color: cp.onSurfaceVariant,
  },
  sortArrow: {
    fontSize: 18,
    color: cp.onSurfaceVariant,
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: 4,
    width: 180,
    backgroundColor: cp.surfaceContainerHigh,
    borderWidth: 1,
    borderColor: cp.outlineVariant,
    borderRadius: 8,
    zIndex: 20,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  dropdownText: {
    fontSize: 14,
    color: cp.onSurface,
  },
  newBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: cp.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  newBtnIcon: {
    fontSize: 20,
    color: cp.onPrimary,
  },
  newBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: cp.onPrimary,
  },
  repoList: {
    gap: 12,
  },
  repoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161b22',
    padding: PADDING,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#21262d',
    gap: 12,
    overflow: 'hidden',
  },
  repoContent: {
    flex: 1,
  },
  repoTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  repoName: {
    fontSize: 20,
    fontWeight: '600',
    color: cp.primary,
    flexShrink: 1,
  },
  repoVisibility: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: cp.outlineVariant,
    borderRadius: 12,
  },
  repoVisibilityText: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: cp.onSurfaceVariant,
  },
  repoDesc: {
    fontSize: 14,
    color: cp.onSurfaceVariant,
    marginBottom: 12,
  },
  repoMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flexWrap: 'wrap',
  },
  repoLang: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  langDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  repoStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    fontFamily: 'monospace',
    color: cp.onSurfaceVariant,
  },
  starIcon: {
    fontSize: 14,
    color: '#eab308',
  },
  forkIcon: {
    fontSize: 14,
    color: cp.onSurfaceVariant,
  },
  starBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: cp.outlineVariant,
    borderRadius: 8,
    backgroundColor: cp.surfaceContainerLow,
  },
  starBtnIcon: {
    fontSize: 16,
    color: cp.onSurface,
  },
  starBtnText: {
    fontSize: 14,
    color: cp.onSurface,
  },
  momentumCard: {
    backgroundColor: cp.surfaceContainer,
    padding: PADDING,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: cp.outlineVariant,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: cp.onSurface,
    letterSpacing: 1,
    marginBottom: 12,
  },
  momentumGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  momentumCell: {
    width: 24,
    height: 24,
    borderRadius: 4,
  },
});
}
