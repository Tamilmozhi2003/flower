import React from 'react';
import FlowerScene from './components/FlowerScene';
import Particles from './components/Particles';
import FlowerSVG from './components/FlowerSVG';
import { HashRouter, Routes, Route } from 'react-router-dom';
function App() {
  return (
     <HashRouter>
      <Routes>
        <Route path="/" element={<FlowerScene />} />
        <Route path="/FlowerSVG" element={<FlowerSVG />} />
        <Route path="/Particles" element={<Particles />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
