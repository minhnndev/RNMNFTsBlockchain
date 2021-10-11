import {combineReducers} from 'redux';

import tab from './tab';
import hold from './hold';
import coin from './coin';
import asset from './asset';

const rootReducer = combineReducers({tab, hold, coin, asset});

export default rootReducer;
