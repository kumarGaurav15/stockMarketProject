import React, { useState, useEffect } from 'react';
import StockCard from '../components/stock/StockCard';
import api from '../services/api';

const POPULAR_STOCKS = ['AAPL', 'TSLA', 'MSFT', 'AMZN', 'GOOGL', 'NVDA'];

const DashboardPage = () => {
    const [stocks, setStocks] = useState([]);
    const [watchlist, setWatchlist] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            const watchRes = await api.get('/watchlist');
            const userWatchlist = watchRes.data;
            setWatchlist(userWatchlist);

            const displaySymbols = Array.from(new Set([...POPULAR_STOCKS, ...userWatchlist]));
            
            const quotes = await Promise.all(
                displaySymbols.map(async (symbol) => {
                    try {
                        const res = await api.get(`/stock/${symbol}`);
                        return res.data;
                    } catch (e) {
                        return null;
                    }
                })
            );

            setStocks(quotes.filter(q => q !== null));
        } catch (error) {
            console.error("Dashboard fetch error", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading && stocks.length === 0) {
        return <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primaryHighlight"></div></div>;
    }

    return (
        <div className="animate-fade-in transition-opacity duration-300">
            <div className="flex justify-between items-center mb-10 gap-4 mt-6">
                <h1 className="text-3xl font-bold dark:text-white">Market Overview</h1>
            </div>

            <div className="mb-10">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 dark:text-gray-200">
                    <span className="w-2 h-6 bg-primaryHighlight rounded mr-1"></span>
                    Trending & Watchlist
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stocks.map(stock => (
                        <StockCard 
                            key={stock.symbol} 
                            stock={stock} 
                            inWatchlist={watchlist.includes(stock.symbol)}
                            onWatchlistChange={fetchInitialData}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
