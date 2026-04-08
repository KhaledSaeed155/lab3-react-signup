import Login from "./pages/login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignUp from "./pages/signUp";
import Home from "./pages/home";
import ProtectedRoute from "./guard";
import Profile from "./pages/profile";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        >
          {/* Default content for /home */}
          <Route index element={<div><h2>Welcome to Dashboard</h2><p>Select a menu item to get started</p></div>} />
          {/* Child Routes */}
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;