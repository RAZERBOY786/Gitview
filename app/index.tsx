import { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { useTheme } from '@/contexts/theme-context';

export default function StartScreen() {
  const insets = useSafeAreaInsets();
  const { colors: cp } = useTheme();
  const styles = useMemo(() => makeStyles(cp), [cp]);
  const router = useRouter();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        <View style={styles.logoSection}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.logo}
          />
          <Text style={styles.title}>GitView</Text>
          <Text style={styles.subtitle}>
            Your GitHub profile, at a glance
          </Text>
        </View>

        <View style={styles.features}>
          <View style={styles.featureRow}>
            <View style={[styles.featureDot, { backgroundColor: cp.primary }]} />
            <Text style={styles.featureText}>Track your repositories</Text>
          </View>
          <View style={styles.featureRow}>
            <View style={[styles.featureDot, { backgroundColor: cp.secondary }]} />
            <Text style={styles.featureText}>Monitor contribution activity</Text>
          </View>
          <View style={styles.featureRow}>
            <View style={[styles.featureDot, { backgroundColor: cp.tertiary }]} />
            <Text style={styles.featureText}>Analyze coding trends</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
        <Text style={styles.footerText}>
          Connect with your GitHub account
        </Text>
      </View>
    </View>
  );
}

function makeStyles(cp: any) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: cp.background,
      justifyContent: 'space-between',
    },
    content: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
      gap: 48,
    },
    logoSection: {
      alignItems: 'center',
      gap: 12,
    },
    logo: {
      width: 80,
      height: 80,
      borderRadius: 16,
    },
    title: {
      fontSize: 36,
      fontWeight: '700',
      color: cp.primary,
    },
    subtitle: {
      fontSize: 16,
      color: cp.onSurfaceVariant,
      textAlign: 'center',
    },
    features: {
      gap: 20,
      alignItems: 'flex-start',
    },
    featureRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
    featureDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
    },
    featureText: {
      fontSize: 16,
      color: cp.onSurface,
    },
    footer: {
      paddingHorizontal: 32,
      paddingBottom: 48,
      gap: 12,
      alignItems: 'center',
    },
    button: {
      width: '100%',
      paddingVertical: 16,
      backgroundColor: cp.primary,
      borderRadius: 12,
      alignItems: 'center',
    },
    buttonText: {
      fontSize: 18,
      fontWeight: '700',
      color: cp.onPrimary,
    },
    footerText: {
      fontSize: 13,
      color: cp.onSurfaceVariant,
    },
  });
}
