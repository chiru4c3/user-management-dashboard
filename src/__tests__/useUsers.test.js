import { renderHook, act, waitFor } from '@testing-library/react';
import useUsers from '../hooks/useUsers';
import * as api from '../services/api';

jest.mock('../services/api');

const mockApiUsers = [
  { id: 1, name: 'John Doe', email: 'john@test.com', company: { name: 'Acme' } },
  { id: 2, name: 'Jane Smith', email: 'jane@test.com', company: { name: 'Globex' } },
];

describe('useUsers', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    api.fetchUsers.mockResolvedValue(mockApiUsers);
    api.createUser.mockResolvedValue({ id: 11 });
    api.updateUser.mockResolvedValue({});
    api.deleteUser.mockResolvedValue({});
  });

  it('fetches and transforms users on mount', async () => {
    const { result } = renderHook(() => useUsers());
    expect(result.current.loading).toBe(true);

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.users).toHaveLength(2);
    expect(result.current.users[0]).toEqual({
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@test.com',
      department: 'Acme',
    });
  });

  it('sets error when fetch fails', async () => {
    api.fetchUsers.mockRejectedValue(new Error('Network failure'));
    const { result } = renderHook(() => useUsers());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe('Network failure');
    expect(result.current.users).toHaveLength(0);
  });

  it('addUser prepends new user to list', async () => {
    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.loading).toBe(false));

    let response;
    await act(async () => {
      response = await result.current.addUser({
        firstName: 'New',
        lastName: 'User',
        email: 'new@test.com',
        department: 'Sales',
      });
    });

    expect(response.success).toBe(true);
    expect(result.current.users[0].firstName).toBe('New');
    expect(result.current.users).toHaveLength(3);
  });

  it('editUser updates existing user in list', async () => {
    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.editUser(1, {
        firstName: 'Updated',
        lastName: 'Name',
        email: 'updated@test.com',
        department: 'IT',
      });
    });

    expect(result.current.users.find((u) => u.id === 1).firstName).toBe('Updated');
  });

  it('removeUser removes user from list', async () => {
    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.removeUser(1);
    });

    expect(result.current.users).toHaveLength(1);
    expect(result.current.users.find((u) => u.id === 1)).toBeUndefined();
  });

  it('shows notification on successful operation', async () => {
    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.removeUser(1);
    });

    expect(result.current.notification).toEqual({
      message: expect.stringContaining('deleted'),
      type: 'success',
    });
  });

  it('shows error notification when operation fails', async () => {
    api.deleteUser.mockRejectedValue(new Error('Delete failed'));
    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.removeUser(1);
    });

    expect(result.current.notification).toEqual({
      message: 'Delete failed',
      type: 'error',
    });
  });

  it('refresh reloads users from API', async () => {
    const { result } = renderHook(() => useUsers());
    await waitFor(() => expect(result.current.loading).toBe(false));

    api.fetchUsers.mockResolvedValue([mockApiUsers[0]]);
    await act(async () => {
      await result.current.refresh();
    });

    expect(result.current.users).toHaveLength(1);
  });
});
