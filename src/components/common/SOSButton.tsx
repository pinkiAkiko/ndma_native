import { StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NDMA_COLORS } from '@/constants/theme';

export function SOSButton() {
  const insets = useSafeAreaInsets();

  // Sits 16px above the tab bar (68px) plus the phone's bottom inset
  const bottomOffset = 68 + insets.bottom + 16;

  return (
    <TouchableOpacity
      style={[styles.btn, { bottom: bottomOffset }]}
      onPress={() => router.push('/(tabs)/alerts' as never)}
      activeOpacity={0.85}>
      <Ionicons name="warning" size={24} color={NDMA_COLORS.white} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    position: 'absolute',
    right: 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: NDMA_COLORS.error,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: NDMA_COLORS.error,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    borderWidth: 3,
    borderColor: NDMA_COLORS.surfaceLowest,
    zIndex: 100,
  },
});
