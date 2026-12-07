import { Routes, Route } from "react-router-dom";
import "../src/App.css"
import Home from "./pages/Home";
import Learning from "./pages/Learning";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "./pages/Dashboard";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/learn" element={<Learning />} />
       <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route
    path="/dashboard"
    element={
        <ProtectedRoute>
            <Dashboard />
        </ProtectedRoute>
    }
/>
    </Routes>
  );
}

export default App;