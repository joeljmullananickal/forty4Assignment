# User Management Dashboard

A full-stack web application for managing users with a React.js frontend and Node.js/Express backend, connected to a SQLite database.

## 🚀 Features

### Frontend
- **Dashboard**: View all users in a responsive grid layout
- **User Form**: Create and edit users with comprehensive validation
- **User Details**: View detailed user information with edit/delete options
- **Responsive Design**: Clean, modern UI built with Tailwind CSS
- **Client-side Validation**: Real-time form validation with error messages
- **Loading States**: Smooth loading indicators and error handling

### Backend
- **RESTful API**: Complete CRUD operations for user management
- **Data Validation**: Server-side validation with express-validator
- **Error Handling**: Comprehensive error handling and meaningful error messages
- **SQLite Database**: Lightweight, file-based database with sample data
- **Security**: Helmet.js for security headers and CORS configuration

## 🛠 Tech Stack

### Frontend
- **React.js 18** - Modern React with functional components and hooks
- **React Router 6** - Client-side routing
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **SQLite3** - Database
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger

## 📋 User Data Model

Each user contains the following fields:
- **Name** (required) - Full name
- **Email** (required, unique) - Email address
- **Phone** (required) - Phone number
- **Company** (required) - Company name
- **Address** (required) - Object containing:
  - Street address
  - City
  - ZIP code
- **Geo** (required) - Object containing:
  - Latitude (decimal)
  - Longitude (decimal)

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd forty4Assignment
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will start on `http://localhost:5000`

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will start on `http://localhost:3000`

3. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
forty4Assignment/
├── backend/
│   ├── database/
│   │   ├── init.js          # Database initialization
│   │   └── users.db         # SQLite database file (created automatically)
│   ├── routes/
│   │   └── users.js         # User API routes
│   ├── package.json
│   └── server.js            # Express server
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── UserCard.js
│   │   │   ├── LoadingSpinner.js
│   │   │   └── ErrorMessage.js
│   │   ├── context/
│   │   │   └── UserContext.js
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   ├── UserForm.js
│   │   │   └── UserDetails.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## 🔌 API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Health Check
- `GET /api/health` - Server health status

## 🎨 UI/UX Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern Interface**: Clean, professional design with Tailwind CSS
- **Interactive Elements**: Hover effects, smooth transitions, and loading states
- **Form Validation**: Real-time validation with clear error messages
- **User Feedback**: Success/error notifications and confirmation dialogs
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🔒 Security Features

- **Input Validation**: Both client-side and server-side validation
- **SQL Injection Protection**: Parameterized queries
- **CORS Configuration**: Proper cross-origin resource sharing
- **Security Headers**: Helmet.js for security headers
- **Error Handling**: Secure error messages without sensitive information

## 📊 Sample Data

The application comes with sample users pre-loaded:
- John Doe (john.doe@example.com) - Tech Corp
- Jane Smith (jane.smith@example.com) - Design Inc

## 🧪 Development

### Backend Development
```bash
cd backend
npm run dev  # Starts with nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start    # Starts development server with hot reload
```

### Building for Production
```bash
cd frontend
npm run build  # Creates optimized production build
```

## 🚀 Deployment

### Backend Deployment
1. Set environment variables (PORT, NODE_ENV)
2. Install dependencies: `npm install --production`
3. Start the server: `npm start`

### Frontend Deployment
1. Build the application: `npm run build`
2. Serve the `build` folder with a static file server
3. Configure API URL in environment variables

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎯 Future Enhancements

- [ ] User authentication and authorization
- [ ] File upload for user avatars
- [ ] Advanced search and filtering
- [ ] Data export functionality
- [ ] Real-time updates with WebSockets
- [ ] Integration with mapping services
- [ ] User activity logging
- [ ] Bulk operations (import/export)
- [ ] Advanced reporting and analytics

## 📞 Support

For support or questions, please open an issue in the repository or contact the development team.

---

**Built with ❤️ using React.js and Node.js**
