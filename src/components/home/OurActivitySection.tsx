import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { NDMA_COLORS } from '@/constants/theme';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

interface ActivityArea {
  id: string;
  icon: IoniconName;
  title: string;
  desc: string;
  bg: string;
  iconColor: string;
  route: string;
}

const ACTIVITY_AREAS: ActivityArea[] = [
  {
    id: 'drr',
    icon: 'shield-outline',
    title: 'Disaster Risk\nReduction',
    desc: 'Formulating guidelines, promoting safe infrastructure and reducing vulnerability.',
    bg: '#FFF3E0',
    iconColor: '#E65100',
    route: '/disasters',
  },
  {
    id: 'cb',
    icon: 'school-outline',
    title: 'Capacity\nBuilding',
    desc: 'Training first responders, organizing mock drills and strengthening disaster response.',
    bg: '#E3F2FD',
    iconColor: '#1565C0',
    route: '/activities',
  },
  {
    id: 'awareness',
    icon: 'megaphone-outline',
    title: 'Awareness &\nEducation',
    desc: 'Spreading knowledge through campaigns, workshops and digital outreach.',
    bg: '#E8F5E9',
    iconColor: '#2E7D32',
    route: '/dos-donts',
  },
  {
    id: 'research',
    icon: 'flask-outline',
    title: 'Research &\nInnovation',
    desc: 'Integrating technology and data for early warning systems.',
    bg: '#F3E5F5',
    iconColor: '#6A1B9A',
    route: '/resources',
  },
  {
    id: 'coordination',
    icon: 'people-outline',
    title: 'Coordination &\nCollaboration',
    desc: 'Inter-agency coordination for effective disaster response.',
    bg: '#E0F7FA',
    iconColor: '#00695C',
    route: '/about',
  },
];

function ActivityCard({ item }: { item: ActivityArea }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(item.route as never)}
      activeOpacity={0.8}>
      <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
        <Ionicons name={item.icon} size={24} color={item.iconColor} />
      </View>
      <Text style={[styles.cardTitle, { color: item.iconColor }]}>{item.title}</Text>
      <Text style={styles.cardDesc} numberOfLines={3}>{item.desc}</Text>
    </TouchableOpacity>
  );
}

export function OurActivitySection() {
  return (
    <FlatList
      data={ACTIVITY_AREAS}
      keyExtractor={a => a.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <ActivityCard item={item} />}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 16, gap: 12 },
  card: {
    width: 150,
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 14,
    padding: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 5,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 11,
    color: NDMA_COLORS.text.muted,
    lineHeight: 16,
  },
});
