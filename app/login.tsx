import { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { useTheme } from '@/contexts/theme-context';
import { useAuth } from '@/contexts/auth-context';

export default function LoginScreen() {
  const [input, setInput] = useState('');
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState('');
  const insets = useSafeAreaInsets();
  const { colors: cp } = useTheme();
  const styles = useMemo(() => makeStyles(cp), [cp]);
  const router = useRouter();
  const { signIn } = useAuth();

  async function handleLogin() {
    const username = input.trim();
    if (!username) {
      setError('Please enter a GitHub username');
      return;
    }

    setChecking(true);
    setError('');

    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) {
        setError('GitHub user not found');
        return;
      }
      signIn(username);
      router.replace('/(tabs)');
    } catch {
      setError('Network error. Try again.');
    } finally {
      setChecking(false);
    }
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        <Image
          source={require('@/assets/images/logo.png')}
          style={styles.logo}
        />
        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>
          Enter your GitHub username to continue
        </Text>

        <View style={styles.inputWrapper}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputPrefix}>github.com/</Text>
            <TextInput
              style={styles.input}
              placeholder="username"
              placeholderTextColor={cp.onSurfaceVariant}
              value={input}
              onChangeText={(t) => { setInput(t); setError(''); }}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="go"
              onSubmitEditing={handleLogin}
            />
          </View>
          {error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : null}
        </View>

        <TouchableOpacity
          style={[styles.button, checking && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={checking}
        >
          {checking ? (
            <ActivityIndicator color={cp.onPrimary} />
          ) : (
            <Text style={styles.buttonText}>Continue</Text>
          )}
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>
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
      gap: 16,
    },
    logo: {
      width: 64,
      height: 64,
      borderRadius: 14,
      marginBottom: 8,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: cp.onSurface,
    },
    subtitle: {
      fontSize: 15,
      color: cp.onSurfaceVariant,
      textAlign: 'center',
      marginBottom: 16,
    },
    inputWrapper: {
      width: '100%',
      gap: 8,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: cp.surfaceContainerLow,
      borderWidth: 1,
      borderColor: cp.outlineVariant,
      borderRadius: 12,
      paddingHorizontal: 16,
      height: 52,
    },
    inputPrefix: {
      fontSize: 14,
      color: cp.onSurfaceVariant,
      fontFamily: 'monospace',
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: cp.onSurface,
      fontFamily: 'monospace',
      paddingVertical: 0,
    },
    errorText: {
      fontSize: 13,
      color: cp.error,
      fontFamily: 'monospace',
    },
    button: {
      width: '100%',
      paddingVertical: 16,
      backgroundColor: cp.primary,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 8,
    },
    buttonDisabled: {
      opacity: 0.6,
    },
    buttonText: {
      fontSize: 18,
      fontWeight: '700',
      color: cp.onPrimary,
    },
    backBtn: {
      alignItems: 'center',
      paddingBottom: 48,
    },
    backText: {
      fontSize: 15,
      color: cp.onSurfaceVariant,
    },
  });
}
