import React from 'react';
import api from '../../services/api';
import { Check, X } from 'lucide-react';

const TransactionTable = ({ transactions, isAdmin, onStatusUpdate }) => {
    const handleAction = async (id, status) => {
        try {
            await api.put(`/transactions/${id}`, { status });
            if (onStatusUpdate) onStatusUpdate();
        } catch (error) {
            console.error('Failed to update status', error);
        }
    };

    if (transactions.length === 0) {
        return <div className="text-center py-10 text-gray-500 dark:text-gray-400 bg-white dark:bg-darkCard rounded-xl border border-gray-100 dark:border-gray-800">No transactions found.</div>;
    }

    return (
        <div className="overflow-x-auto bg-white dark:bg-darkCard rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                <thead className="bg-gray-50 dark:bg-[#2A2A2A]">
                    <tr>
                        {isAdmin && <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>}
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Symbol</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Qty</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                        {isAdmin && <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                    {transactions.map(tx => (
                        <tr key={tx._id} className="hover:bg-gray-50 dark:hover:bg-[#2A2A2A] transition-colors">
                            {isAdmin && (
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                                    {tx.user?.name}
                                    <div className="text-xs text-gray-500">{tx.user?.email}</div>
                                </td>
                            )}
                            <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900 dark:text-white">{tx.symbol}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-md ${tx.type === 'buy' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>
                                    {tx.type.toUpperCase()}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{tx.quantity}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">${tx.price?.toFixed(2)}</td>
                            <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900 dark:text-white">${tx.total?.toFixed(2)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{new Date(tx.createdAt).toLocaleDateString()}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2.5 py-1 text-xs font-medium rounded-full 
                                    ${tx.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                                    tx.status === 'rejected' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' : 
                                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                                    {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                                </span>
                            </td>
                            {isAdmin && (
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    {tx.status === 'pending' && (
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => handleAction(tx._id, 'approved')} className="text-green-600 hover:text-green-900 dark:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 p-1.5 rounded-full transition-colors">
                                                <Check size={18} />
                                            </button>
                                            <button onClick={() => handleAction(tx._id, 'rejected')} className="text-red-600 hover:text-red-900 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-1.5 rounded-full transition-colors">
                                                <X size={18} />
                                            </button>
                                        </div>
                                    )}
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TransactionTable;
