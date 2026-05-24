# My Portfolio Website

A full-stack MERN application for a professional portfolio with user registration, project showcase, blog, contact form, and admin dashboard.

## Features

- **User Authentication**: Register and login with JWT tokens
- **Project Showcase**: Display featured and all projects with technologies used
- **Blog System**: Create and manage blog posts
- **Contact Form**: Allow visitors to send contact messages
- **Admin Dashboard**: Manage projects, blog posts, and contact messages
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technology Stack

- **Backend**: Node.js, Express, MongoDB, JWT
- **Frontend**: React, React Router, Axios
- **Styling**: CSS3

## Project Structure

```
Portfolio/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Authentication middleware
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   ├── context/     # React context
│   │   ├── styles/      # CSS
│   │   ├── App.js       # Main app component
│   │   └── index.js     # React entry point
│   └── package.json
└── README.md
```

## Installation

### Backend Setup

1. Navigate to backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create `.env` file with configuration:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfolio
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```

4. Start MongoDB service (if using local MongoDB)

5. Run backend:
   ```
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start frontend:
   ```
   npm start
   ```

## Usage

1. **Register**: Go to `/register` and create a new account
2. **Login**: Use your credentials to login
3. **View Portfolio**: Check featured projects on home page or all projects on `/portfolio`
4. **Read Blog**: Visit `/blog` to read published articles
5. **Contact**: Use `/contact` form to send messages
6. **Admin**: After login with admin role, access `/admin` for management

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Blog
- `GET /api/blog` - Get all published posts
- `GET /api/blog/:id` - Get single post
- `POST /api/blog` - Create post (admin)
- `PUT /api/blog/:id` - Update post (admin)
- `DELETE /api/blog/:id` - Delete post (admin)

### Contact
- `POST /api/contact` - Send contact message
- `GET /api/contact` - Get all messages (admin)
- `PATCH /api/contact/:id/read` - Mark as read (admin)
- `DELETE /api/contact/:id` - Delete message (admin)

## Development

### Backend Development
- Code is in `backend/` folder
- Run with `npm run dev` for hot reload
- API runs on `http://localhost:5000`

### Frontend Development
- Code is in `frontend/` folder
- Run with `npm start` for hot reload
- App runs on `http://localhost:3000`

## Database Schema

### User
- username (unique)
- email (unique)
- password (hashed)
- firstName, lastName
- bio
- profileImage
- role (user/admin)
- createdAt

### Project
- title
- description, longDescription
- technologies (array)
- imageUrl, projectUrl, githubUrl
- featured (boolean)
- category
- createdAt, updatedAt

### BlogPost
- title
- content
- excerpt
- author (ref to User)
- category
- tags (array)
- featured, published (boolean)
- createdAt, updatedAt

### Contact
- name, email
- subject
- message
- read (boolean)
- createdAt

## Customization

1. **Update Portfolio Info**: Edit user profile in admin dashboard
2. **Add Projects**: Use admin panel to add new projects
3. **Create Blog Posts**: Write and publish articles in blog section
4. **Styling**: Modify `frontend/src/styles/index.css` for custom styling
5. **Colors & Theme**: Update CSS variables in the stylesheet

## Deployment

### Backend (Heroku, Railway, Render)
1. Push code to Git
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Frontend (Vercel, Netlify)
1. Push code to Git
2. Connect repository to hosting platform
3. Build command: `npm run build`
4. Deploy

## License

ISC

## Author

Your Name

## Support

For issues or questions, please create an issue in the repository.
