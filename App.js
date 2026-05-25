import 'react-native-gesture-handler';

import { StatusBar } from 'expo-status-bar';
import RootNavigator from './src/navigation/RootNavigator';
import colors from './src/constants/colors';

export default function App() {
  return (
    <>
      <StatusBar style="dark" backgroundColor={colors.background} />
      <RootNavigator />
    </>
  );
}
