import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminLayout from './components/AdminLayout';

// Public Pages
import Home from './pages/Home';
import Cardapio from './pages/Cardapio';
import Reserva from './pages/Reserva';
import WalkIn from './pages/WalkIn';
import Carrinho from './pages/Carrinho';

// Admin Pages
import AdminLogin from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Monitor from './pages/admin/Monitor';
import Mesas from './pages/admin/Mesas';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  
  return <>{children}</>;
};

const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={
              <PublicLayout>
                <Home />
              </PublicLayout>
            } />
            <Route path="/cardapio" element={
              <PublicLayout>
                <Cardapio />
              </PublicLayout>
            } />
            <Route path="/reserva" element={
              <PublicLayout>
                <Reserva />
              </PublicLayout>
            } />
            <Route path="/walkin" element={
              <PublicLayout>
                <WalkIn />
              </PublicLayout>
            } />
            <Route path="/carrinho" element={
              <PublicLayout>
                <Carrinho />
              </PublicLayout>
            } />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            
            <Route path="/admin/*" element={
              <ProtectedRoute>
                <>
                  <Header />
                  <AdminLayout>
                    <Routes>
                      <Route path="dashboard" element={<Dashboard />} />
                      <Route path="monitor" element={<Monitor />} />
                      <Route path="mesas" element={<Mesas />} />
                      <Route path="reservas" element={
                        <div className="p-6">
                          <h1 className="text-3xl font-bold text-gray-800 mb-4">Gestão de Reservas</h1>
                          <div className="bg-white rounded-lg shadow-md p-6">
                            <p className="text-gray-600">Página em desenvolvimento...</p>
                          </div>
                        </div>
                      } />
                      <Route path="cardapio" element={
                        <div className="p-6">
                          <h1 className="text-3xl font-bold text-gray-800 mb-4">Gestão do Cardápio</h1>
                          <div className="bg-white rounded-lg shadow-md p-6">
                            <p className="text-gray-600">Página em desenvolvimento...</p>
                          </div>
                        </div>
                      } />
                      <Route path="usuarios" element={
                        <div className="p-6">
                          <h1 className="text-3xl font-bold text-gray-800 mb-4">Gestão de Usuários</h1>
                          <div className="bg-white rounded-lg shadow-md p-6">
                            <p className="text-gray-600">Página em desenvolvimento...</p>
                          </div>
                        </div>
                      } />
                      <Route path="relatorios" element={
                        <div className="p-6">
                          <h1 className="text-3xl font-bold text-gray-800 mb-4">Relatórios</h1>
                          <div className="bg-white rounded-lg shadow-md p-6">
                            <p className="text-gray-600">Página em desenvolvimento...</p>
                          </div>
                        </div>
                      } />
                      <Route path="configuracoes" element={
                        <div className="p-6">
                          <h1 className="text-3xl font-bold text-gray-800 mb-4">Configurações</h1>
                          <div className="bg-white rounded-lg shadow-md p-6">
                            <p className="text-gray-600">Página em desenvolvimento...</p>
                          </div>
                        </div>
                      } />
                      <Route path="" element={<Navigate to="dashboard" replace />} />
                    </Routes>
                  </AdminLayout>
                </>
              </ProtectedRoute>
            } />

            {/* Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
