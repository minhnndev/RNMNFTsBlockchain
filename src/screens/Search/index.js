import React, {useState, useEffect} from 'react';
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  Image,
} from 'react-native';
import {connect} from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import {SharedElement} from 'react-native-shared-element';

import {Main} from '../';
import {HeaderBar} from '../../components';
import {getNFTsAssets} from '../../redux/actions/nftAssetsActions';
import {COLORS, FONTS, icons, SIZES} from '../../constants';
import {styles} from './style';

const Search = props => {
  const {assets, getAssets} = props;
  const navigation = useNavigation();

  const [search, setSearch] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [masterData, setMasterData] = useState([]);
  useEffect(() => {
    getAssets();
  }, [getAssets]);

  useEffect(() => {
    if (assets) {
      setFilteredData(assets.assets);
      setMasterData(assets.assets);
    }
  }, [assets]);

  const searchFilterFunction = text => {
    if (text) {
      const newData = masterData.filter(function (item) {
        const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredData(newData);
      setSearch(text);
    } else {
      setFilteredData(masterData);
      setSearch(text);
    }
  };
  return (
    <Main>
      <View style={styles.container}>
        <HeaderBar title="Search" />
        <View style={styles.main}>
          <View style={styles.containerSearch}>
            <TextInput
              placeholder="Search anything ..."
              placeholderTextColor={COLORS.lightGray3}
              style={styles.searchInput}
              onChangeText={text => searchFilterFunction(text)}
              value={search}
              underlineColorAndroid="transparent"
            />
            <AntDesign
              name="search1"
              size={27}
              color={COLORS.lightGray3}
              style={styles.iconSearch}
            />
          </View>
          <View style={styles.flex1}>
            <FlatList
              data={filteredData}
              keyExtractor={item => item.token_id}
              ListHeaderComponent={
                <View style={styles.rowBetween}>
                  <Text style={styles.title}>Results</Text>
                  {/* <Feather
                    name="chevron-right"
                    size={28}
                    color={COLORS.white}
                  /> */}
                </View>
              }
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
        </View>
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

export default connect(mapStateToProps, mapDispatchToProps)(Search);
