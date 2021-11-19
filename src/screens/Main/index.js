import React, {useEffect, useRef} from 'react';
import {Animated, View, Alert} from 'react-native';
import {connect} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';

import {styles} from './style';
import {IconTextButton} from '../../components';
import {icons, SIZES} from '../../constants';
import {Upload} from '..';

const Main = ({isTradeModalVisible, children}) => {
  const navigation = useNavigation();
  const showToast = () => {
    Toast.show({
      type: 'info',
      text1: 'Create Collection',
      text2: 'This is comming soon ... 👋',
    });
  };

  const modalAnimatedValue = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isTradeModalVisible) {
      Animated.timing(modalAnimatedValue, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(modalAnimatedValue, {
        toValue: 0,
        duration: 500,
        useNativeDriver: false,
      }).start();
    }
  }, [isTradeModalVisible, modalAnimatedValue]);

  const modalY = modalAnimatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [SIZES.height, SIZES.height - 250],
  });

  return (
    <View style={styles.container}>
      {children}
      {/* Overlay  */}
      {isTradeModalVisible && (
        <Animated.View style={styles.overlay} opacity={modalAnimatedValue} />
      )}

      {/* Modal */}
      <Animated.View style={[styles.animated, {top: modalY}]}>
        <IconTextButton
          label="Single"
          icon={icons.nft}
          onPress={() => navigation.navigate(Upload)}
        />
        <IconTextButton
          label="Collection"
          icon={icons.collection}
          containerStyle={{marginTop: SIZES.base}}
          onPress={() => showToast()}
        />
      </Animated.View>
    </View>
  );
};

const mapStateToProps = state => ({
  isTradeModalVisible: state.tab.isTradeModalVisible,
});

const mapDispatchToProps = {};

export default connect(mapStateToProps)(Main);
