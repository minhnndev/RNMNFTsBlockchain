import React from 'react';
import {
  createStackNavigator,
  CardStyleInterpolators,
} from '@react-navigation/stack';
import {createSharedElementStackNavigator} from 'react-navigation-shared-element';

import Tabs from './tabNavigation';
import {Home, Profile, Details, Upload, Connect} from '../screens';

// const Stack = createStackNavigator();
const Stack = createSharedElementStackNavigator();

const appStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Main"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Main" component={Tabs} />
      <Stack.Screen
        name="Details"
        component={Details}
        options={{
          gestureEnabled: true,
          transitionSpec: {
            open: {animation: 'timing', config: {duration: 200}},
            close: {animation: 'timing', config: {duration: 200}},
          },
          cardStyleInterpolator: ({current: {progress}}) => {
            return {
              cardStyle: {
                opacity: progress,
              },
            };
          },
        }}
      />
      <Stack.Screen name="Connect" component={Connect} />
      <Stack.Screen name="Upload" component={Upload} />
    </Stack.Navigator>
  );
};

export default appStack;
