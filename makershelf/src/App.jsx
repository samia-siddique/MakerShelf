import React from "react";
import Hero from "./pages/Hero/Hero.jsx";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Shelves from "./pages/Shelves/Shelves.jsx";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Hero />} />
           <Route path="/shelf" element={<Shelves/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
