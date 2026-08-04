import { useState } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import AboutScreen from '../screens/AboutScreen';
import ContactScreen from '../screens/ContactScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../styles';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const [profileImage, setProfileImage] = useState<ImageSourcePropType>(
    require('../assets/profile.jpg')
  );

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: colors.blue },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" options={{ title: 'Student Portal' }}>
          {(props) => (
            <HomeScreen {...props} profileImage={profileImage} />
          )}
        </Stack.Screen>

        <Stack.Screen name="About" component={AboutScreen} />

        <Stack.Screen name="Contact" component={ContactScreen} />

        <Stack.Screen name="Profile">
          {(props) => (
            <ProfileScreen
              {...props}
              profileImage={profileImage}
              setProfileImage={setProfileImage}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
