import {StyleSheet, Text, View} from 'react-native';
import {COLORS, FONTS, SIZES} from '../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  arrowBack: {
    paddingHorizontal: SIZES.padding,
    position: 'absolute',
    top: 32,
    zIndex: 2,
  },
  image: {
    // width: 300,
    height: 500,
    marginHorizontal: SIZES.radius,
    marginTop: SIZES.padding - 4,
    borderRadius: SIZES.radius,
  },
  containerDeal: {
    backgroundColor: COLORS.darkBlue,
    padding: SIZES.radius,
    marginHorizontal: SIZES.padding,
    borderRadius: SIZES.radius,
  },
  rowAround: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: 12,
  },
  buttonBuy: {
    width: 150,
    paddingVertical: SIZES.base,
    backgroundColor: COLORS.blue,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
  },
  buttonOffer: {
    width: 150,
    paddingVertical: SIZES.base,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    borderWidth: 0.5,
    borderColor: COLORS.blue,
  },
  content: {
    width: SIZES.width,
    alignItems: 'center',
    marginVertical: SIZES.padding / 2,
  },
  containerAtb: {
    width: (SIZES.width - 24 * 3) / 3,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: SIZES.radius,
    borderColor: COLORS.blue,
    borderWidth: 0.5,
    margin: SIZES.radius / 3,
  },
});
