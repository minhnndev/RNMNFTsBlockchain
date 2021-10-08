import {StyleSheet} from 'react-native';
import {COLORS, FONTS, SIZES} from '../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
    paddingTop: SIZES.padding - 4,
    paddingHorizontal: SIZES.padding,
  },
  flex1: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  name: {
    ...FONTS.h3,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  headerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  main: {
    marginTop: SIZES.padding,
  },
  title: {
    ...FONTS.h1,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  listAssets: {
    marginTop: 20,
    marginBottom: 80,
  },
  containerAssets: {
    marginBottom: SIZES.padding * 2,
  },
  containerInfo: {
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
    backgroundColor: '#232631',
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
