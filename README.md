# User Management Dashboard

A modern, responsive React application for managing users. Built with production-quality code patterns, featuring full CRUD operations against the JSONPlaceholder REST API.

## Features

- **View Users** — Fetches and displays users in a sortable, searchable table
- **Add User** — Create new users via modal form with validation
- **Edit User** — Modify existing user details
- **Delete User** — Remove users with confirmation dialog
- **Search** — Instant case-insensitive search across all fields
- **Sort** — Sort by ID, First Name, Last Name, Email, or Department (asc/desc)
- **Filter** — Advanced filtering modal with multi-field support
- **Pagination** — Configurable page sizes (10, 25, 50, 100) with Previous/Next navigation
- **Responsive Design** — Desktop table, tablet-friendly layout, mobile scrollable (320px min)
- **Loading States** — Loader for initial fetch and CRUD operations
- **Error Handling** — Network errors, timeouts, server errors with retry
- **Notifications** — Success/error toast notifications
- **Accessibility** — ARIA labels, semantic HTML, keyboard navigation
- **Validation** — Real-time field validation with descriptive error messages

## Folder Structure

```
src/
├── components/
│   ├── ConfirmDeleteModal/
│   ├── ErrorMessage/
│   ├── FilterModal/
│   ├── Loader/
│   ├── Navbar/
│   ├── Notification/
│   ├── Pagination/
│   ├── SearchBar/
│   ├── SortDropdown/
│   ├── UserForm/
│   ├── UserRow/
│   └── UserTable/
├── pages/
│   └── Dashboard/
├── services/
│   └── api.js
├── hooks/
│   └── useUsers.js
├── utils/
│   ├── validation.js
│   ├── filterUsers.js
│   ├── sortUsers.js
│   └── pagination.js
├── constants/
│   └── index.js
├── styles/
│   └── global.css
├── __tests__/
│   ├── setup.js
│   ├── validation.test.js
│   ├── filterUsers.test.js
│   ├── sortUsers.test.js
│   ├── pagination.test.js
│   ├── components.test.js
│   └── Dashboard.test.js
├── App.jsx
└── main.jsx
```

## Installation

```bash
git clone <repository-url>
cd user-dashboard
npm install
```

## How to Run

### Development
```bash
npm run dev
```
Opens at `http://localhost:5173`

### Production Build
```bash
npm run build
npm run preview
```

### Run Tests
```bash
npm test
```

### Lint
```bash
npm run lint
```

## API Information

**Base URL:** `https://jsonplaceholder.typicode.com`

| Method | Endpoint      | Description       |
|--------|--------------|-------------------|
| GET    | /users       | Fetch all users   |
| POST   | /users       | Create a user     |
| PUT    | /users/:id   | Update a user     |
| DELETE | /users/:id   | Delete a user     |

> **Note:** JSONPlaceholder does not persist changes. All mutations update local React state after a successful API response.

## Tech Stack

- **React 19** — Functional components with hooks
- **Axios** — HTTP client with interceptors and timeout
- **Vite** — Build tool and dev server
- **Jest + React Testing Library** — Unit and integration tests
- **Plain CSS** — No framework dependencies

## Deployment

Build the production bundle:
```bash
npm run build
```
Deploy the `dist/` folder to any static hosting provider (Vercel, Netlify, GitHub Pages, etc.).

## Assumptions

- JSONPlaceholder `name` field is split into First Name and Last Name (first word / remaining words)
- `company.name` is used as the "Department" field
- Since the API doesn't persist data, all CRUD operations update local state after a successful response
- Form IDs for new users are generated using `Date.now()` for uniqueness

## Challenges

- Handling the discrepancy between JSONPlaceholder's flat data model and the dashboard's field requirements
- Implementing real-time validation that doesn't annoy users (validate on blur, update on change after first touch)
- Ensuring pagination resets correctly when search/filter/sort state changes
- Keeping components under 200 lines while maintaining readability

## Future Improvements

- Add routing for user detail pages
- Implement optimistic UI updates
- Add debounced API search (server-side)
- Export users to CSV
- Dark mode toggle
- Drag-and-drop column reordering
- Integration with a real backend API
- E2E tests with Playwright

## Screenshots

*Screenshots to be added*
# user-management-dashboard
