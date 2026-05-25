import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Lock } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import AuthInput from '../../components/AuthInput';
import HeaderBar from '../../components/HeaderBar';
import colors from '../../constants/colors';

export default function ChangePasswordScreen({ navigation }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Change Password"
        subtitle="Create a new password"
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
            <Text style={styles.heading}>New Password</Text>
            <View style={styles.form}>
              <AuthInput
                label="New Password"
                placeholder="New password"
                value={newPassword}
                onChangeText={setNewPassword}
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
              title="Submit"
              onPress={() => navigation.navigate('Success', { message: 'Password changed successfully.' })}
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
  form: {
    gap: 14,
    marginTop: 22,
  },
  button: {
    marginTop: 22,
  },
});
