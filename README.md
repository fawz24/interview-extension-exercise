# Indigo Technical Interview - Extension Exercise

## Overview

This extension provides a side panel interface for viewing and managing real estate properties, buyer information, and transaction documents. 

### Key Features

- **Side Panel UI**: React-based side panel with navigation between Home, Buyers, and Offers pages
- **Content Script**: Shadow DOM injection for isolated React components on web pages
- **Background Service Worker**: Message handling and extension lifecycle management
- **TypeScript**: Full type safety across the codebase
- **TailwindCSS**: Modern styling with utility-first CSS framework

## Architecture

```
extension-exercise/
├── src/
│   ├── background.ts              # Service worker for handling extension lifecycle
│   ├── sidepanel.html            # Side panel HTML entry point
│   ├── sidepanel/                # Side panel React application
│   │   ├── sidepanel.tsx         # Side panel entry point
│   │   ├── SidePanelApp.tsx     # Main app component with router
│   │   ├── components/           # Reusable UI components
│   │   │   ├── Header.tsx
│   │   │   ├── Layout.tsx
│   │   │   └── Navigation.tsx
│   │   ├── pages/                # Route pages
│   │   │   ├── HomePage.tsx
│   │   │   ├── BuyerPage.tsx
│   │   │   └── OfferPage.tsx
│   │   └── types/
│   │       └── navigation.ts
│   ├── content/                  # Content scripts
│   │   ├── scripts.tsx          # Content script entry point
│   │   ├── ContentApp.tsx       # Main content component
│   │   ├── components/
│   │   │   ├── DocumentValidations.tsx
│   │   │   └── Tag.tsx
│   │   └── hooks/
│   │       └── useSidePanelNavigate.ts
│   └── lib/                      # Shared utilities
│       ├── api.ts               # API client functions
│       ├── types.ts             # TypeScript type definitions
│       └── index.ts
├── manifest.json                 # Extension manifest (Manifest V3)
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js (v18 or higher recommended)

### Installation Steps

1. **Install dependencies**:
   ```bash
   yarn install
   # or
   npm install
   ```

2. **Start development mode**:
   ```bash
   bin/start
   ```

3. Navigate to https://extension.bloom.is from the opened Chrome test browser

## API Documentation

The extension connects to `https://extension.bloom.is` for data. Available API endpoints:

### Users
- `GET /api/users` - Fetch all users
- `GET /api/users/:id` - Fetch user by ID

### Properties
- `GET /api/properties` - Fetch all properties
- `GET /api/properties/:id` - Fetch property by ID
- `GET /api/properties/:id/documents` - Fetch documents for a property

## Extension Current Features

### Side Panel
- Opens when clicking the extension icon
- Three main routes:
  - `/` - Home page (welcome screen)
  - `/buyers/:id` - Buyer details page
  - `/offers/:id` - Offer details page
- Uses HashRouter for client-side navigation

### Content Script
- Listens for `urlChanged` messages from background script
- Currently returns `null` (ready for expansion)

### Background Service Worker
- Opens side panel when extension icon is clicked
- Handles navigation messages to control side panel routing
- Message format: `{ type: 'navigate', path: '/buyers/123' }`

## Troubleshooting

**Changes not appearing:**
- Click the refresh icon on the extension in `chrome://extensions/`
- Close and reopen the side panel
