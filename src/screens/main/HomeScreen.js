import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Activity, UserCircle } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeaderBar from '../../components/HeaderBar';
import SensorCard from '../../components/SensorCard';
import StatusCard from '../../components/StatusCard';
import colors from '../../constants/colors';
import { sensorValues, systemStatus } from '../../constants/dummyData';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="D-HydroQuack"
        subtitle="Hydroponics monitoring"
        rightIcon={UserCircle}
        onRightPress={() => navigation.navigate('Profile')}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View>
            <Text style={styles.heroLabel}>System Status</Text>
            <Text style={styles.heroTitle}>Grow bed is stable</Text>
            <Text style={styles.heroCopy}>All core values are within the demo target range.</Text>
          </View>
          <View style={styles.heroIcon}>
            <Activity size={30} color={colors.backgroundSoft} strokeWidth={2.4} />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Live Sensor Preview</Text>
        <View style={styles.sensorGrid}>
          {sensorValues.map((sensor) => (
            <View key={sensor.id} style={styles.sensorTile}>
              <SensorCard {...sensor} />
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Pump Control</Text>
        <StatusCard {...systemStatus[0]} tone="dark" />

        <Text style={styles.sectionTitle}>Overview</Text>
        <View style={styles.statusList}>
          {systemStatus.slice(1).map((item) => (
            <StatusCard key={item.id} {...item} />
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
  heroCard: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 28,
    flexDirection: 'row',
    gap: 14,
    justifyContent: 'space-between',
    marginBottom: 22,
    padding: 20,
  },
  heroLabel: {
    color: colors.secondarySoft,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 6,
  },
  heroCopy: {
    color: colors.borderSoft,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 19,
    marginTop: 6,
    maxWidth: 220,
  },
  heroIcon: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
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
    marginTop: 4,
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
  statusList: {
    gap: 12,
  },
});
