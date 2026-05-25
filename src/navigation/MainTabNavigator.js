import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Droplets, Home, SlidersHorizontal, Sprout, UserCircle } from '../components/VectorIcons';
import colors from '../constants/colors';
import HomeScreen from '../screens/main/HomeScreen';
import SensorControlScreen from '../screens/main/SensorControlScreen';
import NutrientControlScreen from '../screens/main/NutrientControlScreen';
import HydroponicsScreen from '../screens/main/HydroponicsScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import EditProfileScreen from '../screens/extra/EditProfileScreen';
import ChangeEmailScreen from '../screens/extra/ChangeEmailScreen';
import ChangePasswordProfileScreen from '../screens/extra/ChangePasswordProfileScreen';

const Tab = createBottomTabNavigator();
const ProfileStack = createNativeStackNavigator();

function ProfileStackScreen({ onLogout }) {
  return (
    <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStack.Screen name="ProfileMain">
        {(props) => <ProfileScreen {...props} onLogout={onLogout} />}
      </ProfileStack.Screen>
      <ProfileStack.Screen name="EditProfile" component={EditProfileScreen} />
      <ProfileStack.Screen name="ChangeEmail" component={ChangeEmailScreen} />
      <ProfileStack.Screen
        name="ChangePasswordProfile"
        component={ChangePasswordProfileScreen}
      />
    </ProfileStack.Navigator>
  );
}

function TabIcon({ routeName, color, size }) {
  const icons = {
    Home,
    'Sensor Control': SlidersHorizontal,
    'Nutrient Control': Droplets,
    Hydroponics: Sprout,
    Profile: UserCircle,
  };
  const Icon = icons[routeName] || Home;
  return <Icon color={color} size={size} strokeWidth={2.3} />;
}

export default function MainTabNavigator({ onLogout }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarIcon: ({ color, size }) => (
          <TabIcon routeName={route.name} color={color} size={size} />
        ),
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '800',
          letterSpacing: 0,
          paddingBottom: 6,
        },
        tabBarStyle: {
          backgroundColor: colors.cardLight,
          borderColor: colors.borderSoft,
          borderRadius: 24,
          borderTopWidth: 1,
          bottom: 12,
          elevation: 8,
          height: 76,
          left: 12,
          paddingTop: 8,
          position: 'absolute',
          right: 12,
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 16,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Sensor Control" component={SensorControlScreen} />
      <Tab.Screen name="Nutrient Control" component={NutrientControlScreen} />
      <Tab.Screen name="Hydroponics" component={HydroponicsScreen} />
      <Tab.Screen name="Profile">
        {() => <ProfileStackScreen onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
