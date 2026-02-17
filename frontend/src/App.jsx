import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "../src/pages/Register";
import Login from "../src/pages/Login";
import Dashboard from "../src/pages/Dashboard";
import React from "react";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
