import { useQuery } from 'react-query';
import { fetchText, parseJsonText } from './fetch';

import { IS_PROD, LOCAL_SERVER } from '../constants';

const PRODUCT_PHP = 'product.php';

const getProduct = async ({ categoryName, productName }) => {
  const endpoint = IS_PROD ? PRODUCT_PHP : LOCAL_SERVER + PRODUCT_PHP;
  const data = await fetchText(endpoint + `?category=${categoryName}&product=${productName}`);

  return parseJsonText(data);
};

export const useProduct = ({ categoryName, productName }) =>
  useQuery(`${categoryName}/${productName}`, () => getProduct({ categoryName, productName }));
