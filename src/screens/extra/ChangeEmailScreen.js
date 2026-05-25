import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Mail } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import AuthInput from '../../components/AuthInput';
import HeaderBar from '../../components/HeaderBar';
import colors from '../../constants/colors';
import { userProfile } from '../../constants/dummyData';

export default function ChangeEmailScreen({ navigation }) {
  const [currentEmail, setCurrentEmail] = useState(userProfile.email);
  const [newEmail, setNewEmail] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Change Email"
        subtitle="Update contact email"
        showBack
        onBack={() => navigation.goBack()}
        rightIcon={null}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.formCard}>
            <AuthInput
              label="Current Email"
              placeholder="Current email"
              value={currentEmail}
              onChangeText={setCurrentEmail}
              keyboardType="email-address"
              icon={Mail}
            />
            <AuthInput
              label="New Email"
              placeholder="New email"
              value={newEmail}
              onChangeText={setNewEmail}
              keyboardType="email-address"
              icon={Mail}
            />
            <AppButton title="Save" onPress={() => navigation.goBack()} style={styles.button} />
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
    padding: 20,
    paddingBottom: 112,
  },
  formCard: {
    backgroundColor: colors.cardLight,
    borderColor: colors.borderSoft,
    borderRadius: 28,
    borderWidth: 1,
    gap: 14,
    padding: 20,
  },
  button: {
    marginTop: 8,
  },
});
