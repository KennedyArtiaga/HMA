import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CircleCheckBig } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import colors from '../../constants/colors';

export default function SuccessScreen({ navigation, route }) {
  const message = route.params?.message || 'Your request was completed successfully.';

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <CircleCheckBig size={46} color={colors.backgroundSoft} strokeWidth={2.5} />
          </View>
          <Text style={styles.heading}>Success</Text>
          <Text style={styles.copy}>{message}</Text>
          <AppButton
            title="Continue"
            onPress={() => navigation.navigate('Login')}
            style={styles.button}
          />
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
    flexGrow: 1,
    justifyContent: 'center',
    padding: 22,
  },
  card: {
    alignItems: 'center',
    backgroundColor: colors.cardLight,
    borderColor: colors.borderSoft,
    borderRadius: 28,
    borderWidth: 1,
    padding: 26,
  },
  iconCircle: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 42,
    height: 84,
    justifyContent: 'center',
    width: 84,
  },
  heading: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 18,
  },
  copy: {
    color: colors.textSoft,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 22,
    marginTop: 8,
    textAlign: 'center',
  },
  button: {
    marginTop: 26,
    width: '100%',
  },
});
