import {
  GET_NFT_ASSETS_BEGIN,
  GET_NFT_ASSETS_SUCCESS,
  GET_NFT_ASSETS_FAILURE,
} from '../actions/nftAssetsActions';

const initialState = {
  assets: [],
  error: null,
  loading: false,
};

const asset = (state = initialState, action) => {
  switch (action.type) {
    case GET_NFT_ASSETS_BEGIN:
      return {
        ...state,
        loading: true,
      };
    case GET_NFT_ASSETS_SUCCESS:
      return {
        ...state,
        assets: action.payload.assets,
      };
    case GET_NFT_ASSETS_FAILURE:
      return {
        ...state,
        error: action.payload.error,
      };
    default:
      return state;
  }
};

export default asset;
