import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { ThemeContext } from '../../context/ThemeContext';
import { Moon, Sun, LogOut, LayoutDashboard, User, ShieldAlert } from 'lucide-react';

const Navbar = () => {
    const { user, logout, watchlistCount } = useContext(AuthContext);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white dark:bg-darkCard shadow-md transition-colors duration-300 top-0 sticky z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center">
                            <span className="font-bold text-xl text-primaryHighlight dark:text-blue-400">StockDash</span>
                        </Link>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                            {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
                        </button>
                        
                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="hidden md:inline-block text-sm font-medium">
                                    Welcome, {user.name}
                                </span>
                                
                                <Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-primaryHighlight flex items-center gap-1">
                                    <LayoutDashboard size={18} />
                                    <span className="hidden md:inline">Dashboard</span>
                                </Link>
                                
                                {user.role === 'admin' ? (
                                    <Link to="/admin" className="text-gray-600 dark:text-gray-300 hover:text-red-500 flex items-center gap-1">
                                        <ShieldAlert size={18} />
                                        <span className="hidden md:inline">Admin</span>
                                    </Link>
                                ) : (
                                    <Link to="/panel" className="text-gray-600 dark:text-gray-300 hover:text-primaryHighlight flex items-center gap-1">
                                        <User size={18} />
                                        <span className="hidden md:inline">Panel</span>
                                        {watchlistCount > 0 && (
                                            <span className="bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                                                {watchlistCount}
                                            </span>
                                        )}
                                    </Link>
                                )}
                                
                                <button onClick={handleLogout} className="flex items-center gap-1 text-red-500 hover:text-red-600 transition-colors bg-red-50 dark:bg-red-900/20 px-3 py-1.5 rounded-md">
                                    <LogOut size={18} />
                                    <span className="hidden md:inline">Logout</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex gap-2">
                                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
                                    Login
                                </Link>
                                <Link to="/signup" className="px-4 py-2 text-sm font-medium text-white bg-primaryHighlight hover:bg-blue-600 rounded-md shadow-sm transition-colors">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
