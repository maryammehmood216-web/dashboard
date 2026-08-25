# DataFlow Dashboard

## Project Overview
DataFlow Dashboard is a performant, responsive React + Vite web application built to search, filter, and inspect user directory records in real-time. The project demonstrates core frontend engineering fundamentals without third-party utility libraries or CSS frameworks:
- Decoupled API data fetching with request cancellation (`AbortController`)
- Custom form validation and field touch tracking
- Multi-criteria searching, categorical filtering, and deterministic sorting
- React performance optimizations (`useMemo`, `useCallback`, `React.memo`, and debounced input)
- Clean, token-based responsive UI with native CSS and accessibility considerations

## Features
- **Real-Time Data Sync:** Fetches operational user directory records from a live REST API.
- **Multi-Field Keyword Search:** Substring search matches across Name, Email, Phone, Company, and City fields.
- **Dynamic Categorical Filters:** Filter options for City and Company are derived directly from the active API dataset.
- **Multi-Directional Sorting:** Sort records by Name (A-Z / Z-A) and Email (A-Z / Z-A).
- **Debounced Inputs:** Typing in the search field is debounced by 300ms to eliminate unnecessary filter recomputations.
- **Custom Form Validation:** Enforces character constraints and option validity with dirty/touched state tracking.
- **Interactive Reset:** Resets all search parameters, form inputs, validation errors, and restores the full record set.
- **Error & Loading States:** Dedicated visual states for loading spinners, server-level request failures with retry support, and an `ErrorBoundary` for runtime rendering protection.
- **Responsive Layout:** Adaptive sidebar and multi-column grid that shifts to a single-column layout on mobile viewports.

## Tech Stack
- **Framework:** React 18 / 19
- **Build Tool:** Vite
- **Language:** JavaScript (ES6+)
- **Styling:** Plain CSS (Custom CSS variables, Flexbox, CSS Grid)
- **Data Fetching:** Browser Native Fetch API + `AbortController`
- **Code Quality:** ESLint

## API
- **Endpoint:** `https://jsonplaceholder.typicode.com/users`
- **Data Retrieved:** An array of user entities containing `id`, `name`, `username`, `email`, `phone`, `website`, `address` (city, street, suite, zipcode, geo), and `company` (name, catchPhrase, bs).
- **Architecture:** Isolated in `src/services/api.js` and consumed via the `useFetch` custom hook to keep network logic out of UI components.

## Search & Filtering
- **Text Search:** Case-insensitive search evaluated across name, email, phone, company name, and city.
- **City & Company Filtering:** Exact-match dropdown filters populated dynamically from unique values present in the API data.
- **Sorting:** Pure deterministic sorting function in `src/utils/filterRecords.js` that sorts on cloned arrays to prevent in-place mutation.
- **Result Count:** Dynamically computes and displays the count of currently matched records relative to the total dataset size.
- **Reset Functionality:** Restores default filter values, clears error maps, and displays all API records.

## Form Validation
Form validation is decoupled from the UI using `useFormValidation.js` and pure validation functions in `src/utils/validators.js`:
- **Search Query:** Optional; constrained to a maximum of 100 characters.
- **City & Company Selects:** Optional; validated against dynamically allowed values from the dataset.
- **Sort Select:** Validated against allowed sort identifiers (`name-asc`, `name-desc`, `email-asc`, `email-desc`).
- **Touch Tracking:** Fields only display validation errors after the user has interacted with them (on blur or during submit), avoiding premature error states.

## Performance Optimization

### `useMemo`
- **Location:** `src/App.jsx`
- **Usage:**
  - `displayedUsers`: Memoizes the result of `filterRecords(rawUsers, activeFilters)`. Avoids executing array filtering, string normalization, and sorting operations during unrelated renders (e.g., toggling the mobile sidebar drawer).
  - `cities` & `companies`: Memoizes the extraction and sorting of unique dropdown options from `rawUsers`, recalculating only when the raw dataset changes.

### `useCallback`
- **Location:** `src/App.jsx` and `src/hooks/useFetch.js`
- **Usage:**
  - `handleApplyFilters`: Wrapped in `useCallback` with an empty dependency array to maintain stable reference equality across renders, preventing the memoized `SearchSection` from re-rendering unnecessarily.
  - `refetch`: Wrapped in `useCallback` in `useFetch` to provide a stable retry trigger.

### `React.memo`
- **`ResultCard` (`src/components/ResultCard.jsx`):** Skips re-rendering existing cards when sibling elements change or when parent layout states update, unless the specific user prop changes.
- **`SearchSection` (`src/components/SearchSection.jsx`):** Prevents the form and its inputs from re-rendering when metrics or result counts change in `App.jsx`.
- **`MetricCard` (`src/components/MetricCard.jsx`):** Re-renders only when scalar props (`title`, `value`, `meta`) change.

### `useDebounce`
- **Location:** `src/hooks/useDebounce.js` (used in `SearchSection.jsx`)
- **Usage:** Introduces a 300ms delay to search query updates. This prevents filtering recalculations on every keystroke while keeping the input field immediately responsive.

## Responsive Design
- **Desktop (> 1024px):** Fixed left navigation sidebar, 3-column metric cards, 4-column filter controls grid, and 2-column result cards grid.
- **Tablet (768px – 1024px):** Fluid sidebar, multi-row wrapped filter controls, and adapted card grids.
- **Mobile (< 768px):** Collapsible navigation drawer toggled via the header button, single-column metric cards, single-column stacked filter controls, and full-width result cards with no horizontal scrolling.

## Project Structure
```text
src/
├── components/          # Presentational and structural UI components
│   ├── DashboardLayout.jsx  # App shell (Header + Sidebar + Content slot)
│   ├── ErrorBoundary.jsx    # React error boundary for UI resilience
│   ├── Header.jsx           # Top navigation and user profile summary
│   ├── MetricCard.jsx       # Memoized summary metric card
│   ├── ResultCard.jsx       # Memoized user directory card item
│   ├── ResultsSection.jsx   # Results container with loading/error/empty states
│   ├── SearchSection.jsx    # Memoized search, filter, and sorting form
│   └── Sidebar.jsx          # Left-hand navigation drawer
├── hooks/               # Custom React hooks
│   ├── useDebounce.js       # Input debounce handler
│   ├── useFetch.js          # Generic data-fetching hook with AbortController
│   └── useFormValidation.js # Form state, touched tracking, and submit logic
├── services/            # External API services
│   └── api.js               # Native fetch wrapper for JSONPlaceholder
├── styles/              # Global stylesheets and CSS variables
│   ├── components.css       # Styles for cards, forms, metrics, and states
│   └── layout.css           # App layout grid and responsive breakpoints
├── utils/               # Pure utility and validation helper functions
│   ├── filterRecords.js     # Search, filter, and sort algorithm
│   └── validators.js        # Validation rules and constraints
├── App.jsx              # Application root orchestrator
├── index.css            # Base tokens, CSS reset, and element normalization
└── main.jsx             # React DOM entry point