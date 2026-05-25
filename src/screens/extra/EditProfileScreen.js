import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Mail, User } from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../components/AppButton';
import AuthInput from '../../components/AuthInput';
import HeaderBar from '../../components/HeaderBar';
import colors from '../../constants/colors';
import { userProfile } from '../../constants/dummyData';

export default function EditProfileScreen({ navigation }) {
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Edit Profile"
        subtitle="Profile details"
        showBack
        onBack={() => navigation.goBack()}
        rightIcon={null}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DQ</Text>
          </View>

          <View style={styles.formCard}>
            <AuthInput
              label="Name"
              placeholder="Name"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              icon={User}
            />
            <AuthInput
              label="Email"
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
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
  avatar: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.primary,
    borderRadius: 44,
    height: 88,
    justifyContent: 'center',
    marginBottom: 20,
    width: 88,
  },
  avatarText: {
    color: colors.backgroundSoft,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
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
