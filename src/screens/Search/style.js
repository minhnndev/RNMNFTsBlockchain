import {StyleSheet} from 'react-native';

import {COLORS, FONTS, SIZES} from '../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  flex1: {
    flex: 1,
    marginTop: SIZES.padding,
  },
  main: {
    flex: 1,
    paddingHorizontal: SIZES.padding,
  },
  containerSearch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: SIZES.radius * 2,
    borderWidth: 1,
    borderColor: COLORS.lightGray3,
  },
  searchInput: {
    flex: 1,
    paddingLeft: 12,
    color: COLORS.white,
    ...FONTS.h4,
  },
  iconSearch: {
    marginHorizontal: 12,
  },

  //===========
  name: {
    ...FONTS.h3,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  title: {
    ...FONTS.h2,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  listAssets: {
    marginHorizontal: SIZES.padding,
  },
  containerAssets: {
    marginBottom: SIZES.padding * 2,
  },
  containerOwner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageAssets: {
    borderTopLeftRadius: SIZES.radius,
    borderTopRightRadius: SIZES.radius,
    width: SIZES.width - SIZES.padding * 2,
    height: 250,
  },
  dataAssets: {
    backgroundColor: COLORS.darkBlue,
    borderBottomLeftRadius: SIZES.radius,
    borderBottomRightRadius: SIZES.radius,
    padding: SIZES.radius,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: SIZES.radius,
  },
  nameAssets: {
    ...FONTS.h2,
    color: COLORS.white,
    fontWeight: 'bold',
    marginBottom: SIZES.radius,
  },
  author: {
    ...FONTS.h4,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  buyContainer: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.padding - 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentBid: {
    paddingHorizontal: SIZES.radius,
    ...FONTS.h4,
    color: COLORS.black,
  },
  price: {
    ...FONTS.h3,
    fontWeight: 'bold',
    color: COLORS.black,
  },
});
