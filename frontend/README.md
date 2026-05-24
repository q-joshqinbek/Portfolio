# Portfolio Frontend

React-based frontend for the portfolio website.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Start development server:
   ```
   npm start
   ```

3. Build for production:
   ```
   npm run build
   ```

## Features

- **Responsive Design**: Mobile-first approach
- **User Authentication**: Login/Register system
- **Portfolio Showcase**: Display projects with technologies
- **Blog System**: Read and browse blog posts
- **Contact Form**: Send messages to portfolio owner
- **Admin Dashboard**: Manage content (for admins only)

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navigation.js
│   ├── Footer.js
│   └── ProtectedRoute.js
├── pages/              # Page components
│   ├── Home.js
│   ├── Portfolio.js
│   ├── Blog.js
│   ├── BlogPost.js
│   ├── Contact.js
│   ├── Login.js
│   ├── Register.js
│   └── Admin.js
├── services/           # API services
│   └── api.js
├── context/            # React context
│   └── AuthContext.js
├── styles/             # CSS files
│   └── index.css
├── App.js              # Main app component
└── index.js            # Entry point
```

## Pages

- **Home** (`/`) - Landing page with featured projects
- **Portfolio** (`/portfolio`) - All projects showcase
- **Blog** (`/blog`) - List of blog posts
- **Blog Post** (`/blog/:id`) - Individual blog post
- **Contact** (`/contact`) - Contact form
- **Login** (`/login`) - User login
- **Register** (`/register`) - User registration
- **Admin** (`/admin`) - Admin dashboard (protected)

## Dependencies

- **react**: UI library
- **react-router-dom**: Client-side routing
- **axios**: HTTP client
- **react-scripts**: Build tools

## API Integration

The app communicates with the backend API at `http://localhost:5000/api`

### Authentication Flow
1. User registers/logs in
2. JWT token stored in localStorage
3. Token added to all authenticated requests
4. Token included in Authorization header

## Styling

- **Global Styles**: `src/styles/index.css`
- **Colors**: 
  - Primary: #3498db (blue)
  - Dark: #2c3e50
  - Danger: #e74c3c (red)

## Development

1. Run backend on port 5000
2. Run frontend on port 3000
3. Make API requests to backend
4. Hot reload enabled for development

## Build

```
npm run build
```

Creates optimized production build in `build/` folder.

## Deployment

Deploy the `build/` folder to hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service
