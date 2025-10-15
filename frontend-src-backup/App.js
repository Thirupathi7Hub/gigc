import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// Remove this line: import './App.css';

// Components
import Header from './components/Header';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AuthSuccess from './pages/AuthSuccess';
import SelectRole from './pages/SelectRole';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Router>
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/auth/success" element={<AuthSuccess />} />
            <Route path="/select-role" element={<SelectRole />} />
          </Routes>
        </main>
      </Router>
    </div>
  );
}

export default App;