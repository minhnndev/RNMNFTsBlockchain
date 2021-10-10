import {StyleSheet, Dimensions} from 'react-native';
import {COLORS, FONTS, SIZES} from '../../constants';

const ICON_SIZE = 42;
const ITEM_HEIGHT = ICON_SIZE * 2;
const {width} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  header: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SIZES.padding - 4,
    paddingHorizontal: SIZES.padding,
  },
  name: {
    ...FONTS.h2,
    color: COLORS.white,
    fontWeight: 'bold',
    marginHorizontal: 24 / 2,
  },
  title: {
    textAlign: 'center',
    ...FONTS.h3,
    color: COLORS.white,
  },
  desc: {
    ...FONTS.h4,
    color: COLORS.white,
    marginHorizontal: SIZES.padding / 2,
    textAlign: 'center',
  },
  main: {
    alignItems: 'center',
    marginTop: SIZES.padding,
    // marginHorizontal: SIZES.padding / 12,
  },
  containerList: {
    borderColor: COLORS.lightGray3,
    borderWidth: 0.25,
    borderRadius: SIZES.radius,
    marginHorizontal: 24,
  },
  containerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: COLORS.lightGray3,
    borderWidth: 0.25,
    borderRadius: SIZES.radius - 4,
    margin: SIZES.radius,
    padding: SIZES.radius - 4,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  containerNote: {
    padding: 12,
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  nameWallet: {
    ...FONTS.h3,
    fontWeight: 'bold',
    color: COLORS.white,
  },
});
