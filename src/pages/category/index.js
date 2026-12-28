import React from 'react';
import { useParams } from 'react-router-dom';

import { useProducts } from '../../hooks';
import { CATEGORIES_MAP } from '../../constants';
import { PageHeader } from '../../components';
import { Thumbnail } from './thumbnail';
import { LoadMore } from './pagination';
import { ProductsList } from './products-list';
import { useProductsPaging } from './use-products-paging';

const CategoryPage = () => {
  const { id: category } = useParams();
  const { data } = useProducts({ categoryName: category });

  const items = data && data.map((d) => <Thumbnail key={d.folder} data={d} category={category} />);
  const { currentItems, hasMore, loadMore } = useProductsPaging({ items });

  return (
    <>
      <PageHeader title={CATEGORIES_MAP[category]} />
      <ProductsList>{currentItems}</ProductsList>
      <LoadMore hasMore={hasMore} onClick={loadMore} />
    </>
  );
};

export default CategoryPage;
