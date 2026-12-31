import React, { Fragment, useState } from 'react';
import PropTypes from 'prop-types';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, Transition } from '@headlessui/react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

import { Menu } from '../assets';

const MenuSmall = styled.div`
  display: none;

  @media only screen and (max-width: 768px) {
    display: block;
  }
`;

const MenuTrigger = styled.button`
  display: grid;
  place-items: center;
  padding: 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: ${(props) => props.theme.colors.main};
  cursor: pointer;
  transition: background-color 160ms ease;

  &:hover,
  &:focus-visible {
    background-color: rgba(243, 229, 207, 0.12);
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.colors.accent};
    outline-offset: 2px;
  }

  svg {
    display: block;
    width: 28px;
    height: 28px;
    margin: 0 !important;
  }
`;

const MobileDialog = styled(Dialog)`
  position: fixed;
  inset: 0;
  overflow: clip;
  z-index: 20;
`;

const MobileBackdrop = styled(DialogBackdrop)`
  position: fixed;
  inset: 0;
  background: rgba(18, 14, 12, 0.58);
  backdrop-filter: blur(2px);
  transition: opacity 220ms ease;

  &[data-closed] {
    opacity: 0;
  }
`;

const MobilePanel = styled(DialogPanel)`
  position: fixed;
  inset: 0 0 0 auto;
  display: flex;
  flex-direction: column;
  width: min(76vw, 280px);
  min-height: 100dvh;
  padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom);
  background: ${(props) => props.theme.colors.second};
  box-shadow: -16px 0 48px rgba(0, 0, 0, 0.24);
  transition: transform 260ms cubic-bezier(0.2, 0.75, 0.25, 1);

  &[data-closed] {
    transform: translateX(100%);
  }
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 26px 24px 20px;
  border-bottom: 1px solid rgba(243, 229, 207, 0.2);

  h2 {
    color: ${(props) => props.theme.colors.main};
    font-size: 1.15rem;
    font-weight: 600;
    letter-spacing: 0.04em;
  }
`;

const CloseButton = styled.button`
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(243, 229, 207, 0.28);
  border-radius: 50%;
  background: transparent;
  color: ${(props) => props.theme.colors.main};
  cursor: pointer;
  font-family: Arial, sans-serif;
  font-size: 27px;
  line-height: 1;

  &:hover,
  &:focus-visible {
    background: rgba(243, 229, 207, 0.12);
  }
`;

const MobileLinks = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px 14px;

  a {
    display: block;
    padding: 15px 14px;
    border-radius: 8px;
    color: ${(props) => props.theme.colors.main};
    font-size: 0.9rem;
    letter-spacing: 0.045em;
    transition: background-color 160ms ease, transform 160ms ease;
  }

  a:hover,
  a:focus-visible {
    background: rgba(243, 229, 207, 0.12);
    transform: translateX(3px);
    outline: none;
  }
`;

const MenuDefault = styled.ul`
  margin: 50px 0px;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;

  li {
    font-size: 0.9em;
    list-style-type: none;
    white-space: nowrap;
  }
  @media only screen and (max-width: 768px) {
    display: none;
  }
`;

const HeaderMenu = ({ links }) => {
  const [show, setShow] = useState(false);

  return (
    <>
      <MenuSmall>
        <MenuTrigger
          type="button"
          aria-label="Отвори менюто"
          aria-haspopup="dialog"
          aria-expanded={show}
          onClick={() => setShow(true)}>
          <Menu aria-hidden="true" />
        </MenuTrigger>
        <Transition show={show} as={Fragment}>
          <MobileDialog onClose={setShow}>
            <MobileBackdrop transition />
            <MobilePanel transition>
              <PanelHeader>
                <DialogTitle as="h2">Навигация</DialogTitle>
                <CloseButton type="button" aria-label="Затвори менюто" onClick={() => setShow(false)}>
                  ×
                </CloseButton>
              </PanelHeader>
              <MobileLinks aria-label="Основна навигация">
                {links.map(({ to, text }) => (
                  <Link key={text} to={to} onClick={() => setShow(false)}>
                    {text.toUpperCase()}
                  </Link>
                ))}
              </MobileLinks>
            </MobilePanel>
          </MobileDialog>
        </Transition>
      </MenuSmall>
      <MenuDefault>
        {links.map(({ to, text }) => (
          <li key={text}>
            <Link to={to}>{text.toUpperCase()}</Link>
          </li>
        ))}
      </MenuDefault>
    </>
  );
};

HeaderMenu.propTypes = {
  links: PropTypes.array.isRequired
};

export default HeaderMenu;
