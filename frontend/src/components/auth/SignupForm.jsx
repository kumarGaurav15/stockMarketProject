import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const SignupForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);
        try {
            await register(name, email, password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded relative text-sm">{error}</div>}
            
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                <input 
                    type="text" 
                    required 
                    className="mt-1 block w-full px-3 py-2 bg-white dark:bg-[#2A2A2A] border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-primaryHighlight focus:border-primaryHighlight dark:text-white"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                <input 
                    type="email" 
                    required 
                    className="mt-1 block w-full px-3 py-2 bg-white dark:bg-[#2A2A2A] border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-primaryHighlight focus:border-primaryHighlight dark:text-white"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                <input 
                    type="password" 
                    required 
                    className="mt-1 block w-full px-3 py-2 bg-white dark:bg-[#2A2A2A] border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-primaryHighlight focus:border-primaryHighlight dark:text-white"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            
            <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primaryHighlight hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primaryHighlight disabled:opacity-50 transition-colors"
            >
                {isSubmitting ? 'Creating account...' : 'Create Account'}
            </button>
        </form>
    );
};

export default SignupForm;
