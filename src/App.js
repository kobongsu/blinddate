import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './components/HomePage';
import MaleProfile from './components/MaleProfile';
import FemaleProfile from './components/FemaleProfile';
import ProfileList from './components/ProfileList';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/male-profile" element={<MaleProfile />} />
          <Route path="/female-profile" element={<FemaleProfile />} />
          <Route path="/profiles" element={<ProfileList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
