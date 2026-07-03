import axios from 'axios';

jest.mock('axios');

const mockAxiosInstance = {
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
};

axios.create.mockReturnValue(mockAxiosInstance);

// Re-import after mock is configured
const { fetchUsers, createUser, updateUser, deleteUser } = require('../services/api');

describe('API Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchUsers', () => {
    it('returns user data on success', async () => {
      const mockData = [{ id: 1, name: 'Test' }];
      mockAxiosInstance.get.mockResolvedValue({ data: mockData });
      const result = await fetchUsers();
      expect(result).toEqual(mockData);
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/users');
    });

    it('throws timeout error on ECONNABORTED', async () => {
      mockAxiosInstance.get.mockRejectedValue({ code: 'ECONNABORTED' });
      await expect(fetchUsers()).rejects.toThrow(/timed out/i);
    });

    it('throws network error when no response', async () => {
      mockAxiosInstance.get.mockRejectedValue({ response: undefined, code: 'ERR_NETWORK' });
      await expect(fetchUsers()).rejects.toThrow(/network/i);
    });

    it('throws server error on 500+ status', async () => {
      mockAxiosInstance.get.mockRejectedValue({ response: { status: 500, data: {} } });
      await expect(fetchUsers()).rejects.toThrow(/server error/i);
    });
  });

  describe('createUser', () => {
    it('posts user data and returns response', async () => {
      const userData = { name: 'New User', email: 'new@test.com' };
      mockAxiosInstance.post.mockResolvedValue({ data: { id: 11, ...userData } });
      const result = await createUser(userData);
      expect(result).toEqual({ id: 11, ...userData });
      expect(mockAxiosInstance.post).toHaveBeenCalledWith('/users', userData);
    });
  });

  describe('updateUser', () => {
    it('puts updated data for given id', async () => {
      const userData = { name: 'Updated' };
      mockAxiosInstance.put.mockResolvedValue({ data: { id: 1, ...userData } });
      const result = await updateUser(1, userData);
      expect(result).toEqual({ id: 1, ...userData });
      expect(mockAxiosInstance.put).toHaveBeenCalledWith('/users/1', userData);
    });
  });

  describe('deleteUser', () => {
    it('sends delete request for given id', async () => {
      mockAxiosInstance.delete.mockResolvedValue({ data: {} });
      const result = await deleteUser(1);
      expect(result).toEqual({});
      expect(mockAxiosInstance.delete).toHaveBeenCalledWith('/users/1');
    });
  });
});
