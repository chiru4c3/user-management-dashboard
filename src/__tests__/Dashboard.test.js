import "@testing-library/jest-dom";
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import Dashboard from '../pages/Dashboard/Dashboard';
import * as api from '../services/api';

jest.mock('../services/api');

const mockUsersResponse = [
  { id: 1, name: 'Leanne Graham', email: 'leanne@test.com', company: { name: 'Romaguera' } },
  { id: 2, name: 'Ervin Howell', email: 'ervin@test.com', company: { name: 'Deckow' } },
];

describe('Dashboard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    api.fetchUsers.mockResolvedValue(mockUsersResponse);
  });

  it('shows loader while fetching', () => {
    api.fetchUsers.mockReturnValue(new Promise(() => {}));
    render(<Dashboard />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('renders users after fetch', async () => {
    render(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText('Leanne')).toBeInTheDocument();
    });
  });

  it('shows error on API failure', async () => {
    api.fetchUsers.mockRejectedValue(new Error('Network error'));
    render(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText(/network error/i)).toBeInTheDocument();
    });
  });

  it('opens add user form on button click', async () => {
    render(<Dashboard />);
    await waitFor(() => screen.getByText('Leanne'));
    fireEvent.click(screen.getByLabelText('Add new user'));
    expect(screen.getByText('Add New User')).toBeInTheDocument();
  });

  it('deletes user after confirmation', async () => {
    api.deleteUser.mockResolvedValue({});
    render(<Dashboard />);
    await waitFor(() => screen.getByText('Leanne'));
    fireEvent.click(screen.getByLabelText(/delete leanne graham/i));
    expect(screen.getByText(/are you sure/i)).toBeInTheDocument();
    // Click the Delete button inside the confirmation modal
    const modal = screen.getByRole('dialog');
    const deleteBtn = modal.querySelector('.btn-danger');
    fireEvent.click(deleteBtn);
    await waitFor(() => {
      expect(screen.queryByText('Leanne')).not.toBeInTheDocument();
    });
  });
});
