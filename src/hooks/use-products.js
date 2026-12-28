import { useQuery } from 'react-query';
import { fetchText, parseJsonText } from './fetch';

import { IS_PROD, LOCAL_SERVER } from '../constants';

const PRODUCTS_PHP = 'products.php';

const getProducts = async (categoryName) => {
  const endpoint = IS_PROD ? PRODUCTS_PHP : LOCAL_SERVER + PRODUCTS_PHP;
  const data = await fetchText(endpoint + `?category=${categoryName}`);

  return parseJsonText(data);
};

export const useProducts = ({ categoryName }) =>
  useQuery(categoryName, () => getProducts(categoryName));
