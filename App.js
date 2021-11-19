/**
 * @format
 * @flow strict-local
 */

import React from 'react';
import {LogBox} from 'react-native';
import {Provider as StoreProvider} from 'react-redux';
import {NavigationContainer} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import AppStack from './src/navigation/appStack';
import store from './src/redux/store/store';

import './shim.js';
import crypto from 'crypto';

import WalletConnectClient from '@walletconnect/client';
import {CLIENT_EVENTS} from '@walletconnect/client';
import {PairingTypes} from '@walletconnect/types';

async () => {
  const client = await WalletConnectClient.init({
    apiKey: '3a3407289099e8924f71be52cc486352',
    relayProvider: 'wss://relay.walletconnect.com',
    metadata: {
      name: 'MNTFs Dapp',
      description: 'MNTFs Dapp',
      url: '#',
      icons: ['https://walletconnect.com/walletconnect-logo.png'],
    },
    storageOptions: {
      asyncStorage: AsyncStorage,
    },
  });
  client.on(
    CLIENT_EVENTS.pairing.proposal,
    async (proposal: PairingTypes.Proposal) => {
      // uri should be shared with the Wallet either through QR Code scanning or mobile deep linking
      const {uri} = proposal.signal.params;
    },
  );
  console.log('Client: ', {client});

  const session = await client.connect({
    permissions: {
      blockchain: {
        chains: ['eip155:1'],
      },
      jsonrpc: {
        methods: ['eth_sendTransaction', 'personal_sign', 'eth_signTypedData'],
      },
    },
  });
};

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
        <Toast />
      </NavigationContainer>
    </StoreProvider>
  );
};

export default App;
