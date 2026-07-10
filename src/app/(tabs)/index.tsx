import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';

// Layout
import { AppHeader }              from '@/components/common/AppHeader';
import { SectionHeader }          from '@/components/common/SectionHeader';

// Home sections — ordered exactly as ndma.gov.in
import { HeroCarousel }           from '@/components/home/HeroCarousel';
import { PMMessageCard }          from '@/components/home/PMMessageCard';
import { WhatsNewList }           from '@/components/home/WhatsNewList';
import { CoreActivitiesGrid }     from '@/components/home/CoreActivitiesGrid';
import { GuidelinesRow }          from '@/components/home/GuidelinesRow';
import { SachetPromo }            from '@/components/home/SachetPromo';
import { ResourcesSection }       from '@/components/home/ResourcesSection';
import { DisasterManagementList } from '@/components/home/DisasterManagementList';
import { SocialMediaSection }          from '@/components/home/SocialMediaSection';
import { ImportantWebsitesSection }    from '@/components/home/ImportantWebsitesSection';

// Data hooks
import { useAlerts }         from '@/hooks/useAlerts';
import { useNewsList }       from '@/hooks/useNews';
import { useResources, useDisasterTypes, useDosDonts, useImportantWebsites } from '@/hooks/useResources';

import { NDMA_COLORS } from '@/constants/theme';

function Pad({ children }: { children: React.ReactNode }) {
  return <View style={styles.pad}>{children}</View>;
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { alerts }             = useAlerts();
  const { articles }           = useNewsList();
  const { resources }          = useResources();
  const { data: disasterTypes } = useDisasterTypes();
  const { data: dosDonts }     = useDosDonts();
  const { data: websites }     = useImportantWebsites();

  return (
    <View style={styles.root}>
      {/* Sticky top app bar */}
      <AppHeader showSearch />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>

        {/* 1. Hero (full-width, no padding) */}
        <HeroCarousel />


        {/* 3. PM's Message */}
        <Pad><PMMessageCard /></Pad>

        {/* 4. What's New */}
        <Pad>
          <WhatsNewList articles={articles} />
        </Pad>

        {/* 5. Core Activities */}
        <Pad><CoreActivitiesGrid /></Pad>

        {/* 6. Guidelines (Do's & Don'ts compact) */}
        {dosDonts.length > 0 && (
          <View style={styles.sectionHorizPad}>
            <GuidelinesRow items={dosDonts} />
          </View>
        )}

        {/* 7. SACHET App Promo */}
        <Pad><SachetPromo /></Pad>

        {/* 8. Key Resources */}
        {resources.length > 0 && (
          <View style={styles.sectionHorizPad}>
            <View style={styles.sectionHeaderPad}>
              <SectionHeader
                title="Key Resources"
                onViewAll={() => router.push('/resources' as never)}
                viewAllLabel="View Archive"
              />
            </View>
            <ResourcesSection resources={resources} />
          </View>
        )}


        {/* 10. Disaster Management — horizontal scroll (saves vertical space) */}
        {disasterTypes.length > 0 && (
          <View style={styles.sectionHorizPad}>
            <View style={styles.sectionHeaderPad}>
              <SectionHeader title="Disaster Management" onViewAll={() => router.push('/disasters' as never)} />
            </View>
            <DisasterManagementList items={disasterTypes} />
          </View>
        )}

        {/* 11. Social Media */}
        <Pad>
          <SocialMediaSection />
        </Pad>

        {/* 12. Important Websites */}
        {websites.length > 0 && (
          <ImportantWebsitesSection websites={websites} />
        )}

        {/* Bottom spacer accounts for tab bar (68px) + home indicator */}
        <View style={{ height: 68 + insets.bottom + 16 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: NDMA_COLORS.background },
  scroll: { flex: 1 },
  content: {},
  pad: { paddingHorizontal: 16, paddingVertical: 16 },
  sectionHorizPad: { paddingVertical: 16 },
  sectionHeaderPad: { paddingHorizontal: 16, marginBottom: 12 },
  gap8: { height: 8 },


  // Dark section (Videos)


});
