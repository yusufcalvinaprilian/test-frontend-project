# Email Admin Dashboard

A modern React admin dashboard for managing email resources (domains and mailboxes). Built with React 18, React Router, and Tailwind CSS following best practices.

## Features

- 🏠 **Dashboard** - Overview of domains, mailboxes, and system statistics
- 🌐 **Domain Management** - Add, edit, delete, and manage email domains
- 📧 **Mailbox Management** - Create and manage email accounts
- ⚙️ **Settings** - Configure system settings and preferences
- 📱 **Responsive Design** - Works perfectly on mobile and desktop
- 🎨 **Modern UI** - Clean, professional interface with Tailwind CSS

## Tech Stack

- **React 18** - Latest React with hooks and functional components
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Context API** - State management
- **Custom Hooks** - Reusable logic

## Project Structure

```
src/
├── components/
│   ├── layout/           # Layout components
│   │   ├── Layout.js
│   │   ├── Header.js
│   │   └── Sidebar.js
│   └── ui/               # Reusable UI components
│       ├── Button.js
│       ├── Modal.js
│       ├── Table.js
│       ├── Input.js
│       ├── Select.js
│       ├── Card.js
│       └── Badge.js
├── context/              # State management
│   └── AppContext.js
├── pages/                # Page components
│   ├── Dashboard.js
│   ├── Domains.js
│   ├── Mailboxes.js
│   └── Settings.js
├── App.js               # Main app component
├── index.js            # Entry point
└── index.css           # Global styles
```

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

## Features Overview

### Dashboard

- System statistics and metrics
- Recent domains and mailboxes
- Quick overview of system health

### Domain Management

- Add new domains with quota settings
- Edit domain information
- Delete domains
- View domain status and statistics

### Mailbox Management

- Create email accounts
- Set storage quotas
- Manage mailbox status
- Search and filter mailboxes
- Visual storage usage indicators

### Settings

- General system configuration
- Security settings
- Notification preferences
- Storage management

## Best Practices Implemented

### Component Architecture

- **Reusable Components** - Modular UI components that can be used throughout the app
- **Custom Hooks** - Logic separation and reusability
- **Context API** - Centralized state management
- **Prop Types** - Type checking for better development experience

### Code Organization

- **Feature-based structure** - Components organized by functionality
- **Separation of concerns** - UI, logic, and state management separated
- **Consistent naming** - Clear and descriptive component names

### Performance

- **React.memo** - Prevent unnecessary re-renders
- **useCallback/useMemo** - Optimize expensive operations
- **Lazy loading** - Code splitting for better performance

### Responsive Design

- **Mobile-first approach** - Designed for mobile devices first
- **Flexible layouts** - Adapts to different screen sizes
- **Touch-friendly** - Optimized for touch interactions

## Customization

### Styling

The project uses Tailwind CSS with custom configuration. You can modify colors, fonts, and other design tokens in `tailwind.config.js`.

### Adding New Features

1. Create new components in the appropriate directory
2. Add new routes in `App.js`
3. Update the sidebar navigation
4. Add new state management if needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

