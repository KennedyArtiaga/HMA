import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Bell,
  ChevronRight,
  Info,
  KeyRound,
  LogOut,
  Mail,
  UserPen,
} from '../../components/VectorIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeaderBar from '../../components/HeaderBar';
import colors from '../../constants/colors';
import { userProfile } from '../../constants/dummyData';

export default function ProfileScreen({ navigation, onLogout }) {
  const menuItems = [
    {
      id: 'edit',
      label: 'Edit Profile',
      icon: UserPen,
      onPress: () => navigation.navigate('EditProfile'),
    },
    {
      id: 'email',
      label: 'Change Email',
      icon: Mail,
      onPress: () => navigation.navigate('ChangeEmail'),
    },
    {
      id: 'password',
      label: 'Change Password',
      icon: KeyRound,
      onPress: () => navigation.navigate('ChangePasswordProfile'),
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      onPress: () => {},
    },
    {
      id: 'about',
      label: 'About',
      icon: Info,
      onPress: () => {},
    },
    {
      id: 'logout',
      label: 'Logout',
      icon: LogOut,
      onPress: onLogout,
      danger: true,
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar title="Profile" subtitle="Account settings" rightIcon={null} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DQ</Text>
          </View>
          <Text style={styles.name}>{userProfile.name}</Text>
          <Text style={styles.email}>{userProfile.email}</Text>
          <Text style={styles.location}>{userProfile.location}</Text>
        </View>

        <View style={styles.menuList}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Pressable
                key={item.id}
                onPress={item.onPress}
                style={({ pressed }) => [styles.menuCard, pressed && styles.pressed]}
              >
                <View style={[styles.menuIcon, item.danger && styles.dangerIcon]}>
                  <Icon
                    size={20}
                    color={item.danger ? colors.danger : colors.primary}
                    strokeWidth={2.3}
                  />
                </View>
                <Text style={[styles.menuLabel, item.danger && styles.dangerText]}>
                  {item.label}
                </Text>
                {!item.danger ? (
                  <ChevronRight size={20} color={colors.textSoft} strokeWidth={2.3} />
                ) : null}
              </Pressable>
            );
          })}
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
    paddingBottom: 112,
    paddingHorizontal: 20,
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: colors.cardLight,
    borderColor: colors.borderSoft,
    borderRadius: 28,
    borderWidth: 1,
    marginBottom: 20,
    padding: 24,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 42,
    height: 84,
    justifyContent: 'center',
    width: 84,
  },
  avatarText: {
    color: colors.backgroundSoft,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0,
  },
  name: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 14,
  },
  email: {
    color: colors.textSoft,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0,
    marginTop: 4,
  },
  location: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 6,
  },
  menuList: {
    gap: 11,
  },
  menuCard: {
    alignItems: 'center',
    backgroundColor: colors.cardLight,
    borderColor: colors.borderSoft,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    minHeight: 58,
    paddingHorizontal: 14,
  },
  pressed: {
    opacity: 0.75,
  },
  menuIcon: {
    alignItems: 'center',
    backgroundColor: colors.secondarySoft,
    borderRadius: 14,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  dangerIcon: {
    backgroundColor: '#F6DFD9',
  },
  menuLabel: {
    color: colors.primary,
    flex: 1,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0,
  },
  dangerText: {
    color: colors.danger,
  },
});
