# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
Fetch and Display API Data (React Version)
📌 Project Overview

A React-based project that fetches user data from an external public API and dynamically displays it in a clean, user-friendly interface. This project demonstrates API integration, asynchronous data fetching, state management, reusable components, and dynamic content rendering using React Hooks.

🎯 Objective

To fetch user information from a public API and display it on the frontend using React (JSX, Components, and Hooks).

🔗 API Endpoint

JSONPlaceholder Users API

🛠️ Technologies Used
React.js – Building the user interface.
JSX – Structuring UI components.
JavaScript (ES6+) – Application functionality.
React Hooks – Managing state and side effects (useState, useEffect).
Fetch API – Fetching user data from the external API.
CSS3 – Styling and responsive design.
Netlify – Deploying the application.
✨ Features
Fetches user data from the JSONPlaceholder public API.
Uses useEffect and fetch() to retrieve API data.
Stores and manages user data using useState.
Dynamically displays user information on the frontend.
Uses reusable React components such as UserCard.
Displays a loading message while fetching data.
Handles API errors with an appropriate error message.
Provides a clean and mobile-responsive user interface.
📂 Project Structure
text
fetch-and-display-api-data/
│
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   └── UserCard.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── package-lock.json
└── README.md

⚙️ Installation and Setup

Follow these steps to run the project locally.

1. Clone the repository

bash
git clone <your-github-repository-url>


2. Navigate to the project directory

bash
cd fetch-and-display-api-data


3. Install dependencies

bash
npm install


4. Start the development server

bash
npm run dev


5. Open in your browser

text
http://localhost:5173

🔄 How It Works
The application loads and triggers the useEffect Hook.
The Fetch API sends a request to the JSONPlaceholder users endpoint.
The received API response is converted into JSON format.
The useState Hook stores the fetched user data.
The application dynamically renders the users using reusable UserCard components.
Loading and error states are handled to improve the user experience.
🚀 Deployment

The application is deployed using Netlify.

GitHub Repository: [Add Your GitHub Repository Link]
Live Demo: [Add Your Netlify Deployed URL]
📱 Responsive Design

The application is designed to work smoothly across different screen sizes, including:

Desktop computers
Laptops
Tablets
Mobile devices
🎓 Learning Outcomes

Through this project, I gained practical experience in:

Fetching data from external APIs using JavaScript.
Understanding React Hooks (useState and useEffect).
Creating reusable React components.
Managing asynchronous operations.
Handling loading and error states.
Dynamically rendering API data.
Building responsive user interfaces.
Deploying React applications using Netlify.
👨‍💻 Author

Developed as part of a React API integration learning assignment.

⭐ If you find this project useful, feel free to explore the repository and share your feedback!
