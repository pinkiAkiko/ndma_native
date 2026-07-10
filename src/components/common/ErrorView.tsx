import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NDMA_COLORS } from '@/constants/theme';

interface ErrorViewProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorView({ message = 'Something went wrong.', onRetry }: ErrorViewProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⚠️</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <TouchableOpacity style={styles.btn} onPress={onRetry}>
          <Text style={styles.btnText}>Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  icon: { fontSize: 36, marginBottom: 12 },
  message: { fontSize: 15, color: NDMA_COLORS.text.secondary, textAlign: 'center', marginBottom: 16 },
  btn: {
    backgroundColor: NDMA_COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  btnText: { color: NDMA_COLORS.white, fontWeight: '600', fontSize: 14 },
});
