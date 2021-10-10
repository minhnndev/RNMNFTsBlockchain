import React, {useState} from 'react';
import {FlatList, Text, TouchableOpacity, View, Image} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {connect} from 'react-redux';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {SharedElement} from 'react-native-shared-element';

import {Main} from '../';
import {COLORS, FONTS, icons, SIZES, NAME} from '../../constants';
import {styles} from './style';

import {nftAssets} from './data';

const Home = props => {
  const navigation = useNavigation();
  const renderItemAssets = () => {
    return (
      <View style={styles.flex1}>
        <FlatList
          style={styles.main}
          contentContainerStyle={styles.listAssets}
          data={nftAssets}
          keyExtractor={item => item.token_id}
          ListHeaderComponent={
            <View style={styles.rowBetween}>
              <Text style={styles.title}>Trending</Text>
              <Feather name="chevron-right" size={28} color={COLORS.white} />
            </View>
          }
          renderItem={({item}) => {
            return (
              <View style={styles.containerAssets}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Details', {item})}>
                  <SharedElement id={`${item.token_id}.photo`}>
                    <Image
                      style={styles.imageAssets}
                      source={item.image_url}
                      resizeMode="cover"
                    />
                  </SharedElement>
                </TouchableOpacity>
                <View style={styles.dataAssets}>
                  <View>
                    <Text style={styles.nameAssets}>{item.name}</Text>
                    <View style={styles.containerInfo}>
                      <Image style={styles.avatar} source={item.owner_image} />
                      <Text style={styles.author}>{item.owner}</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.buyContainer}>
                    <Text style={styles.currentBid}>Current Bid</Text>
                    <Text style={styles.price}>0.01 ETH</Text>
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

export default Home;
