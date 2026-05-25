import { StyleSheet, Text, View } from 'react-native';
import colors from '../constants/colors';

export default function StatusCard({ title, value, helper, icon: Icon, tone = 'soft' }) {
  const isDark = tone === 'dark';

  return (
    <View style={[styles.card, isDark && styles.darkCard]}>
      <View style={[styles.iconWrap, isDark && styles.darkIconWrap]}>
        {Icon ? (
          <Icon
            size={22}
            color={isDark ? colors.backgroundSoft : colors.primary}
            strokeWidth={2.3}
          />
        ) : null}
      </View>
      <View style={styles.textBlock}>
        <Text style={[styles.title, isDark && styles.darkText]}>{title}</Text>
        <Text style={[styles.value, isDark && styles.darkValue]}>{value}</Text>
        {helper ? <Text style={[styles.helper, isDark && styles.darkHelper]}>{helper}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 22,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    padding: 16,
  },
  darkCard: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: colors.backgroundSoft,
    borderRadius: 17,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  darkIconWrap: {
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  textBlock: {
    flex: 1,
  },
  title: {
    color: colors.textSoft,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
  },
  value: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 2,
  },
  helper: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0,
    marginTop: 4,
  },
  darkText: {
    color: colors.secondarySoft,
  },
  darkValue: {
    color: colors.white,
  },
  darkHelper: {
    color: colors.borderSoft,
  },
});
