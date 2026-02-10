import {  BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./tailwind.css";
import "./App.css";


function App() {
return (
<BrowserRouter>
<div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 text-white font-sans">
{/* Navigation */}
<nav className="flex justify-center gap-10 p-6 bg-black/30 backdrop-blur-md shadow-lg sticky top-0 z-50">
<Link className="hover:text-yellow-300 font-bold transition duration-300" to="/">Home </Link>
<Link className="hover:text-yellow-300 font-bold transition duration-300" to="/about">About </Link>
<Link className="hover:text-yellow-300 font-bold transition duration-300" to="/contact">Contact </Link>
</nav>
{/* Page content */}
<main className="p-10 max-w-4xl mx-auto">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</main>
</div>
</BrowserRouter>
);
}
export default App;