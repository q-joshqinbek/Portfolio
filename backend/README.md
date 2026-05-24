# Portfolio Backend

Express.js backend for the portfolio website with MongoDB integration.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create `.env` file:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfolio
   JWT_SECRET=your_secret_key
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```

3. Start MongoDB:
   ```
   mongod
   ```

4. Run server:
   ```
   npm run dev
   ```

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variables
- **multer**: File upload handling
- **nodemailer**: Email sending (optional)
- **express-validator**: Input validation

## API Documentation

All requests/responses use JSON format.

### Authentication Endpoints

#### Register
```
POST /api/auth/register
Body: {
  "username": "string",
  "email": "string",
  "password": "string",
  "firstName": "string",
  "lastName": "string"
}
Response: { "token": "jwt", "user": {...} }
```

#### Login
```
POST /api/auth/login
Body: {
  "email": "string",
  "password": "string"
}
Response: { "token": "jwt", "user": {...} }
```

#### Get Current User
```
GET /api/auth/me
Headers: Authorization: Bearer <token>
Response: { user object }
```

### Projects Endpoints

#### Get All Projects
```
GET /api/projects
Response: [{ project objects }]
```

#### Get Featured Projects
```
GET /api/projects/featured
Response: [{ featured project objects }]
```

#### Create Project (Admin Only)
```
POST /api/projects
Headers: Authorization: Bearer <token>
Body: {
  "title": "string",
  "description": "string",
  "technologies": ["string"],
  "featured": boolean
}
Response: { created project }
```

## Error Handling

All errors return appropriate HTTP status codes:
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## File Structure

- `server.js` - Main server file
- `models/` - MongoDB schemas
- `routes/` - API route definitions
- `controllers/` - Route handlers
- `middleware/` - Custom middleware
- `package.json` - Dependencies
