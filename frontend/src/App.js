import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ComplianceMapPage from './pages/ComplianceMapPage';
import ReportPage from './pages/ReportPage';
import styles from './App.module.css';

function App() {
  return (
    <Router>
      <div className={styles.appContainer}>
        <Header />
        <main className={`${styles.mainContent} container`}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/map" element={<ComplianceMapPage />} />
            <Route path="/report" element={<ReportPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;