# React User Management CRUD Application

A responsive User Management CRUD (Create, Read, Update, Delete) application built using React and Vite. The application uses the JSONPlaceholder API to perform user operations and demonstrates concepts such as React Router, API integration, state management, and responsive UI design.

## Features

* View all users in a responsive table layout
* View detailed information of a user
* Add a new user
* Edit existing user details
* Delete a user with confirmation dialog
* Loading states and error handling
* Responsive and clean user interface

## Tech Stack

* React
* Vite
* React Router DOM
* Axios
* CSS3
* JSONPlaceholder API

## Project Structure

```text
src
├── pages
│   ├── Home.jsx
│   ├── UserDetails.jsx
│   ├── CreateUser.jsx
│   └── EditUser.jsx
├── services
│   └── userService.js
├── routes
│   └── AppRoutes.jsx
├── styles
│   ├── home.css
│   └── form.css
├── App.jsx
└── main.jsx
```

## API Used

JSONPlaceholder

Base URL:

https://jsonplaceholder.typicode.com/users

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/react-user-management-crud.git
```

### Navigate to Project Directory

```bash
cd react-user-management-crud
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

The application will run at:

```text
http://localhost:5173
```

## Available Features

### Home Page

* Displays all users
* Navigate to user details
* Edit users
* Delete users

### Add User

* Create a new user using a form
* Sends POST request

### Edit User

* Prefilled form with existing user data
* Sends PUT request

### User Details

* Displays complete user information

## Note

JSONPlaceholder is a fake REST API. Create, update, and delete operations are simulated and are not permanently saved on the server.

## Future Improvements

* Search users
* Pagination
* Sorting and filtering
* Dark mode
* Toast notifications

## Author

**Priyanka Patil**

B.Tech Computer Science Engineering
