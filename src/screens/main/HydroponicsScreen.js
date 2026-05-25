import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Sprout } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeaderBar from '../../components/HeaderBar';
import PlantCard from '../../components/PlantCard';
import StatusCard from '../../components/StatusCard';
import colors from '../../constants/colors';
import { plants, setupCards } from '../../constants/dummyData';

export default function HydroponicsScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar title="Hydroponics" subtitle="Plants and setup" rightIcon={Sprout} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Plant Cards</Text>
        <View style={styles.plantList}>
          {plants.map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Setup</Text>
        <View style={styles.setupList}>
          {setupCards.map((item) => (
            <StatusCard key={item.id} {...item} />
          ))}
        </View>

        <View style={styles.growthCard}>
          <Text style={styles.growthLabel}>Growth Stage</Text>
          <Text style={styles.growthTitle}>Vegetative</Text>
          <Text style={styles.growthCopy}>
            Static growth status for the current D-HydroQuack demo setup.
          </Text>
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
  sectionTitle: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0,
    marginBottom: 12,
  },
  plantList: {
    gap: 14,
    marginBottom: 22,
  },
  setupList: {
    gap: 12,
    marginBottom: 22,
  },
  growthCard: {
    backgroundColor: colors.primary,
    borderRadius: 28,
    padding: 20,
  },
  growthLabel: {
    color: colors.secondarySoft,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  growthTitle: {
    color: colors.white,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 6,
  },
  growthCopy: {
    color: colors.borderSoft,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 20,
    marginTop: 6,
  },
});
