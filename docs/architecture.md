# Architecture Document

## Backend Architecture

The backend follows a modular architecture with clear separation of concerns:

- **Controllers**: Handle HTTP requests and responses, validate input, and orchestrate business logic
- **Services**: Contain business logic for data processing, filtering, sorting, and search operations
- **Models**: Define data structures and handle data access (using JSON file as data source)
- **Routes**: Define API endpoints and map them to controller functions
- **Utils**: Contain utility functions for data processing, validation, and helper functions

The backend exposes a RESTful API with endpoints for retrieving sales data with search, filter, sort, and pagination capabilities.

## Frontend Architecture

The frontend follows React best practices with component-based architecture:

- **Components**: Reusable UI components like SearchBar, FilterPanel, SortControls, Pagination, etc.
- **Pages**: Main application page that orchestrates all components
- **Services**: API service to communicate with backend
- **Hooks**: Custom hooks for state management and data fetching
- **Utils**: Utility functions for data transformation and processing
- **Styles**: Tailwind CSS classes for styling

## Data Flow

1. User interacts with UI components (search, filters, sorting, pagination)
2. Frontend sends API request to backend with query parameters
3. Backend processes request, applies filters, search, sorting, and pagination
4. Backend returns filtered data to frontend
5. Frontend renders updated data in the UI

## Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── SearchBar/       # Search functionality
│   ├── FilterPanel/     # Filter controls
│   ├── SortControls/    # Sorting options
│   ├── Pagination/      # Pagination controls
│   └── DataTable/       # Data display table
├── services/            # API services
│   └── api.js           # API calls to backend
├── hooks/               # Custom React hooks
│   └── useSalesData.js  # Data fetching and state management
├── utils/               # Utility functions
│   └── dataHelpers.js   # Data processing helpers
├── styles/              # CSS/Tailwind utilities
└── App.jsx              # Main application component
```

## Module Responsibilities

- **Search Module**: Handles full-text search across customer name and phone number
- **Filter Module**: Manages multi-select filters for various fields
- **Sort Module**: Handles sorting by date, quantity, and customer name
- **Pagination Module**: Manages pagination state and navigation
- **Data Module**: Processes and validates sales data