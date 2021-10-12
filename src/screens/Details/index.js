import React, {useState} from 'react';
import {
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
import {COLORS, FONTS, SIZES} from '../../constants';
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
  const [sizeImage, setSizeImage] = useState({w: 500, h: 500});
  // console.log('DATA NFT: ', item);
  const bestHeight =
    (sizeImage.h / sizeImage.w) * (SIZES.width - SIZES.padding);
  // console.log(SIZES.width - SIZES.padding);
  React.useEffect(() => {
    Image.getSize(item.image_url, (w, h) => setSizeImage({w, h}));
  }, [item.image_url]);
  // console.log('Size: ', sizeImage);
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
        <SharedElement id={`item.${item.token_id}.photo`}>
          <Image
            style={[
              styles.image,
              {
                width: SIZES.width - SIZES.padding,
                height: bestHeight,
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
        <View style={styles.containerThumnail}>
          <View />
          <View
            style={[
              styles.containerOwner,
              {
                backgroundColor: item.background_color
                  ? `#${item.background_color}`
                  : COLORS.transparentWhite,
              },
            ]}>
            <Image
              style={styles.avatar}
              source={{
                uri: item.owner.profile_img_url,
              }}
            />
            <Text style={styles.author}>
              {item.owner?.user?.username
                ? item.owner?.user?.username.substring(0, 15)
                : 'Anonymus'}
            </Text>
          </View>
        </View>
        <View style={styles.content}>
          <Text
            style={{color: COLORS.white, ...FONTS.h3, fontWeight: FONTS.bold}}>
            Name: {item.name}
          </Text>
          <Text style={{color: COLORS.white, ...FONTS.h4}}>
            Description: {item.description}
          </Text>
        </View>
        <View style={styles.properties}>
          <FlatList
            numColumns={3}
            data={item.traits}
            keyExtractor={i => i.trait_count}
            // eslint-disable-next-line no-shadow
            renderItem={({item, index}) => {
              return (
                <Animatable.View
                  animation={zoomIn}
                  duration={500}
                  delay={400 + index * 100}
                  style={styles.containerAtb}>
                  <Text style={styles.traitType}>{item.trait_type}</Text>
                  <Text style={styles.traitValue}>{item.value}</Text>
                  <Text style={styles.traitCount}>{item.trait_count}</Text>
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
            {item.last_sale?.payment_token
              ? parseInt(item.last_sale?.payment_token?.eth_price, 2).toFixed(2)
              : 0}{' '}
            {item.last_sale?.payment_token
              ? item.last_sale?.payment_token?.symbol
              : ''}{' '}
            <Text
              style={{
                color: COLORS.white,
                ...FONTS.h4,
              }}>
              (~{' '}
              {item.last_sale?.payment_token
                ? parseInt(
                    item.last_sale?.payment_token?.usd_price,
                    10,
                  ).toFixed(2)
                : 0}{' '}
              USD )
            </Text>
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

Details.sharedElements = (route, otherRoute, showing) => {
  const {item} = route.params;
  return [`item.${item.token_id}.photo`];
};

export default Details;
