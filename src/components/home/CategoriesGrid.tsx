import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';
import { NDMA_COLORS } from '@/constants/theme';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

interface Category {
  id: string;
  label: string;
  icon: IoniconName;
  bg: string;
  color: string;
  route?: string;
  url?: string;
  /** Drupal awareness page, rendered in-app by the /page viewer. */
  pagePath?: string;
}

// The hazard tiles open NDMA's real awareness pages (aliases confirmed
// against the live JSON:API page index) rather than a static local screen.
const CATEGORIES: Category[] = [
  { id: 'earthquake', label: 'Earthquake',  icon: 'layers-outline',           bg: '#FFF3E0', color: '#E65100', pagePath: '/earthquake' },
  { id: 'flood',      label: 'Flood',        icon: 'water-outline',            bg: '#E3F2FD', color: '#1565C0', pagePath: '/flood' },
  { id: 'cyclone',    label: 'Cyclone',      icon: 'refresh-circle-outline',   bg: '#E8EAF6', color: '#3949AB', pagePath: '/cyclone-0' },
  { id: 'heatwave',   label: 'Heat Wave',    icon: 'sunny-outline',            bg: '#FBE9E7', color: '#BF360C', pagePath: '/heatwave' },
  { id: 'landslide',  label: 'Landslide',    icon: 'alert-circle-outline',     bg: '#F3E5F5', color: '#6A1B9A', pagePath: '/landslide-0' },
  { id: 'manmade',    label: 'Man-made',     icon: 'construct-outline',        bg: '#FCE4EC', color: '#880E4F', route: '/disasters?type=manmade' },
  { id: 'ndrf',       label: 'NDRF',         icon: 'shield-checkmark-outline', bg: '#E0F7FA', color: '#006064', url:  'http://www.ndrf.gov.in/' },
  { id: 'more',       label: 'More',         icon: 'grid-outline',             bg: '#ECEFF1', color: '#455A64', route: '/disasters' },
];

function CategoryItem({ item }: { item: Category }) {
  const handlePress = () => {
    if (item.pagePath) {
      router.push({ pathname: '/page', params: { path: item.pagePath, title: item.label } });
    } else if (item.url) openBrowserAsync(item.url);
    else if (item.route) router.push(item.route as never);
  };

  return (
    <TouchableOpacity style={styles.item} onPress={handlePress} activeOpacity={0.75}>
      <View style={[styles.iconCircle, { backgroundColor: item.bg }]}>
        <Ionicons name={item.icon} size={26} color={item.color} />
      </View>
      <Text style={styles.label} numberOfLines={1}>{item.label}</Text>
    </TouchableOpacity>
  );
}

export function CategoriesGrid() {
  return (
    <FlatList
      data={CATEGORIES}
      keyExtractor={c => c.id}
      numColumns={4}
      scrollEnabled={false}
      renderItem={({ item }) => <CategoryItem item={item} />}
      columnWrapperStyle={styles.row}
      ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
    />
  );
}

const styles = StyleSheet.create({
  row: { justifyContent: 'space-between' },
  item: { flex: 1, alignItems: 'center', gap: 6 },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  label: { fontSize: 11, color: NDMA_COLORS.text.primary, fontWeight: '600', textAlign: 'center' },
});
