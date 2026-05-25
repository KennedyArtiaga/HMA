import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import HeaderBar from '../../components/HeaderBar';
import colors from '../../constants/colors';

export default function VerificationCodeScreen({ navigation }) {
  const [code, setCode] = useState(['', '', '', '', '', '']);

  const updateCode = (index, value) => {
    const nextCode = [...code];
    nextCode[index] = value.slice(-1);
    setCode(nextCode);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Verification"
        subtitle="Enter six digit code"
        showBack
        onBack={() => navigation.goBack()}
        rightIcon={null}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.heading}>Check your email</Text>
          <Text style={styles.copy}>Use the six verification boxes to preview the reset flow.</Text>
          <View style={styles.codeRow}>
            {code.map((digit, index) => (
              <TextInput
                key={`code-${index}`}
                value={digit}
                onChangeText={(value) => updateCode(index, value)}
                keyboardType="number-pad"
                maxLength={1}
                style={styles.codeBox}
              />
            ))}
          </View>
          <AppButton
            title="Verify"
            onPress={() => navigation.navigate('ChangePassword')}
            style={styles.button}
          />
          <Text style={styles.resendText}>Didn&apos;t receive the code? Resend code</Text>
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
  codeRow: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
    marginTop: 24,
  },
  codeBox: {
    backgroundColor: colors.backgroundSoft,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1.2,
    color: colors.primary,
    flex: 1,
    fontSize: 22,
    fontWeight: '900',
    height: 54,
    textAlign: 'center',
  },
  button: {
    marginTop: 24,
  },
  resendText: {
    color: colors.textSoft,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
    marginTop: 18,
    textAlign: 'center',
  },
});
