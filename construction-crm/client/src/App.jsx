// client/src/App.js

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentUser } from './store/slices/authSlice';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import DashboardPage from './pages/dashboard/DashboardPage';

// Lead Pages
import LeadListPage from './pages/leads/LeadListPage';
import LeadFormPage from './pages/leads/LeadFormPage';
import LeadDetailPage from './pages/leads/LeadDetailPage';
import ConvertToClientPage from './pages/leads/ConvertToClientPage';

// Client Pages
import ClientListPage from './pages/clients/ClientListPage';
import ClientFormPage from './pages/clients/ClientFormPage';
import ClientDetailPage from './pages/clients/ClientDetailPage';

// Project Pages
import ProjectListPage from './pages/projects/ProjectListPage';
import ProjectFormPage from './pages/projects/ProjectFormPage';
import ProjectDetailPage from './pages/projects/ProjectDetailPage';

// Document Pages
import DocumentListPage from './pages/documents/DocumentListPage';
import DocumentFormPage from './pages/documents/DocumentFormPage';

// Compliance Pages
import ComplianceDashboardPage from './pages/compliance/ComplianceDashboardPage';

// Components
import PrivateRoute from './utils/PrivateRoute';

function App() {
  console.log('App component is rendering');
  
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    console.log('App useEffect running, isAuthenticated:', isAuthenticated);
    // Check if user is logged in on app load
    const token = localStorage.getItem('accessToken');
    if (token && !isAuthenticated) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, isAuthenticated]);

  return (
    <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Private Routes - Dashboard */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />

          {/* Private Routes - Leads */}
          <Route
            path="/leads"
            element={
              <PrivateRoute>
                <LeadListPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/leads/new"
            element={
              <PrivateRoute>
                <LeadFormPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/leads/:id"
            element={
              <PrivateRoute>
                <LeadDetailPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/leads/:id/edit"
            element={
              <PrivateRoute>
                <LeadFormPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/leads/:id/convert"
            element={
              <PrivateRoute>
                <ConvertToClientPage />
              </PrivateRoute>
            }
          />

          {/* Private Routes - Clients */}
          <Route
            path="/clients"
            element={
              <PrivateRoute>
                <ClientListPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/clients/new"
            element={
              <PrivateRoute>
                <ClientFormPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/clients/:id"
            element={
              <PrivateRoute>
                <ClientDetailPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/clients/:id/edit"
            element={
              <PrivateRoute>
                <ClientFormPage />
              </PrivateRoute>
            }
          />

            {/* Private Routes - Projects */}
            <Route
              path="/projects"
              element={
                <PrivateRoute>
                  <ProjectListPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/projects/new"
              element={
                <PrivateRoute>
                  <ProjectFormPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/projects/:id"
              element={
                <PrivateRoute>
                  <ProjectDetailPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/projects/:id/edit"
              element={
                <PrivateRoute>
                  <ProjectFormPage />
                </PrivateRoute>
              }
            />

            {/* Private Routes - Documents */}
            <Route
              path="/documents"
              element={
                <PrivateRoute>
                  <DocumentListPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/documents/new"
              element={
                <PrivateRoute>
                  <DocumentFormPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/documents/:id/edit"
              element={
                <PrivateRoute>
                  <DocumentFormPage />
                </PrivateRoute>
              }
            />

            {/* Private Routes - Compliance */}
            <Route
              path="/compliance"
              element={
                <PrivateRoute>
                  <ComplianceDashboardPage />
                </PrivateRoute>
              }
            />

          {/* Default Route */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;