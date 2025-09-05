import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import ModeratorDashboard from "./pages/ModeratorDashboard";
import PublicList from "./pages/PublicList";
import SubmitForm from "./pages/SubmitForm";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/moderator" element={<ModeratorDashboard />} />
        <Route path="/public-list" element={<PublicList />} />
        <Route path="/submit-form" element={<SubmitForm />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
