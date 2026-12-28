import { useState } from 'react';
import { postJson } from './fetch';

const LOGIN_FILE = 'login.php';

export const login = async (user, password) => {
  try {
    const data = await postJson(LOGIN_FILE, { user, password });
    if (data) {
      localStorage.setItem('token', data);
      return data;
    }
  } catch {
    return null;
  }
};

export const useToken = () => {
  const [token, setToken] = useState(localStorage.getItem('token'));

  return [token, setToken];
};
