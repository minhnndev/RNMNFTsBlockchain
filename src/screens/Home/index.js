import React, {useState} from 'react';
import {FlatList, Text, TouchableOpacity, View, Image} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {connect} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

import {Main} from '../';
import {COLORS, FONTS, icons, SIZES, NAME} from '../../constants';
import {styles} from './style';

import {nftAssets} from './data';

const Home = props => {
  const renderItemAssets = () => {
    return (
      <View style={styles.listAssets}>
        <FlatList
          data={nftAssets}
          keyExtractor={item => item.token_id}
          renderItem={({item}) => {
            return (
              <View style={styles.containerAssets}>
                <TouchableOpacity>
                  <Image
                    style={styles.imageAssets}
                    source={item.image_url}
                    resizeMode="cover"
                  />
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
              style={styles.logo}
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
        <View style={styles.main}>
          <View style={styles.rowBetween}>
            <Text style={styles.title}>Trending</Text>
            <Feather name="chevron-right" size={28} color={COLORS.white} />
          </View>
          {/* ITEM */}
          {renderItemAssets()}
        </View>
      </View>
    </Main>
  );
};

export default Home;
