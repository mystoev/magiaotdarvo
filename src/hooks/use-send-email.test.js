import React from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from 'react-query';

import { EMAIL_FILE, useSendEmail } from './use-send-email';

const response = (text) => ({ ok: true, status: 200, text: async () => text });

describe('use-send-email', () => {
  const queryClient = new QueryClient();
  const wrapper = ({ children }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  const mockConsoleLog = jest.fn();
  beforeAll(() => {
    console.log = mockConsoleLog;
    localStorage.setItem('token', 'test-value');
  });

  afterEach(() => jest.clearAllMocks());
  afterAll(() => localStorage.clear());

  it('should send email', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce(response('dummy email sent'));
    const mailParameters = {
      name: 'jest test',
      email: 'test mail',
      phone: 'test phone',
      message: 'test message'
    };
    const { result } = renderHook(() => useSendEmail(), { wrapper });

    result.current.mutate(mailParameters);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockConsoleLog).toHaveBeenCalledWith('dummy email sent');
    expect(global.fetch).toHaveBeenCalledWith(
      EMAIL_FILE,
      expect.objectContaining({
        body: JSON.stringify({
          key: 'test-value',
          subject: `Запитване от ${mailParameters.name}`,
          message: `
      --------
      Имейл: ${mailParameters.email}
      Телефон: ${mailParameters.phone} 
      --------
      ${mailParameters.message}
    `
        })
      })
    );
  });

  it('should send email with productLink', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce(response('dummy email sent'));
    const mailParameters = {
      name: 'jest test',
      email: 'test mail',
      phone: 'phone',
      message: 'test message',
      productLink: 'link'
    };
    const { result } = renderHook(() => useSendEmail(), { wrapper });

    result.current.mutate(mailParameters);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockConsoleLog).toHaveBeenCalledWith('dummy email sent');
    expect(global.fetch).toHaveBeenCalledWith(
      EMAIL_FILE,
      expect.objectContaining({
        body: JSON.stringify({
          key: 'test-value',
          subject: `Запитване от ${mailParameters.name}`,
          message: `
      --------
      Имейл: ${mailParameters.email}
      Телефон: ${mailParameters.phone} ${`\n      Относно: ${mailParameters.productLink}`}
      --------
      ${mailParameters.message}
    `
        })
      })
    );
  });

  it('should log error', async () => {
    global.fetch = jest.fn().mockImplementationOnce(() => {
      throw new Error('test error');
    });
    const { result } = renderHook(() => useSendEmail(), { wrapper });

    result.current.mutate({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(global.fetch).toHaveBeenCalled();
    expect(mockConsoleLog).toHaveBeenCalledTimes(2);
    expect(mockConsoleLog).toHaveBeenCalledWith('ERROR SENDING EMAIL');
  });
});
