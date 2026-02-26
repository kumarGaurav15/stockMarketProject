import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import TransactionTable from '../components/trading/TransactionTable';
import { AuthContext } from '../context/AuthContext';
import { Wallet } from 'lucide-react';

const UserPanelPage = () => {
    const { user } = useContext(AuthContext);
    const [transactions, setTransactions] = useState([]);
    const [balance, setBalance] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        setLoading(true);
        try {
            const profileRes = await api.get('/auth/profile');
            setBalance(profileRes.data.balance);
            
            const txRes = await api.get('/transactions');
            setTransactions(txRes.data);
        } catch (error) {
            console.error('Error fetching user panel data', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primaryHighlight"></div></div>;
    }

    return (
        <div className="max-w-7xl mx-auto pb-10 mt-6 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white mb-2">My Panel</h1>
                    <p className="text-gray-500 dark:text-gray-400">View your transaction history and wallet.</p>
                </div>
                
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg flex items-center gap-4 min-w-[250px]">
                    <div className="bg-white/20 p-3 rounded-full">
                        <Wallet size={28} />
                    </div>
                    <div>
                        <p className="text-blue-100 text-sm font-medium mb-1">Available Balance</p>
                        <h2 className="text-3xl font-bold">${balance?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</h2>
                    </div>
                </div>
            </div>

            <div className="mb-8">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 dark:text-gray-200">
                    <span className="w-2 h-6 bg-primaryHighlight rounded mr-1"></span>
                    Transaction History
                </h2>
                <TransactionTable transactions={transactions} isAdmin={false} />
            </div>
        </div>
    );
};

export default UserPanelPage;
