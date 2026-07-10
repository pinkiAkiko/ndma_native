import { useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { NDMA_COLORS } from '@/constants/theme';
import { useDisasterTypes } from '@/hooks/useResources';
import { useAppSettings } from '@/context/SettingsContext';
import type { DisasterSlug, DisasterType } from '@/types/resources';

function DisasterDetail({ item }: { item: DisasterType }) {
  return (
    <ScrollView style={styles.detailScroll} contentContainerStyle={styles.detailContent}>
      <View style={[styles.detailHeader, { backgroundColor: item.accentColor }]}>
        <Text style={styles.detailTitle}>{item.title}</Text>
      </View>
      <Text style={styles.detailDesc}>{item.description}</Text>
      <Text style={styles.subHeading}>Key Areas</Text>
      {item.items.map((point, i) => (
        <View key={i} style={styles.point}>
          <View style={[styles.bullet, { backgroundColor: item.accentColor }]} />
          <Text style={styles.pointText}>{point}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

export default function DisastersScreen() {
  const { t } = useAppSettings();
  const { type } = useLocalSearchParams<{ type?: DisasterSlug }>();
  const { data: disasterTypes, isLoading } = useDisasterTypes();
  const [selected, setSelected] = useState<DisasterType | null>(null);

  useEffect(() => {
    if (!disasterTypes.length) return;
    if (type) {
      setSelected(disasterTypes.find(d => d.slug === type) ?? disasterTypes[0]);
    } else {
      setSelected(disasterTypes[0]);
    }
  }, [disasterTypes, type]);

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <View style={styles.container}>
      {/* Tab bar */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabBar}
        contentContainerStyle={styles.tabContent}>
        {disasterTypes.map(d => (
          <TouchableOpacity
            key={d.id}
            style={[styles.tab, selected?.id === d.id && { borderBottomColor: d.accentColor }]}
            onPress={() => setSelected(d)}>
            <Text style={[styles.tabText, selected?.id === d.id && { color: d.accentColor, fontWeight: '700' }]}>
              {d.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {selected && <DisasterDetail item={selected} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: NDMA_COLORS.background },
  tabBar: {
    backgroundColor: NDMA_COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: NDMA_COLORS.border,
    maxHeight: 52,
  },
  tabContent: { paddingHorizontal: 8, alignItems: 'center' },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabText: { fontSize: 14, color: NDMA_COLORS.text.secondary },
  detailScroll: { flex: 1 },
  detailContent: { paddingBottom: 40 },
  detailHeader: { padding: 20 },
  detailTitle: { fontSize: 22, fontWeight: '700', color: NDMA_COLORS.white },
  detailDesc: { padding: 16, fontSize: 15, color: NDMA_COLORS.text.secondary, lineHeight: 24 },
  subHeading: { paddingHorizontal: 16, fontSize: 16, fontWeight: '700', color: NDMA_COLORS.text.primary, marginBottom: 8 },
  point: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 10, gap: 10 },
  bullet: { width: 8, height: 8, borderRadius: 4, flexShrink: 0 },
  pointText: { fontSize: 15, color: NDMA_COLORS.text.primary, flex: 1 },
});
