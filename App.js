import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Dashboard from './pages/Dashboard';
import UploadAsset from './pages/UploadAsset';
import SearchAssets from './pages/SearchAssets';
import AssetDetail from './pages/AssetDetail';
import ReviewConsole from './pages/ReviewConsole';
import Signup from './pages/Signup';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div
        style={{
          minHeight: '100vh',
          fontFamily: 'var(--font-body)',
          backgroundColor: 'var(--color-bg)'
        }}
      >
        <NavBar />
        <div style={{ padding: '1rem 0' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<UploadAsset />} />
            <Route path="/search" element={<SearchAssets />} />
            <Route path="/assets/:id" element={<AssetDetail />} />
            <Route path="/review" element={<ReviewConsole />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
