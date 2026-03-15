import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import './App.css'
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";
import { useContext } from "react";

function ProtectedRoute({ children }) {
  const { token } = useContext(AuthContext);
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
         <Routes>
  <Route path="/" element={<Navigate to="/login" />} />
  <Route path="/register" element={<Register />} />
  <Route path="/login" element={<Login />} />
    <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
</Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;