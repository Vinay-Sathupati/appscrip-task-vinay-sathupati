# 🚀 Appscrip Assignment - Product Listing Page (PLP) 
This project is built as part of the Appscrip Frontend Assignment. It replicates the given [Figma design](https://www.figma.com/file/N0Tv7yYLf3kfMLQjUncUlx/Design-Task---PLP?type=design&node-id=0-1&mode=design&t=mEpvVYQ7GInQPxXk-0) using React.js, CSS and responsive design principles.


## 🛠 Tools & Libraries Used

### 🖥️ Frontend
![React](https://img.shields.io/badge/Frontend-React-blue)
![CSS](https://img.shields.io/badge/Styling-CSS3-blueviolet)
- **React.js (Class Components)**  
- **CSS3** (responsive, clean styling)   
- **React Icons** for UI icons  
- **axios** for API calls

### 🌐 Backend
- [fakestoreapi](https://fakestoreapi.com) as a fake REST API for testing.


## 🧱 Project Structure

I’ve kept the folder structure simple and clean for better readability and scalability.

- **Root Folder (Appscrip-task-yourname)**:
    - `public/` : Static files like `index.html`, logos, and images (e.g., `assets/product-image.jpg`)
    - `src/` : All source code
        - `components/` : Reusable parts of the UI
            - `Header.js` : Navigation bar and search
            - `Filters.js` : Sidebar filters with checkboxes/sliders
            - `ProductCard.js` : Each product’s image, title, and price
            - `Footer.js` : Footer links and info
        - `App.js` : Combines all components
        - `App.css` : Global styling and responsiveness
        - `index.js` : React entry point
    - `package.json` : Dependencies (React, react-icons, etc.)
    - `.gitignore` : Ignores node_modules and build files
    - `README.md` : Project documentation (this file)

---

## 🌐 Live Demo

[✅ View the app live here](https://transcendent-mooncake-75ddc7.netlify.app/)

---

## 🚦 Getting Started

### 1️⃣ Clone the Repository  
        ```bash
        git clone https://github.com/Vinay-Sathupati/appscrip-task-vinay-sathupati.git
        cd appscrip-task-vinay-sathupati
        ```
### 2️⃣ Install Dependencies
        ```
        npm install
        ```
### 3️⃣ Start the Development Server
        ```
        npm start
        ```

The app will run at http://localhost:3000/
