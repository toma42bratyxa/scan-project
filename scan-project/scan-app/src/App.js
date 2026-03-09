import React from 'react';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './AppRoutes';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <Header />
        <main className="main-content">
          {/* Убедись, что в AppRoutes есть <Route path="/results" element={<ResultsPage />} /> */}
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;