
import React, { useContext } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/Layout';
import DashboardView from './components/DashboardView';
import StockInView from './components/StockInView';
import StockOutView from './components/StockOutView';
import ProductManagementView from './components/ProductManagementView';
import ReportsView from './components/ReportsView';
import SettingsView from './components/SettingsView';
import LoginView from './components/LoginView';
import { AuthContext } from './contexts/AuthContext';

const App: React.FC = () => {
  const authContext = useContext(AuthContext);

  if (!authContext) {
    return <div>Loading auth context...</div>; // Should not happen if provider is set up correctly
  }
  const { user } = authContext;

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" /> : <LoginView />} />
        <Route 
          path="/*"
          element={
            user ? (
              <MainLayout>
                <Routes>
                  <Route index element={<DashboardView />} />
                  <Route path="dashboard" element={<DashboardView />} />
                  <Route path="stock-in" element={<StockInView />} />
                  <Route path="stock-out" element={<StockOutView />} />
                  <Route path="products" element={<ProductManagementView />} />
                  <Route path="reports" element={<ReportsView />} />
                  <Route path="settings" element={<SettingsView />} />
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </HashRouter>
  );
};

export default App;