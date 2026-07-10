import { FlatList, StyleSheet, Text, View } from 'react-native';
import { DosDontsSection } from '@/components/home/DosDontsSection';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { NDMA_COLORS } from '@/constants/theme';
import { useDosDonts } from '@/hooks/useResources';
import { useAppSettings } from '@/context/SettingsContext';

export default function DosDontsScreen() {
  const { t } = useAppSettings();
  const { data, isLoading } = useDosDonts();

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t.home.dosDonts}</Text>
        <Text style={styles.subtitle}>
          Stay safe during disasters by following these guidelines.
        </Text>
      </View>
      <FlatList
        data={data}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <DosDontsSection items={[item]} />
          </View>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: NDMA_COLORS.background },
  header: {
    backgroundColor: NDMA_COLORS.primary,
    padding: 20,
  },
  title: { fontSize: 22, fontWeight: '700', color: NDMA_COLORS.white },
  subtitle: { fontSize: 13, color: 'rgba(255,255,255,0.80)', marginTop: 4 },
  list: { padding: 16, paddingBottom: 40 },
  card: { marginBottom: 16 },
});
