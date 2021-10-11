/**
 * @format
 * @flow strict-local
 */

import React from 'react';
import {LogBox} from 'react-native';
import {Provider as StoreProvider} from 'react-redux';
import {NavigationContainer} from '@react-navigation/native';
import AppStack from './src/navigation/appStack';
import store from './src/redux/store/store';

const App = () => {
  LogBox.ignoreLogs([
    'Remote Debugger',
    'VirtualizedLists should never be nested inside plain ScrollViews',
    'Non-serializable values were found in the navigation state',
  ]);
  return (
    <StoreProvider store={store}>
      <NavigationContainer>
        <AppStack />
      </NavigationContainer>
    </StoreProvider>
  );
};

export default App;
