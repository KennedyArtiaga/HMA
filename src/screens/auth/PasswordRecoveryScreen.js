import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Mail } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import AuthInput from '../../components/AuthInput';
import HeaderBar from '../../components/HeaderBar';
import colors from '../../constants/colors';

export default function PasswordRecoveryScreen({ navigation }) {
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Password Recovery"
        subtitle="D-HydroQuack"
        showBack
        onBack={() => navigation.goBack()}
        rightIcon={null}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <Text style={styles.heading}>Recover Account</Text>
            <Text style={styles.copy}>
              Enter your email address to receive a static verification flow preview.
            </Text>
            <View style={styles.form}>
              <AuthInput
                label="Email"
                placeholder="Email address"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                icon={Mail}
              />
            </View>
            <AppButton
              title="Send Verification"
              onPress={() => navigation.navigate('VerificationCode')}
              style={styles.button}
            />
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
  card: {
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
  copy: {
    color: colors.textSoft,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 20,
    marginTop: 8,
  },
  form: {
    marginTop: 22,
  },
  button: {
    marginTop: 22,
  },
});
