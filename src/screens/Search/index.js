import React, {useState} from 'react';
import {FlatList, Text, TouchableOpacity, View, Image} from 'react-native';
import {connect} from 'react-redux';

import {Main} from '../';
import {COLORS, FONTS, icons, SIZES} from '../../constants';
import {styles} from './style';

const Search = () => {
  return (
    <Main>
      <View style={styles.container}>
        <Text style={{color: COLORS.white, ...FONTS.h3}}>
          Search Fillter ok
        </Text>
      </View>
    </Main>
  );
};

export default Search;
