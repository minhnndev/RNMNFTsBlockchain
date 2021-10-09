import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

import Tabs from './tabNavigation';
import {Home, Profile, Details} from '../screens';

const Stack = createStackNavigator();

const appStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Main"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Main" component={Tabs} />
      <Stack.Screen name="Details" component={Details} />
    </Stack.Navigator>
  );
};

export default appStack;
