import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { NDMA_COLORS } from '@/constants/theme';
import { useAppSettings } from '@/context/SettingsContext';

export function SearchBar() {
  const { t } = useAppSettings();
  return (
    <TouchableOpacity
      style={styles.bar}
      onPress={() => router.push('/search' as never)}
      activeOpacity={0.8}>
      <Text style={styles.icon}>🔍</Text>
      <Text style={styles.placeholder}>{t.common.searchPlaceholder}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
    gap: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  icon: { fontSize: 16 },
  placeholder: { fontSize: 14, color: NDMA_COLORS.text.muted, flex: 1 },
});
