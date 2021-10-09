import React from 'react';
import {
  Animated,
  FlatList,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {SharedElement} from 'react-native-shared-element';
import * as Animatable from 'react-native-animatable';
import {COLORS, FONTS, SIZES, ITEM, spec} from '../../constants';
import {styles} from './style';

const zoomIn = {
  0: {
    opacity: 0,
    scale: 0,
  },
  1: {
    opacity: 1,
    scale: 1,
  },
};

const Details = ({navigation, route}) => {
  const {item} = route.params;
  const attribute = Object.entries(item.properties);
  return (
    <View style={styles.container}>
      <ScrollView>
        <AntDesign
          name="arrowleft"
          size={24}
          color={COLORS.white}
          style={styles.arrowBack}
          onPress={() => navigation.goBack()}
        />
        <SharedElement id={`${item.token_id}.photo`}>
          <Image
            source={item.image_url}
            resizeMode="cover"
            style={{width: SIZES.width}}
          />
        </SharedElement>
        <View style={{marginHorizontal: SIZES.padding}}>
          <Text
            style={{color: COLORS.white, ...FONTS.h3, fontWeight: FONTS.bold}}>
            Description: {item.desc}
          </Text>
        </View>
        <View style={styles.content}>
          <FlatList
            numColumns={3}
            data={attribute}
            keyExtractor={i => i}
            renderItem={({item, index}) => {
              return (
                <Animatable.View
                  animation={zoomIn}
                  duration={500}
                  delay={400 + index * 100}
                  style={styles.containerAtb}>
                  <Text style={{color: COLORS.white, ...FONTS.h4}}>
                    {item[0]}
                  </Text>
                  <Text
                    style={{
                      color: COLORS.white,
                      ...FONTS.h3,
                      fontWeight: FONTS.bold,
                    }}>
                    {item[1]}
                  </Text>
                </Animatable.View>
              );
            }}
          />
        </View>
        {/* <View style={{marginHorizontal: SIZES.padding}}>
          <Text style={{color: COLORS.white, ...FONTS.h4}}>
            Contract Address: {item.token_id}
          </Text>
          <Text style={{color: COLORS.white, ...FONTS.h4}}>
            Token Standard: {item.standard}
          </Text>
          <Text style={{color: COLORS.white, ...FONTS.h4}}>
            Blockchain: {item.blockchain}
          </Text>
        </View> */}
        <View style={styles.containerDeal}>
          <Text style={{color: COLORS.white, ...FONTS.h4}}>Current price</Text>
          <Text
            style={{color: COLORS.white, ...FONTS.h3, fontWeight: FONTS.bold}}>
            0.01 ETH (~ $36.235)
          </Text>
          <View style={styles.rowAround}>
            <TouchableOpacity style={styles.buttonBuy}>
              <Text
                style={{
                  color: COLORS.white,
                  ...FONTS.h3,
                  fontWeight: FONTS.bold,
                }}>
                Buy now
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonOffer}>
              <Text
                style={{
                  color: COLORS.blue,
                  ...FONTS.h3,
                  fontWeight: FONTS.bold,
                }}>
                New Offer
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

Details.sharedElements = (route, ortherRoute, showing) => {
  const {item} = route.params;
  return [`${item.token_id}.photo`];
};

export default Details;
