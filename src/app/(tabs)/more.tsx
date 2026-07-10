import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NDMA_COLORS } from '@/constants/theme';
import { useAppSettings } from '@/context/SettingsContext';
import { useDrawer } from '@/context/DrawerContext';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

interface MenuRowProps {
  icon: IoniconName;
  iconBg: string;
  iconColor: string;
  label: string;
  onPress: () => void;
  external?: boolean;
}

function MenuRow({ icon, iconBg, iconColor, label, onPress, external }: MenuRowProps) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.rowIconBox, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={18} color={iconColor} />
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
      <Ionicons
        name={external ? 'open-outline' : 'chevron-forward'}
        size={15}
        color={NDMA_COLORS.text.muted}
      />
    </TouchableOpacity>
  );
}

function GroupCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.groupCard}>{children}</View>
    </View>
  );
}

export default function MoreScreen() {
  const { t } = useAppSettings();
  const { openDrawer } = useDrawer();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoBox}>
            <Image
              source={require('@/assets/images/ndma-logo.png')}
              style={styles.logoImg}
              resizeMode="contain"
            />
          </View>
          <View>
            <Text style={styles.headerTitle}>{t.app.fullName}</Text>
            <Text style={styles.headerSub}>{t.app.ministry}</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Open full nav drawer */}
        <TouchableOpacity style={styles.drawerBtn} onPress={openDrawer}>
          <View style={styles.drawerBtnLeft}>
            <View style={styles.drawerBtnIconBox}>
              <Ionicons name="menu" size={22} color={NDMA_COLORS.white} />
            </View>
            <View>
              <Text style={styles.drawerBtnTitle}>Full Site Navigation</Text>
              <Text style={styles.drawerBtnSub}>Browse all NDMA sections & pages</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={NDMA_COLORS.white} />
        </TouchableOpacity>

        <GroupCard title="Information">
          <MenuRow icon="information-circle-outline" iconBg="#E3F2FD" iconColor="#1565C0" label={t.more.about}     onPress={() => router.push('/about' as never)} />
          <MenuRow icon="warning-outline"             iconBg="#FFF3E0" iconColor="#E65100" label={t.more.disasters} onPress={() => router.push('/disasters' as never)} />
          <MenuRow icon="checkmark-circle-outline"    iconBg="#E8F5E9" iconColor="#2E7D32" label={t.more.dosDonts} onPress={() => router.push('/dos-donts' as never)} />
        </GroupCard>

        <GroupCard title="Content">
          <MenuRow icon="folder-open-outline"   iconBg="#F3E5F5" iconColor="#6A1B9A" label={t.more.resources}  onPress={() => router.push('/resources' as never)} />
          <MenuRow icon="videocam-outline"       iconBg="#FCE4EC" iconColor="#880E4F" label={t.more.videos}     onPress={() => router.push('/videos' as never)} />
          <MenuRow icon="calendar-outline"       iconBg="#E0F7FA" iconColor="#006064" label={t.more.activities} onPress={() => router.push('/activities' as never)} />
        </GroupCard>

        <GroupCard title="Connect">
          <MenuRow icon="call-outline"    iconBg="#FFF9C4" iconColor="#F57F17" label={t.more.contact}      onPress={() => router.push('/contact' as never)} />
          <MenuRow icon="globe-outline"   iconBg="#E8EAF6" iconColor="#3949AB" label={t.more.visitWebsite} onPress={() => openBrowserAsync('https://ndma.gov.in')} external />
          <MenuRow icon="alert-outline"   iconBg="#FFEBEE" iconColor="#C62828" label={t.more.sachet}       onPress={() => openBrowserAsync('https://sachet.ndma.gov.in')} external />
        </GroupCard>

        <GroupCard title="App">
          <MenuRow icon="settings-outline" iconBg="#ECEFF1" iconColor="#455A64" label={t.more.settings} onPress={() => router.push('/settings' as never)} />
        </GroupCard>

        <Text style={styles.version}>{t.more.version} 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: NDMA_COLORS.background },
  header: {
    backgroundColor: NDMA_COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 3,
    borderBottomColor: NDMA_COLORS.secondary,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logoBox: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: NDMA_COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  logoImg: { width: 38, height: 38 },
  headerTitle: { color: NDMA_COLORS.white, fontSize: 14, fontWeight: '700', maxWidth: 220 },
  headerSub: { color: 'rgba(255,255,255,0.70)', fontSize: 11, marginTop: 2 },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 120 },
  drawerBtn: {
    backgroundColor: NDMA_COLORS.secondary,
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },
  drawerBtnLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14 },
  drawerBtnIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.20)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  drawerBtnTitle: { color: NDMA_COLORS.white, fontSize: 15, fontWeight: '700' },
  drawerBtnSub: { color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 2 },
  group: { marginBottom: 18 },
  groupTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: NDMA_COLORS.text.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  groupCard: {
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
    gap: 12,
  },
  rowIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowLabel: { flex: 1, fontSize: 15, color: NDMA_COLORS.text.primary, fontWeight: '500' },
  version: { textAlign: 'center', fontSize: 12, color: NDMA_COLORS.text.muted, marginTop: 8 },
});
