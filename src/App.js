import React from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import Shop from './pages/Shop';
import Vendors from './pages/Vendors';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import Contact from './pages/Contact';
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/vendors" element={<Vendors />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:id" element={<BlogDetails />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;
