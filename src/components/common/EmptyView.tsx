import { StyleSheet, Text, View } from 'react-native';
import { NDMA_COLORS } from '@/constants/theme';

interface EmptyViewProps {
  message?: string;
  icon?: string;
}

export function EmptyView({ message = 'No data available.', icon = '📋' }: EmptyViewProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, minHeight: 160 },
  icon: { fontSize: 36, marginBottom: 12 },
  message: { fontSize: 15, color: NDMA_COLORS.text.secondary, textAlign: 'center' },
});
