import { useUpdateData, useAddData } from './use-update-data';
import { ADD_FILE, UPDATE_FILE, LOCAL_SERVER } from '../constants';

const response = (text) => ({ ok: true, status: 200, text: async () => text });

describe('use-update-data', () => {
  beforeAll(() => localStorage.setItem('token', 'test-value'));
  afterAll(() => localStorage.clear());

  it('should update data without images', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce(response('test update'));
    const updateParams = {
      category: 'books',
      productName: 'notebook-caption',
      newProductName: 'test-product',
      description: 'test-description',
      imagesColumn: 'cover.jpg,new_image.jpg'
    };

    const data = await useUpdateData(updateParams);
    expect(data).toBe('test update');

    expect(global.fetch).toHaveBeenCalledWith(LOCAL_SERVER + UPDATE_FILE, expect.objectContaining({ method: 'POST', body: JSON.stringify({ key: 'test-value', ...updateParams }) }));
  });

  it('should update data', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce(response('test update'));
    const updateParams = {
      category: 'jewery',
      productName: 'earings-ethno',
      newProductName: 'test-product',
      description: 'test-description',
      imagesColumn: 'new_image.jpg'
    };

    const data = await useUpdateData(updateParams);
    expect(data).toBe('test update');

    expect(global.fetch).toHaveBeenCalledWith(LOCAL_SERVER + UPDATE_FILE, expect.objectContaining({ method: 'POST', body: JSON.stringify({ key: 'test-value', ...updateParams }) }));
  });
});

describe('use-add-data', () => {
  beforeAll(() => localStorage.setItem('token', 'test-value'));
  afterAll(() => localStorage.clear());

  it('should add data', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce(response('test add'));
    const addParams = {
      category: 'books',
      newProductName: 'test-product',
      description: 'test-description',
      images: [{ name: 'test-add.jpg' }]
    };
    const data = await useAddData(addParams);
    expect(data).toBe('test add');

    expect(global.fetch).toHaveBeenCalledWith(LOCAL_SERVER + ADD_FILE, expect.objectContaining({ method: 'POST', body: JSON.stringify({ key: 'test-value', ...addParams }) }));
  });
});
