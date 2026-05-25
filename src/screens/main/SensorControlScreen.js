import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Power, RefreshCcw, SlidersHorizontal, Zap } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import HeaderBar from '../../components/HeaderBar';
import SensorCard from '../../components/SensorCard';
import StatusCard from '../../components/StatusCard';
import colors from '../../constants/colors';
import { sensorValues } from '../../constants/dummyData';

export default function SensorControlScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Sensor Control"
        subtitle="Static monitoring panel"
        rightIcon={SlidersHorizontal}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Sensor Monitoring</Text>
        <View style={styles.sensorGrid}>
          {sensorValues.map((sensor) => (
            <View key={sensor.id} style={styles.sensorTile}>
              <SensorCard {...sensor} compact />
            </View>
          ))}
        </View>

        <View style={styles.pumpCard}>
          <View style={styles.pumpTop}>
            <View>
              <Text style={styles.pumpLabel}>Pump Status</Text>
              <Text style={styles.pumpValue}>ON</Text>
            </View>
            <View style={styles.powerCircle}>
              <Power size={32} color={colors.backgroundSoft} strokeWidth={2.5} />
            </View>
          </View>
          <Text style={styles.pumpCopy}>Current demo cycle keeps water moving through the grow bed.</Text>
        </View>

        <Text style={styles.sectionTitle}>Mode</Text>
        <View style={styles.modeRow}>
          <AppButton title="Auto" icon={RefreshCcw} style={styles.modeButton} />
          <AppButton title="Manual" icon={Zap} variant="secondary" style={styles.modeButton} />
        </View>

        <StatusCard
          title="Current Schedule"
          value="15 min cycle"
          helper="Static preview only"
          icon={RefreshCcw}
        />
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
  sensorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 22,
  },
  sensorTile: {
    flexBasis: '48%',
    flexGrow: 1,
  },
  pumpCard: {
    backgroundColor: colors.primary,
    borderRadius: 28,
    marginBottom: 22,
    padding: 20,
  },
  pumpTop: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pumpLabel: {
    color: colors.secondarySoft,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
  },
  pumpValue: {
    color: colors.white,
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 2,
  },
  pumpCopy: {
    color: colors.borderSoft,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 20,
    marginTop: 10,
  },
  powerCircle: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 30,
    height: 64,
    justifyContent: 'center',
    width: 64,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  modeButton: {
    flex: 1,
  },
});
