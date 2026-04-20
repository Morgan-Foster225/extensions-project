// Import routing components from react-router-dom
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import the Home page component
import Home from "./pages/Home";

// Import global styles for the app
import "./App.css";

// Main App component
function App() {
  return (
    // Routes define the navigation structure of the app
    <Routes>
      {/* When the URL path is "/", render the Home component */}
      <Route path="/" element={<Home />} />
    </Routes>
  );
}

// Export App so it can be used in main entry file (e.g., index.js)
export default App;