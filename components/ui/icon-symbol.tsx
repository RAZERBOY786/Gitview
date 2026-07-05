import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'square.grid.2x2.fill': 'dashboard',
  'chart.bar.fill': 'analytics',
  'folder.fill': 'folder',
  'gearshape.fill': 'settings',
  'plus.circle.fill': 'add-circle',
  'bell.fill': 'notifications',
  'magnifyingglass': 'search',
  'person.circle.fill': 'person',
  'arrow.up.right.square': 'open-in-new',
  'moon.fill': 'dark-mode',
  'star.fill': 'star',
  'arrow.triangle.branch': 'call-split',
  'clock.fill': 'history',
  'ladybug.fill': 'bug-report',
  'sparkle': 'auto-awesome',
  'terminal.fill': 'terminal',
  'arrow.up.heart.fill': 'trending-up',
} as IconMapping;

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
