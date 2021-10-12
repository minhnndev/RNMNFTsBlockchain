import {StyleSheet} from 'react-native';

import {COLORS, FONTS, icons, SIZES} from '../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  flex1: {
    flex: 1,
  },
  main: {
    flex: 1,
    paddingHorizontal: SIZES.padding,
  },
});
