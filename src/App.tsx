// src/App.tsx
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
import NotFound from "./components/NotFound";

function App() {
  return (
    <Router>
      {/* <Navbar /> */}
      <Routes>
        {/* Public Pages */}


        {/* Protected Routes */}
        <Route path="*" element={<NotFound/>} />

      </Routes>
      {/* <Footer /> */}
    </Router>
  );
}

export default App;
