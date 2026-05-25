import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../constants/colors';

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  icon: Icon,
  disabled = false,
  loading = false,
  style,
  textStyle,
}) {
  const isOutline = variant === 'outline';
  const isSecondary = variant === 'secondary';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        isSecondary && styles.secondaryButton,
        isOutline && styles.outlineButton,
        (pressed || disabled) && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isOutline ? colors.primary : colors.white} />
      ) : (
        <View style={styles.content}>
          {Icon ? (
            <Icon
              size={18}
              color={isOutline || isSecondary ? colors.primary : colors.white}
              strokeWidth={2.4}
            />
          ) : null}
          <Text
            style={[
              styles.text,
              (isOutline || isSecondary) && styles.secondaryText,
              textStyle,
            ]}
          >
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 18,
    justifyContent: 'center',
    minHeight: 54,
    paddingHorizontal: 20,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.13,
    shadowRadius: 14,
    elevation: 3,
  },
  secondaryButton: {
    backgroundColor: colors.secondarySoft,
    shadowOpacity: 0,
    elevation: 0,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderColor: colors.primary,
    borderWidth: 1.5,
    shadowOpacity: 0,
    elevation: 0,
  },
  pressed: {
    opacity: 0.74,
  },
  content: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
  },
  text: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0,
  },
  secondaryText: {
    color: colors.primary,
  },
});
