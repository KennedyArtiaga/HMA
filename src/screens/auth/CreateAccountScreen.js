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
import { Leaf, Lock, Mail, User } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import AuthInput from '../../components/AuthInput';
import colors from '../../constants/colors';

export default function CreateAccountScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.brandRow}>
            <View style={styles.logoMark}>
              <Leaf size={26} color={colors.backgroundSoft} fill={colors.backgroundSoft} />
            </View>
            <View>
              <Text style={styles.brandName}>D-HydroQuack</Text>
              <Text style={styles.brandSub}>Create your grow space</Text>
            </View>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.heading}>Create Account</Text>
            <View style={styles.form}>
              <AuthInput
                label="Name"
                placeholder="Full name"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                icon={User}
              />
              <AuthInput
                label="Email"
                placeholder="Email address"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                icon={Mail}
              />
              <AuthInput
                label="Password"
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                icon={Lock}
              />
              <AuthInput
                label="Confirm Password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                icon={Lock}
              />
            </View>

            <AppButton
              title="Create Account"
              onPress={() => navigation.navigate('Success', { message: 'Account created successfully.' })}
              style={styles.button}
            />

            <Pressable onPress={() => navigation.navigate('Login')} style={styles.bottomLink}>
              <Text style={styles.mutedText}>Already have an account? </Text>
              <Text style={styles.linkText}>Back to login</Text>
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
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    marginBottom: 22,
  },
  logoMark: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 20,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  brandName: {
    color: colors.primary,
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 0,
  },
  brandSub: {
    color: colors.textSoft,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 2,
  },
  formCard: {
    backgroundColor: colors.cardLight,
    borderColor: colors.borderSoft,
    borderRadius: 28,
    borderWidth: 1,
    padding: 22,
  },
  heading: {
    color: colors.primary,
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 0,
  },
  form: {
    gap: 14,
    marginTop: 20,
  },
  button: {
    marginTop: 22,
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
