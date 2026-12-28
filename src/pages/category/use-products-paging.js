import { useState } from 'react';

export const ITEMS_PER_PAGE = 16;

export const useProductsPaging = ({ items }) => {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const currentItems = items && items.slice(0, visibleCount);
  const hasMore = Boolean(items && visibleCount < items.length);

  const loadMore = () => {
    setVisibleCount((count) => count + ITEMS_PER_PAGE);
  };

  return { currentItems, hasMore, loadMore };
};
