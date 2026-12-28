import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const PaginationContainer = styled.div`
  font-family: Verdana, Geneva, Tahoma, sans-serif;
  margin: 30px auto;

  text-align: center;

  button {
    border: 0;
    background: none;
    color: ${(props) => props.theme.colors.second};
    cursor: pointer;
    font: inherit;
    text-decoration: underline;
  }
`;

export const LoadMore = ({ hasMore, onClick }) => {
  return (
    hasMore && (
      <PaginationContainer>
        <button type="button" onClick={onClick}>Зареди още</button>
      </PaginationContainer>
    )
  );
};

LoadMore.propTypes = {
  hasMore: PropTypes.bool,
  onClick: PropTypes.func
};
