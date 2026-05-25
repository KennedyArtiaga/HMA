import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Leaf, Lock, Mail } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import AuthInput from '../../components/AuthInput';
import colors from '../../constants/colors';

export default function LoginScreen({ navigation, onLogin }) {
  const [email, setEmail] = useState('hydroquack@example.com');
  const [password, setPassword] = useState('password');

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.brandArea}>
            <View style={styles.logoCircle}>
              <Leaf size={42} color={colors.backgroundSoft} fill={colors.backgroundSoft} />
            </View>
            <Text style={styles.brandName}>D-HydroQuack</Text>
            <Text style={styles.brandSub}>Smart hydroponics dashboard</Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.heading}>Login</Text>
            <Text style={styles.copy}>Monitor your plants and solution health in one place.</Text>

            <View style={styles.form}>
              <AuthInput
                label="Email"
                placeholder="Enter email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                icon={Mail}
              />
              <AuthInput
                label="Password"
                placeholder="Enter password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                icon={Lock}
              />
            </View>

            <Pressable
              onPress={() => navigation.navigate('PasswordRecovery')}
              style={styles.forgotLink}
            >
              <Text style={styles.linkText}>Forgot password?</Text>
            </Pressable>

            <AppButton title="Login" onPress={onLogin} style={styles.loginButton} />

            <Pressable
              onPress={() => navigation.navigate('CreateAccount')}
              style={styles.bottomLink}
            >
              <Text style={styles.mutedText}>Don&apos;t have an account? </Text>
              <Text style={styles.linkText}>Sign up</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 22,
  },
  brandArea: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoCircle: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 34,
    height: 78,
    justifyContent: 'center',
    marginBottom: 14,
    width: 78,
  },
  brandName: {
    color: colors.primary,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 0,
  },
  brandSub: {
    color: colors.textSoft,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 4,
  },
  formCard: {
    backgroundColor: colors.cardLight,
    borderColor: colors.borderSoft,
    borderRadius: 28,
    borderWidth: 1,
    padding: 22,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.09,
    shadowRadius: 18,
    elevation: 3,
  },
  heading: {
    color: colors.primary,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0,
  },
  copy: {
    color: colors.textSoft,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 20,
    marginTop: 6,
  },
  form: {
    gap: 14,
    marginTop: 22,
  },
  forgotLink: {
    alignSelf: 'flex-end',
    paddingVertical: 12,
  },
  loginButton: {
    marginTop: 4,
  },
  bottomLink: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: 18,
  },
  linkText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0,
  },
  mutedText: {
    color: colors.textSoft,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0,
  },
});
