Data Analyst Portfolio
This is a professional data analyst portfolio website built with the MERN stack. It is designed to showcase projects and skills to potential employers, with a private administrative panel for content management.

Features
Responsive Design: The website is built to look great on all devices.

Skills Section: Showcases a comprehensive list of data analysis skills, categorized for clarity.

Projects Section: Displays projects with a dashboard image, name, description, and link to the GitHub repository.

Admin Panel: An exclusive, URL-based administrative section to easily add, edit, and delete portfolio projects.

Technologies Used
MongoDB: A NoSQL database for storing project data.

Express.js: A Node.js framework for building the backend API.

React: The frontend JavaScript library for building the user interface.

Node.js: The JavaScript runtime environment for the backend server.

Tailwind CSS: A utility-first CSS framework for styling.

Getting Started
Follow these steps to get a local copy of the project up and running.

Prerequisites
Node.js (and npm)

A running MongoDB instance (local or cloud-based)

Setup
Clone the repository:

git clone <your-repository-url>
cd <your-project-name>

Backend Setup (/server)
Navigate to the server directory and install the dependencies:

cd server
npm install

Create a .env file in the server directory and add your MongoDB connection string:

MONGO_URI=your_mongodb_connection_string

Start the backend server:

npm start

Frontend Setup (/client)
Open a new terminal, navigate to the client directory, and install the dependencies:

cd ../client
npm install

Start the React development server:

npm start

The portfolio will be available at http://localhost:3000.

Admin Panel
To access the administrative section, simply add ?admin to the URL in your browser:

http://localhost:3000/?admin

From here, you can add new projects, as well as edit and delete existing ones.