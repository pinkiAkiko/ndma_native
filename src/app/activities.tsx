import { FlatList, StyleSheet, Text, View } from 'react-native';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyView } from '@/components/common/EmptyView';
import { NDMA_COLORS } from '@/constants/theme';
import { useActivities } from '@/hooks/useResources';
import { formatDate } from '@/utils/date';

export default function ActivitiesScreen() {
  const { data: activities, isLoading } = useActivities();

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <View style={styles.container}>
      <FlatList
        data={activities}
        keyExtractor={a => a.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.imgPlaceholder}>
              <Text style={styles.imgIcon}>📸</Text>
            </View>
            <View style={styles.body}>
              {item.category && <Text style={styles.category}>{item.category}</Text>}
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.date}>{formatDate(item.date)}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyView message="No activities available." />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: NDMA_COLORS.background },
  list: { padding: 16, paddingBottom: 40 },
  card: {
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  imgPlaceholder: {
    height: 180,
    backgroundColor: NDMA_COLORS.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imgIcon: { fontSize: 50 },
  body: { padding: 14 },
  category: { fontSize: 12, color: NDMA_COLORS.secondary, fontWeight: '600', marginBottom: 4 },
  title: { fontSize: 16, fontWeight: '600', color: NDMA_COLORS.text.primary, lineHeight: 22, marginBottom: 6 },
  date: { fontSize: 12, color: NDMA_COLORS.text.muted },
});
