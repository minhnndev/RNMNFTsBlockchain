import React from 'react';
import {
  Animated,
  FlatList,
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {COLORS, FONTS, SIZES, ITEM} from '../../constants';
import {styles} from './style';

const Connect = ({navigation}) => {
  const WalletOptions = ({source, title, onPress}) => {
    return (
      <TouchableOpacity style={styles.containerButton} onPress={onPress}>
        <View style={styles.buttonContent}>
          <Image style={styles.logo} source={source} />
          <Text style={styles.nameWallet}>{title}</Text>
        </View>
        <Feather name="chevron-right" size={24} color={COLORS.white} />
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Feather
          name="arrow-left"
          size={24}
          color={COLORS.white}
          style={styles.arrowBack}
          onPress={() => navigation.goBack()}
        />
        <Text style={styles.name}>Connect wallet</Text>
      </View>
      <View style={styles.main}>
        <Image
          style={styles.image}
          source={require('../../assets/image/wallet.png')}
        />
        <View style={styles.containerList}>
          <View style={styles.containerNote}>
            <Text style={styles.title}>Choose your Wallet</Text>
            <Text style={styles.desc}>
              By connecting your wallet, you agree to our{' '}
              <Text style={[styles.desc, {fontWeight: FONTS.bold}]}>
                Term of Service
              </Text>{' '}
              and our{' '}
              <Text style={[styles.desc, {fontWeight: FONTS.bold}]}>
                Pricacy Policy
              </Text>
            </Text>
          </View>
          <WalletOptions
            title="MetaMask"
            source={require('../../assets/image/logo/metamask.png')}
          />
          <WalletOptions
            title="Rainbow"
            source={require('../../assets/image/logo/rainbow.png')}
          />
          <WalletOptions
            title="Coinbase"
            source={require('../../assets/image/logo/coinbase.png')}
          />
        </View>
      </View>
    </View>
  );
};

export default Connect;
