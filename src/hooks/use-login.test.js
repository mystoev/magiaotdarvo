import { login, useToken } from './use-login';
import { renderHook } from '@testing-library/react';
const response = (text, ok = true) => ({ ok, status: ok ? 200 : 500, text: async () => text });

describe('use-auth tests', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('should login', async () => {
    const tokenMock = 'token-content';
    global.fetch = jest.fn().mockResolvedValueOnce(response(tokenMock));

    const result = await login('user', 'pass');

    expect(result).toBe(tokenMock);
    expect(localStorage.getItem('token')).toBe(tokenMock);
  });

  it('should not login', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce(response(''));

    const result = await login();

    expect(result).toBeUndefined();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('should not login when endpoint fails', async () => {
    global.fetch = jest.fn().mockRejectedValueOnce(new Error('test error'));

    const result = await login();

    expect(result).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('should use token', () => {
    const {
      result: {
        current: [token, setToken]
      }
    } = renderHook(useToken);

    expect(token).toBeNull();
    expect(typeof setToken).toBe('function');
  });

  it('should have token set', () => {
    const tokenTestValue = 'test-value';
    localStorage.setItem('token', tokenTestValue);

    const {
      result: {
        current: [token]
      }
    } = renderHook(useToken);

    expect(token).toBe(tokenTestValue);
  });
});
