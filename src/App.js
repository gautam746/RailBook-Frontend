import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SearchTrain from "./components/SearchTrain";
import PnrStatus from "./components/PnrStatus";
import MyBookings from "./components/MyBookings";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"         element={<SearchTrain />} />
        <Route path="/pnr"      element={<PnrStatus />} />
        <Route path="/bookings" element={<MyBookings />} />
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
