# Task Management API

A scalable REST API for task management with authentication and role-based access control, built with Node.js, Express, and PostgreSQL.

## Features

- **User Authentication**: JWT-based authentication with secure password hashing
- **Role-Based Access Control**: User and Admin roles with different permissions
- **Task Management**: Full CRUD operations for tasks with filtering and pagination
- **API Documentation**: Swagger/OpenAPI documentation
- **Input Validation**: Comprehensive validation using express-validator
- **Security**: Helmet for security headers, CORS configuration
- **Database**: PostgreSQL with Sequelize ORM
- **Frontend**: React-based UI for testing APIs

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Sequelize** - ORM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Swagger** - API documentation

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **React Router** - Routing

## Project Structure

```
backend_project/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── swagger.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── taskController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── validation.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Task.js
│   │   │   └── index.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── tasks.js
│   │   ├── utils/
│   │   │   └── jwt.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   └── TaskForm.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── auth.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=backend_project
   DB_USER=postgres
   DB_PASS=your_password_here
   ```

4. **Database Setup:**
   - Create a PostgreSQL database named `backend_project`
   - Update the database credentials in `.env`

5. **Start the server:**
   ```bash
   npm start
   ```

   The server will start on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/profile` - Get user profile

### Tasks
- `GET /api/v1/tasks` - Get user's tasks (with pagination and filters)
- `GET /api/v1/tasks/:id` - Get single task
- `POST /api/v1/tasks` - Create new task
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task
- `GET /api/v1/tasks/admin/all` - Get all tasks (admin only)

### API Documentation
- Swagger UI: `http://localhost:5000/api-docs`

## Database Schema

### Users Table
- `id` (Primary Key)
- `username` (Unique)
- `email` (Unique)
- `password` (Hashed)
- `role` (user/admin)
- `isActive`
- `createdAt`, `updatedAt`

### Tasks Table
- `id` (Primary Key)
- `title`
- `description`
- `status` (pending/in_progress/completed)
- `priority` (low/medium/high)
- `dueDate`
- `userId` (Foreign Key)
- `createdAt`, `updatedAt`

## Security Features

- **Password Hashing**: bcryptjs for secure password storage
- **JWT Authentication**: Stateless authentication with expiration
- **Input Validation**: Comprehensive validation using express-validator
- **CORS**: Configured for cross-origin requests
- **Helmet**: Security headers
- **SQL Injection Prevention**: Sequelize ORM protection
- **XSS Protection**: Input sanitization

## Scalability Notes

### Current Architecture
- **Modular Structure**: Organized code into controllers, models, routes, and middleware
- **Database Indexing**: Indexes on frequently queried fields (userId, status, priority)
- **Pagination**: Efficient data retrieval with pagination
- **Connection Pooling**: Sequelize connection pool for database efficiency

### Potential Improvements
1. **Microservices Architecture**:
   - Split authentication and task management into separate services
   - Use API Gateway for routing
   - Implement service discovery

2. **Caching**:
   - Redis for session storage and API response caching
   - Cache frequently accessed data (user profiles, task lists)

3. **Load Balancing**:
   - Multiple server instances behind a load balancer
   - Horizontal scaling with container orchestration

4. **Database Optimization**:
   - Read replicas for read-heavy operations
   - Database sharding for large datasets
   - Query optimization and indexing

5. **Monitoring & Logging**:
   - Centralized logging with Winston
   - Application performance monitoring
   - Error tracking and alerting

6. **Containerization**:
   - Docker containers for consistent deployment
   - Kubernetes for orchestration
   - CI/CD pipelines for automated deployment

## Testing the Application

1. **Register a new user** at `http://localhost:3000/register`
2. **Login** with your credentials
3. **Create tasks** using the dashboard
4. **Test CRUD operations** (Create, Read, Update, Delete)
5. **Use filters** to search and filter tasks
6. **Check API documentation** at `http://localhost:5000/api-docs`

## Deployment

### Docker (Optional)
```dockerfile
# Dockerfile for backend
FROM node:14-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use strong `JWT_SECRET`
- Configure production database
- Set up proper CORS origins
- Enable HTTPS

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.