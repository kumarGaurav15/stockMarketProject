import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import { BookmarkPlus, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';

const StockCard = ({ stock, onWatchlistChange, inWatchlist }) => {
    const { fetchWatchlistCount } = useContext(AuthContext);

    const handleAddToWatchlist = async (e) => {
        e.preventDefault();
        try {
            await api.post('/watchlist', { symbol: stock.symbol });
            fetchWatchlistCount();
            if(onWatchlistChange) onWatchlistChange();
        } catch (error) {
            console.error('Error adding to watchlist', error);
        }
    };

    const handleRemoveFromWatchlist = async (e) => {
        e.preventDefault();
        try {
            await api.delete(`/watchlist/${stock.symbol}`);
            fetchWatchlistCount();
            if(onWatchlistChange) onWatchlistChange();
        } catch (error) {
            console.error('Error removing from watchlist', error);
        }
    };

    const isPositive = stock.changePercent >= 0;

    return (
        <Link to={`/stock/${stock.symbol}`} className="bg-white dark:bg-darkCard rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-800 p-5 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold dark:text-white">{stock.symbol}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Current Price</p>
                </div>
                <button 
                    onClick={inWatchlist ? handleRemoveFromWatchlist : handleAddToWatchlist}
                    className="text-gray-400 hover:text-primaryHighlight transition-colors"
                >
                    {inWatchlist ? <RefreshCw size={20} className="text-red-500 hover:text-red-600" /> : <BookmarkPlus size={20} />}
                </button>
            </div>
            
            <div className="flex justify-between items-end">
                <span className="text-2xl font-bold dark:text-white">
                    ${stock.price?.toFixed(2) || '---'}
                </span>
                <span className={`flex items-center gap-1 font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                    {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    {stock.changePercent?.toFixed(2) || '0'}%
                </span>
            </div>
        </Link>
    );
};

export default StockCard;
