import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Home, PlusCircle } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">Smart<span className="text-blue-600">Complaint</span></span>
            </Link>
          </div>

          <div className="flex items-center gap-6">
            {user ? (
              <>
                <Link to="/" className="text-slate-600 hover:text-blue-600 flex items-center gap-1 font-medium transition-colors">
                  <Home size={18} />
                  <span>Dashboard</span>
                </Link>
                <Link to="/submit" className="text-slate-600 hover:text-blue-600 flex items-center gap-1 font-medium transition-colors">
                  <PlusCircle size={18} />
                  <span>New Complaint</span>
                </Link>
                <div className="flex items-center gap-4 ml-4 border-l border-gray-200 pl-4">
                  <span className="text-sm text-slate-500">Hi, <span className="font-semibold text-slate-800">{user.name}</span></span>
                  <button 
                    onClick={handleLogout}
                    className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm font-medium transition-colors"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Login</Link>
                <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm shadow-blue-200">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
