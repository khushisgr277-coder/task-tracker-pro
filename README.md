# Task Tracker Pro

A premium Task Tracker application built with React, focusing on modern aesthetics and clean architecture.

## 🚀 How to Run

### Option 1: Quick Preview (No Node.js required)
If you don't have Node.js installed, you can preview the application using the static version.
1. Make sure you have PHP installed (or any other local server like Python).
2. Run the following command in this directory:
   ```bash
   php -S localhost:8000
   ```
3. Open your browser and go to: `http://localhost:8000/index_static.html`

### Option 2: Full Development Environment (Recommended)
To work with the full source code and modern development tools:
1.  **Install Node.js**: Download and install from [nodejs.org](https://nodejs.org/).
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Run the App**:
    ```bash
    npm run dev
    ```
4.  Open the link shown in the terminal (usually `http://localhost:5173`).

## 🛠 Features
- **Dynamic Task Management**: Add, complete, and delete tasks instantly.
- **Dark Mode**: Toggle between Light and Dark themes.
- **Persistent Storage**: Tasks and theme preferences are saved to your browser.
- **Premium UI**: Glassmorphism effects, smooth animations, and clean typography.
- **Clean Architecture**: Component-based structure (`Task`, `TaskList`).

## 📂 Project Structure
- `src/App.jsx`: Main application logic and state management.
- `src/components/Task.jsx`: Individual task item component.
- `src/components/TaskList.jsx`: List container for tasks.
- `src/index.css`: Global styles and theme variables.
