import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Droplet, Droplets } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import HeaderBar from '../../components/HeaderBar';
import SensorCard from '../../components/SensorCard';
import colors from '../../constants/colors';
import { nutrientValues, recommendations } from '../../constants/dummyData';

export default function NutrientControlScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar title="Nutrient Control" subtitle="Solution balance" rightIcon={Droplets} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryLabel}>Nutrient Status</Text>
            <Text style={styles.summaryTitle}>Balanced Mix</Text>
            <Text style={styles.summaryCopy}>pH, TDS, water, and nutrient levels are dummy values.</Text>
          </View>
          <View style={styles.summaryIcon}>
            <Droplet size={28} color={colors.backgroundSoft} strokeWidth={2.4} />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Solution Readings</Text>
        <View style={styles.sensorGrid}>
          {nutrientValues.map((item) => (
            <View key={item.id} style={styles.sensorTile}>
              <SensorCard {...item} compact />
            </View>
          ))}
        </View>

        <AppButton title="Add Nutrient" icon={Droplet} style={styles.addButton} />

        <Text style={styles.sectionTitle}>Recommendations</Text>
        <View style={styles.recommendationList}>
          {recommendations.map((item) => (
            <View key={item.id} style={styles.recommendationCard}>
              <Text style={styles.recommendationTitle}>{item.title}</Text>
              <Text style={styles.recommendationBody}>{item.body}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  content: {
    paddingBottom: 112,
    paddingHorizontal: 20,
  },
  summaryCard: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 22,
    padding: 20,
  },
  summaryLabel: {
    color: colors.secondarySoft,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  summaryTitle: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 6,
  },
  summaryCopy: {
    color: colors.borderSoft,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 19,
    marginTop: 6,
    maxWidth: 230,
  },
  summaryIcon: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 22,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  sectionTitle: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0,
    marginBottom: 12,
  },
  sensorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 18,
  },
  sensorTile: {
    flexBasis: '48%',
    flexGrow: 1,
  },
  addButton: {
    marginBottom: 22,
  },
  recommendationList: {
    gap: 12,
  },
  recommendationCard: {
    backgroundColor: colors.cardLight,
    borderColor: colors.borderSoft,
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
  },
  recommendationTitle: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0,
  },
  recommendationBody: {
    color: colors.textSoft,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 19,
    marginTop: 6,
  },
});
