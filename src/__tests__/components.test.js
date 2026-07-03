import "@testing-library/jest-dom";
import { render, screen, fireEvent } from '@testing-library/react';
import Loader from '../components/Loader/Loader';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';
import SearchBar from '../components/SearchBar/SearchBar';
import Pagination from '../components/Pagination/Pagination';
import UserTable from '../components/UserTable/UserTable';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal/ConfirmDeleteModal';

describe('Loader', () => {
  it('renders with default message', () => {
    render(<Loader />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders with custom message', () => {
    render(<Loader message="Fetching data..." />);
    expect(screen.getByText('Fetching data...')).toBeInTheDocument();
  });
});

describe('ErrorMessage', () => {
  it('renders error message', () => {
    render(<ErrorMessage message="Something went wrong" />);
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('renders retry button when onRetry provided', () => {
    const onRetry = jest.fn();
    render(<ErrorMessage message="Error" onRetry={onRetry} />);
    const btn = screen.getByText('Try Again');
    fireEvent.click(btn);
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('does not render retry button when no onRetry', () => {
    render(<ErrorMessage message="Error" />);
    expect(screen.queryByText('Try Again')).not.toBeInTheDocument();
  });
});

describe('SearchBar', () => {
  it('renders input', () => {
    render(<SearchBar onSearch={() => {}} />);
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
  });

  it('shows clear button when typing', () => {
    render(<SearchBar onSearch={() => {}} />);
    const input = screen.getByPlaceholderText(/search/i);
    fireEvent.change(input, { target: { value: 'test' } });
    expect(screen.getByLabelText('Clear search')).toBeInTheDocument();
  });
});

describe('Pagination', () => {
  it('renders page info', () => {
    render(
      <Pagination currentPage={1} totalPages={3} pageSize={10} onPageChange={() => {}} onPageSizeChange={() => {}} />
    );
    expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
  });

  it('disables previous on first page', () => {
    render(
      <Pagination currentPage={1} totalPages={3} pageSize={10} onPageChange={() => {}} onPageSizeChange={() => {}} />
    );
    expect(screen.getByLabelText('Previous page')).toBeDisabled();
  });

  it('disables next on last page', () => {
    render(
      <Pagination currentPage={3} totalPages={3} pageSize={10} onPageChange={() => {}} onPageSizeChange={() => {}} />
    );
    expect(screen.getByLabelText('Next page')).toBeDisabled();
  });

  it('calls onPageChange on click', () => {
    const onPageChange = jest.fn();
    render(
      <Pagination currentPage={2} totalPages={3} pageSize={10} onPageChange={onPageChange} onPageSizeChange={() => {}} />
    );
    fireEvent.click(screen.getByLabelText('Next page'));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });
});

describe('UserTable', () => {
  const users = [
    { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@test.com', department: 'Eng' },
  ];

  it('renders table with user data', () => {
    render(<UserTable users={users} onEdit={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('Doe')).toBeInTheDocument();
    expect(screen.getByText('john@test.com')).toBeInTheDocument();
    expect(screen.getByText('Eng')).toBeInTheDocument();
  });

  it('shows no users message when empty', () => {
    render(<UserTable users={[]} onEdit={() => {}} onDelete={() => {}} />);
    expect(screen.getByText(/no users found/i)).toBeInTheDocument();
  });

  it('calls onEdit when edit clicked', () => {
    const onEdit = jest.fn();
    render(<UserTable users={users} onEdit={onEdit} onDelete={() => {}} />);
    fireEvent.click(screen.getByLabelText(/edit john doe/i));
    expect(onEdit).toHaveBeenCalledWith(users[0]);
  });

  it('calls onDelete when delete clicked', () => {
    const onDelete = jest.fn();
    render(<UserTable users={users} onEdit={() => {}} onDelete={onDelete} />);
    fireEvent.click(screen.getByLabelText(/delete john doe/i));
    expect(onDelete).toHaveBeenCalledWith(users[0]);
  });
});

describe('ConfirmDeleteModal', () => {
  it('does not render when closed', () => {
    const { container } = render(
      <ConfirmDeleteModal isOpen={false} userName="Test" onConfirm={() => {}} onCancel={() => {}} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders when open', () => {
    render(
      <ConfirmDeleteModal isOpen={true} userName="John Doe" onConfirm={() => {}} onCancel={() => {}} />
    );
    expect(screen.getByText(/john doe/i)).toBeInTheDocument();
  });

  it('calls onConfirm on delete click', () => {
    const onConfirm = jest.fn();
    render(
      <ConfirmDeleteModal isOpen={true} userName="Test" onConfirm={onConfirm} onCancel={() => {}} />
    );
    fireEvent.click(screen.getByText('Delete'));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
