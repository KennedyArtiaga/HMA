import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronLeft, Leaf, UserCircle } from './VectorIcons';
import colors from '../constants/colors';

export default function HeaderBar({
  title = 'D-HydroQuack',
  subtitle,
  showBack = false,
  onBack,
  rightIcon: RightIcon = UserCircle,
  onRightPress,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.leftArea}>
        {showBack ? (
          <Pressable onPress={onBack} style={styles.iconButton}>
            <ChevronLeft size={23} color={colors.primary} strokeWidth={2.6} />
          </Pressable>
        ) : (
          <View style={styles.logoMark}>
            <Leaf size={22} color={colors.backgroundSoft} fill={colors.backgroundSoft} />
          </View>
        )}

        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      {RightIcon ? (
        <Pressable onPress={onRightPress} style={styles.iconButton}>
          <RightIcon size={24} color={colors.primary} strokeWidth={2.2} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 16,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  leftArea: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 12,
  },
  logoMark: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 16,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: colors.cardLight,
    borderColor: colors.borderSoft,
    borderRadius: 16,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
  },
  subtitle: {
    color: colors.textSoft,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 2,
  },
});
