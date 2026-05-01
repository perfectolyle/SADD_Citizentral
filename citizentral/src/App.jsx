import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProcessProvider } from './context/ProcessContext';
import { useAuth } from './hooks/useAuth';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import CitizenDashboard from './pages/CitizenDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ServiceSelection from './pages/ServiceSelection';
import SmartForm from './pages/SmartForm';
import DocumentUpload from './pages/DocumentUpload';
import Payment from './pages/Payment';
import Completion from './pages/Completion';
import Inbox from './pages/Inbox';
import StatusTracking from './pages/StatusTracking';
import UnderConstruction from './pages/UnderConstruction';

// A simple wrapper to protect routes
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const isStaff = ['admin', 'staff', 'head'].includes(user.role);
    return <Navigate to={isStaff ? '/admin-dashboard' : '/citizen-dashboard'} replace />;
  }

  return children;
};

const AutoRedirectRoute = ({ children }) => {
  const { user } = useAuth();
  
  if (user) {
    const isStaff = ['admin', 'staff', 'head'].includes(user.role);
    return <Navigate to={isStaff ? '/admin-dashboard' : '/citizen-dashboard'} replace />;
  }
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<AutoRedirectRoute><Login /></AutoRedirectRoute>} />
      <Route path="/register" element={<AutoRedirectRoute><Register /></AutoRedirectRoute>} />
      
      {/* Citizen Routes */}
      <Route path="/citizen-dashboard" element={<ProtectedRoute allowedRoles={['citizen']}><CitizenDashboard /></ProtectedRoute>} />
      <Route path="/service-selection" element={<ProtectedRoute allowedRoles={['citizen']}><ServiceSelection /></ProtectedRoute>} />
      <Route path="/smart-form" element={<ProtectedRoute allowedRoles={['citizen']}><SmartForm /></ProtectedRoute>} />
      <Route path="/document-upload" element={<ProtectedRoute allowedRoles={['citizen']}><DocumentUpload /></ProtectedRoute>} />
      <Route path="/payment" element={<ProtectedRoute allowedRoles={['citizen']}><Payment /></ProtectedRoute>} />
      <Route path="/completion" element={<ProtectedRoute allowedRoles={['citizen']}><Completion /></ProtectedRoute>} />
      <Route path="/inbox" element={<ProtectedRoute><Inbox /></ProtectedRoute>} />
      <Route path="/status" element={<ProtectedRoute><StatusTracking /></ProtectedRoute>} />

      {/* Staff Routes */}
      <Route path="/admin-dashboard" element={<ProtectedRoute allowedRoles={['admin', 'staff', 'head']}><AdminDashboard /></ProtectedRoute>} />

      {/* Fallback Route for everything else (Settings, Appointments, Integrations, etc.) */}
      <Route path="/under-construction" element={
        <ProtectedRoute>
          <UnderConstruction />
        </ProtectedRoute>
      } />
      {/* Catch-all to placeholder */}
      <Route path="*" element={<Navigate to="/under-construction" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AuthProvider>
          <ProcessProvider>
            <AppRoutes />
          </ProcessProvider>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
