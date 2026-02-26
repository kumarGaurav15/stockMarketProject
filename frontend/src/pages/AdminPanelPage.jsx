import React, { useState, useEffect } from 'react';
import api from '../services/api';
import TransactionTable from '../components/trading/TransactionTable';
import { Users, Activity } from 'lucide-react';

const AdminPanelPage = () => {
    const [transactions, setTransactions] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        setLoading(true);
        try {
            const [txRes, usersRes] = await Promise.all([
                api.get('/transactions/all'),
                api.get('/auth/users')
            ]);
            setTransactions(txRes.data);
            setUsers(usersRes.data);
        } catch (error) {
            console.error('Error fetching admin data', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primaryHighlight"></div></div>;
    }

    const pendingCount = transactions.filter(t => t.status === 'pending').length;

    return (
        <div className="max-w-7xl mx-auto pb-10 mt-6 animate-fade-in">
            <div className="mb-8 border-b border-gray-200 dark:border-gray-800 pb-5">
                <h1 className="text-3xl font-bold dark:text-white mb-2">Admin Dashboard</h1>
                <p className="text-gray-500 dark:text-gray-400">Manage all users and incoming trade requests.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="bg-white dark:bg-darkCard p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Total Registered Users</p>
                        <h3 className="text-3xl font-bold dark:text-white">{users.length}</h3>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-full text-primaryHighlight dark:text-blue-400">
                        <Users size={28} />
                    </div>
                </div>

                <div className="bg-white dark:bg-darkCard p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Pending Trade Requests</p>
                        <h3 className="text-3xl font-bold dark:text-white">{pendingCount}</h3>
                    </div>
                    <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-full text-amber-500 dark:text-amber-400">
                        <Activity size={28} />
                    </div>
                </div>
            </div>

            <div className="mb-8">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 dark:text-gray-200">
                    <span className="w-2 h-6 bg-primaryHighlight rounded mr-1"></span>
                    Global Order Book
                </h2>
                <TransactionTable 
                    transactions={transactions} 
                    isAdmin={true} 
                    onStatusUpdate={fetchAdminData} 
                />
            </div>
            
            <div className="mb-8">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 dark:text-gray-200">
                    <span className="w-2 h-6 bg-primaryHighlight rounded mr-1"></span>
                    User Directory
                </h2>
                <div className="overflow-x-auto bg-white dark:bg-darkCard rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                        <thead className="bg-gray-50 dark:bg-[#2A2A2A]">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Email</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Role</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Joined Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                            {users.map(u => (
                                <tr key={u._id} className="hover:bg-gray-50 dark:hover:bg-[#2A2A2A] transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900 dark:text-white">{u.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">{u.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${u.role === 'admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'}`}>
                                            {u.role.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPanelPage;
