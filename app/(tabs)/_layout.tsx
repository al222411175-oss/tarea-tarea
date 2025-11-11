import { Tabs } from 'expo-router';
import React from 'react';
import { useColorScheme } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#7a3bbd',
        headerShown: false,
      }}>
      <Tabs.Screen
        name="form"
        options={{
          title: 'Formulario',
          tabBarIcon: ({ color }) => <Ionicons size={24} name="person-add" color={color} />,
        }}
      />
      <Tabs.Screen
        name="charts"
        options={{
          title: 'Gráficos',
          tabBarIcon: ({ color }) => <Ionicons size={24} name="stats-chart" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <Ionicons size={24} name="rocket" color={color} />,
        }}
      />
    </Tabs>
  );
}
