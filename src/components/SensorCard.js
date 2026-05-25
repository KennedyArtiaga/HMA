import { StyleSheet, Text, View } from 'react-native';
import colors from '../constants/colors';

export default function SensorCard({
  title,
  value,
  unit,
  helper,
  status,
  icon: Icon,
  compact = false,
}) {
  return (
    <View style={[styles.card, compact && styles.compactCard]}>
      <View style={styles.topRow}>
        <View style={styles.iconWrap}>
          {Icon ? <Icon size={20} color={colors.primary} strokeWidth={2.2} /> : null}
        </View>
        {status ? <Text style={styles.status}>{status}</Text> : null}
      </View>

      <Text style={styles.title}>{title}</Text>
      <View style={styles.valueRow}>
        <Text style={styles.value}>{value}</Text>
        {unit ? <Text style={styles.unit}>{unit}</Text> : null}
      </View>
      {helper ? <Text style={styles.helper}>{helper}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardLight,
    borderColor: colors.borderSoft,
    borderRadius: 22,
    borderWidth: 1,
    flex: 1,
    minHeight: 142,
    padding: 15,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.07,
    shadowRadius: 14,
    elevation: 2,
  },
  compactCard: {
    minHeight: 128,
  },
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: colors.secondarySoft,
    borderRadius: 14,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  status: {
    color: colors.success,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0,
  },
  title: {
    color: colors.textSoft,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
  },
  valueRow: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    marginTop: 6,
  },
  value: {
    color: colors.primary,
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: 0,
  },
  unit: {
    color: colors.textSoft,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 5,
    marginLeft: 4,
  },
  helper: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0,
    marginTop: 8,
  },
});
