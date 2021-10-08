import axios from 'axios';

export const COIN_URL = 'https://api.coingecko.com/api';
export const NFTS_URL = 'https://api.opensea.io/api/v1/';

export const getHeader = () => {
  var header = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
  return header;
};

export const getDataCoin = async url => {
  return await axios
    .get(COIN_URL + url, {
      headers: getHeader(),
    })
    .then(res => {
      return res;
    })
    .catch(error => {
      if (error?.response) {
        return error?.response;
      }
      return {status: 400};
    });
};

export const getDataNFTs = async url => {
  return await axios
    .get(NFTS_URL + url, {
      headers: getHeader(),
    })
    .then(res => {
      return res;
    })
    .catch(error => {
      if (error?.response) {
        return error?.response;
      }
      return {status: 400};
    });
};
