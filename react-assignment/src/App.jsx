import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Listing from "./components/Listing";
import User from "./components/User";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/listing" element={<Listing />} />
      <Route path="/user/:userName" element={<User />} />
    </Routes>
  );
}

export default App;
