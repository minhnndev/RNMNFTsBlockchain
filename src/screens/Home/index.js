import React, {useState, useEffect} from 'react';
import {FlatList, Text, TouchableOpacity, View, Image} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {connect} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {SharedElement} from 'react-native-shared-element';

import {Main} from '../';
import {COLORS, SIZES, NAME} from '../../constants';
import {styles} from './style';
import {getNFTsAssets} from '../../redux/actions/nftAssetsActions';

import AsyncStorage from '@react-native-async-storage/async-storage';
import WalletConnectClient from '@walletconnect/client';
import {CLIENT_EVENTS} from '@walletconnect/client';
import {PairingTypes} from '@walletconnect/types';

const Home = props => {
  const {assets, getAssets} = props;
  const [limit, setLimit] = useState(20);
  console.log('Limit: ', limit);
  // console.log('Assets DATA: ', assets.assets);
  const navigation = useNavigation();

  useEffect(() => {
    getAssets();
  }, [getAssets]);

  const renderItemAssets = () => {
    return (
      <View style={styles.flex1}>
        <FlatList
          style={styles.main}
          contentContainerStyle={styles.listAssets}
          data={assets.assets}
          keyExtractor={item => item.token_id}
          ListHeaderComponent={
            <View style={styles.rowBetween}>
              <Text style={styles.title}>Trending</Text>
              <Feather name="chevron-right" size={28} color={COLORS.white} />
            </View>
          }
          onEndReachedThreshold={0.5}
          onEndReached={() => {
            setLimit(limit + 10);
          }}
          renderItem={({item}) => {
            return (
              <View style={styles.containerAssets}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Details', {item})}>
                  <SharedElement id={`item.${item.token_id}.photo`}>
                    <Image
                      style={[
                        styles.imageAssets,
                        {
                          backgroundColor: item.background_color
                            ? `#${item.background_color}`
                            : COLORS.black,
                        },
                      ]}
                      source={{
                        uri: item.image_url,
                      }}
                      resizeMode="cover"
                    />
                  </SharedElement>
                </TouchableOpacity>
                <View style={styles.dataAssets}>
                  <View>
                    <Text
                      style={[
                        styles.nameAssets,
                        // eslint-disable-next-line react-native/no-inline-styles
                        {fontSize: item.name?.length < 18 ? 24 : 18},
                      ]}>
                      {item.name ? item.name : item.collection.name}
                    </Text>
                    <View style={styles.containerOwner}>
                      <Image
                        style={styles.avatar}
                        source={{
                          uri: item.owner.profile_img_url,
                        }}
                      />
                      <Text style={styles.author}>
                        {item.owner?.user?.username
                          ? item.owner?.user?.username.substring(0, 24)
                          : 'Anonymus'}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.buyContainer}>
                    <Text style={styles.currentBid}>Current Bid</Text>
                    <Text style={styles.price}>
                      {item.last_sale?.payment_token
                        ? parseInt(
                            item.last_sale?.payment_token?.eth_price,
                            2,
                          ).toFixed(2)
                        : 0}{' '}
                      {item.last_sale?.payment_token
                        ? item.last_sale?.payment_token?.symbol
                        : ''}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
        />
      </View>
    );
  };

  return (
    <Main>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerItem}>
            <Image
              style={[styles.logo, {marginLeft: -SIZES.base}]}
              source={require('../../assets/image/ethereumAnimated.gif')}
              resizeMode="contain"
            />
            <Text style={styles.name}>{NAME.app}</Text>
          </View>
          <Image
            style={styles.logo}
            source={require('../../assets/image/isnotpengu.png')}
            resizeMode="cover"
          />
        </View>
        {renderItemAssets()}
      </View>
    </Main>
  );
};

const mapStateToProps = state => {
  return {
    assets: state.asset.assets,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    getAssets: () => {
      return dispatch(getNFTsAssets());
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);
