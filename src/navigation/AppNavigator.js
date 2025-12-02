import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, TouchableOpacity, StyleSheet } from 'react-native';

import { colors, spacing, shadows } from '../theme';

// Onboarding Screens
import { WelcomeScreen, AssessmentScreen } from '../screens/onboarding';

// Main Screens
import {
  HomeScreen,
  LearningPathScreen,
  ConnectScreen,
  HubScreen,
  SOSScreen,
  ProfileScreen,
} from '../screens/main';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Custom Tab Bar Button for SOS
const SOSTabButton = ({ children, onPress }) => (
  <TouchableOpacity
    style={styles.sosButton}
    onPress={onPress}
    activeOpacity={0.8}
  >
    <View style={styles.sosButtonInner}>
      {children}
    </View>
  </TouchableOpacity>
);

// Main Tab Navigator
const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'LearningPath':
              iconName = focused ? 'git-network' : 'git-network-outline';
              break;
            case 'Connect':
              iconName = focused ? 'people' : 'people-outline';
              break;
            case 'Hub':
              iconName = focused ? 'calendar' : 'calendar-outline';
              break;
            case 'SOS':
              iconName = 'heart';
              break;
            default:
              iconName = 'ellipse';
          }

          return (
            <Ionicons
              name={iconName}
              size={route.name === 'SOS' ? 28 : size}
              color={route.name === 'SOS' ? colors.textOnPrimary : color}
            />
          );
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarItemStyle: styles.tabBarItem,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="LearningPath"
        component={LearningPathScreen}
        options={{ tabBarLabel: 'Learn' }}
      />
      <Tab.Screen
        name="SOS"
        component={SOSScreen}
        options={{
          tabBarLabel: '',
          tabBarButton: (props) => <SOSTabButton {...props} />,
        }}
      />
      <Tab.Screen
        name="Connect"
        component={ConnectScreen}
        options={{ tabBarLabel: 'Connect' }}
      />
      <Tab.Screen
        name="Hub"
        component={HubScreen}
        options={{ tabBarLabel: 'Hub' }}
      />
    </Tab.Navigator>
  );
};

// Root Navigator
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Welcome"
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Assessment" component={AssessmentScreen} />
        <Stack.Screen name="MainApp" component={MainTabNavigator} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 85,
    backgroundColor: colors.surface,
    borderTopWidth: 0,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    ...shadows.lg,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
  tabBarItem: {
    paddingTop: 5,
  },
  sosButton: {
    top: -20,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.lg,
  },
  sosButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.sos,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AppNavigator;
