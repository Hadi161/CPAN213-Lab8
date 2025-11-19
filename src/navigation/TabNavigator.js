import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; // Import the bottom tab navigator
import Ionicons from 'react-native-vector-icons/Ionicons';


import StackNavigator from './StackNavigator';
import SearchScreen from '../screens/SearchScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator(); // Create the bottom tab navigator
// Define the TabNavigator component
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
          // Define icons for each tab
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeScreenTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'SearchTab') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'SettingsPage') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },

        tabBarActiveTintColor: '#3A7DFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen 
        name="HomeScreenTab" 
        component={StackNavigator} 
        options={{ title: 'Home' }}
      />

      <Tab.Screen 
        name="SearchTab" 
        component={SearchScreen} 
        options={{ title: 'Search' }}
      />

      <Tab.Screen 
        name="SettingsPage" 
        component={SettingsScreen} 
         options={{ title: 'Settings' }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;

