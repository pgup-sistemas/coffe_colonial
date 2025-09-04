import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Coffee, ShoppingCart, Calendar, User, LogOut } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const location = useLocation();
  
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <header className="bg-amber-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/admin/dashboard" className="flex items-center space-x-2">
              <Coffee className="w-8 h-8" />
              <span className="text-xl font-bold">Café Colonial - Admin</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm">
                Olá, {user?.username} ({user?.role})
              </span>
              <button
                onClick={logout}
                className="flex items-center space-x-1 px-3 py-1 bg-amber-800 rounded hover:bg-amber-700 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sair</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-amber-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <Coffee className="w-8 h-8" />
            <span className="text-xl font-bold">Café Colonial</span>
          </Link>
          
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-amber-200 transition-colors">
              Início
            </Link>
            <Link to="/cardapio" className="hover:text-amber-200 transition-colors">
              Cardápio
            </Link>
            <Link to="/reserva" className="hover:text-amber-200 transition-colors">
              Reservas
            </Link>
            <Link to="/walkin" className="hover:text-amber-200 transition-colors">
              Walk-in
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Link
              to="/carrinho"
              className="relative flex items-center space-x-1 hover:text-amber-200 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            
            <Link to="/admin/login" className="flex items-center space-x-1 hover:text-amber-200 transition-colors">
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
