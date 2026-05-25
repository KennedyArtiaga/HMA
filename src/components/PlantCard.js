import { Image, StyleSheet, Text, View } from 'react-native';
import colors from '../constants/colors';

export default function PlantCard({ plant }) {
  return (
    <View style={styles.card}>
      <Image source={plant.image} style={styles.image} resizeMode="cover" />
      <View style={styles.content}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {plant.name}
          </Text>
          <Text style={styles.day}>{plant.days}</Text>
        </View>
        <Text style={styles.stage}>{plant.stage}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{plant.status}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardLight,
    borderColor: colors.borderSoft,
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 13,
    elevation: 2,
  },
  image: {
    backgroundColor: colors.secondarySoft,
    height: 132,
    width: '100%',
  },
  content: {
    padding: 15,
  },
  nameRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  name: {
    color: colors.primary,
    flex: 1,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0,
  },
  day: {
    color: colors.textSoft,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
  },
  stage: {
    color: colors.textSoft,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 4,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.secondarySoft,
    borderRadius: 999,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  badgeText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
  },
});
