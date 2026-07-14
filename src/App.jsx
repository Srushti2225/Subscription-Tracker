import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Dashboard from "./pages/Dashboard";

function App() {
  return (

     
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/analytics" element={<h1>Analytics</h1>} />
        <Route path="/calendar" element={<h1>Calendar</h1>} />
        <Route path="/login" element={<h1>Login</h1>} />
      <Route path="/profile" element={<h1>Profile</h1>} />
      <Route path="/register" element={<h1>Register</h1>} />
      <Route path="/settings" element={<h1>Settings</h1>} />
      <Route path="/subscriptions" element={<h1>Subscriptions</h1>} />
    </Routes>

    
    
  );
}

export default App;