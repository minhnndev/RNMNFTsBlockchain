import React, {useEffect, useState} from 'react';
import {Text, View, FlatList, Image, TouchableOpacity, Dimensions} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import ImagePicker from '@baronha/react-native-multiple-image-picker';

import {styles} from './style';
import {icons, SIZES, COLORS} from '../../constants';

const {width} = Dimensions.get('window');

const IMAGE_WIDTH = (width - 24) / 3;

const Upload = ({navigation}) => {
  const [images, setImages] = useState([]);

  const openPicker = async () => {
    try {
      const response = await ImagePicker.openPicker({
        selectedAssets: images,
        isExportThumbnail: true,
        maxVideo: 1,
        usedCameraButton: false,
        singleSelectedMode: true,
        isCrop: true,
        isCropCircle: true,
        // selectedColor: '#f9813a',
      });
      console.log('done: ', response);
      setImages([response]);
    } catch (e) {
      console.log(e.code, e.message);
    }
  };

  const onDelete = value => {
    const data = images.filter(
      item =>
        item?.localIdentifier &&
        item?.localIdentifier !== value?.localIdentifier,
    );
    setImages(data);
  };

  const renderItem = ({item, index}) => {
    return (
      <View>
        <Image
          width={IMAGE_WIDTH}
          source={{
            uri:
              item?.type === 'video'
                ? item?.thumbnail ?? ''
                : 'file://' + item?.crop?.cropPath,
          }}
          style={styles.media}
        />
        <TouchableOpacity
          onPress={() => onDelete(item)}
          activeOpacity={0.9}
          style={styles.buttonDelete}>
          <Text style={styles.titleDelete}>Xoá</Text>
        </TouchableOpacity>
      </View>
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
        <Text style={styles.name}>Upload Assets</Text>
      </View>
      <FlatList
        style={[
          styles.container,
          {
            paddingTop: 6,
          },
        ]}
        data={images}
        keyExtractor={(item, index) => (item?.filename ?? item?.path) + index}
        renderItem={renderItem}
        numColumns={3}
      />
      <View style={styles.bottom}>
        <TouchableOpacity style={styles.openPicker} onPress={openPicker}>
          <Text style={styles.openText}>open</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity>
        <Text style={{color: COLORS.white}}>Create NFT</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Upload;
