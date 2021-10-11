import axios from 'axios';
import {getDataNFTsAsset, NFTS_URL} from '../../api/Service';

export const GET_NFT_ASSETS_BEGIN = 'GET_NFT_ASSETS_BEGIN';
export const GET_NFT_ASSETS_SUCCESS = 'GET_NFT_ASSETS_SUCCESS';
export const GET_NFT_ASSETS_FAILURE = 'GET_NFT_ASSETS_FAILURE';

export const getNftAssetsBegin = () => ({
  type: GET_NFT_ASSETS_BEGIN,
});

export const getNftAssetsSuccess = assets => ({
  type: GET_NFT_ASSETS_SUCCESS,
  payload: {assets},
});

export const getNftAssetsFailure = error => ({
  type: GET_NFT_ASSETS_FAILURE,
  payload: {error},
});

export const getNFTsAssets = (direction = 'asc', limit = 20) => {
  return dispatch => {
    dispatch(getNftAssetsBegin());
    let apiURL = `https://api.opensea.io/api/v1/assets?order_direction=${direction}&offset=0&limit=${limit}`;

    return axios({
      url: apiURL,
      method: 'GET',
      headers: {
        Accept: 'Application/json',
      },
    })
      .then(res => {
        // console.log(' Assets: ', res.data);
        if (res.status === 200) {
          dispatch(getNftAssetsSuccess(res.data));
        } else {
          dispatch(getNftAssetsFailure(res.data));
        }
      })
      .catch(error => {
        dispatch(getNftAssetsFailure(error));
      });
  };
};
