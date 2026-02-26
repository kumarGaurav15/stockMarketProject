import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import ChartComponent from '../components/stock/ChartComponent';
import { AuthContext } from '../context/AuthContext';
import { AlertCircle, ShoppingCart, DollarSign } from 'lucide-react';

const StockDetailsPage = () => {
    const { symbol } = useParams();
    const { fetchWatchlistCount } = useContext(AuthContext);
    
    const [quote, setQuote] = useState(null);
    const [history, setHistory] = useState([]);
    const [timeRange, setTimeRange] = useState('1mo');
    const [loading, setLoading] = useState(true);
    
    const [buyQuantity, setBuyQuantity] = useState(1);
    const [sellQuantity, setSellQuantity] = useState(1);
    const [tradeMessage, setTradeMessage] = useState(null);

    useEffect(() => {
        fetchQuote();
    }, [symbol]);

    useEffect(() => {
        fetchHistory();
    }, [symbol, timeRange]);

    const fetchQuote = async () => {
        try {
            const res = await api.get(`/stock/${symbol}`);
            setQuote(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchHistory = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/stock/${symbol}/history?period=${timeRange}`);
            setHistory(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleBuy = async (e) => {
        e.preventDefault();
        setTradeMessage(null);
        try {
            await api.post('/transactions/buy', { symbol, quantity: buyQuantity, price: quote.price });
            setTradeMessage({ type: 'success', text: `Buy request for ${buyQuantity} ${symbol} submitted!` });
        } catch (error) {
            setTradeMessage({ type: 'error', text: error.response?.data?.message || 'Error submitting buy request' });
        }
    };

    const handleSell = async (e) => {
        e.preventDefault();
        setTradeMessage(null);
        try {
            await api.post('/transactions/sell', { symbol, quantity: sellQuantity, price: quote.price });
            setTradeMessage({ type: 'success', text: `Sell request for ${sellQuantity} ${symbol} submitted!` });
        } catch (error) {
            setTradeMessage({ type: 'error', text: error.response?.data?.message || 'Error submitting sell request' });
        }
    };

    if (!quote) {
        return <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primaryHighlight"></div></div>;
    }

    return (
        <div className="max-w-7xl mx-auto pb-10">
            <div className="flex flex-col lg:flex-row gap-8 mt-6">
                
                <div className="lg:w-2/3">
                    <div className="bg-white dark:bg-darkCard p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="flex justify-between items-end mb-6">
                            <div>
                                <h1 className="text-4xl font-extrabold dark:text-white mb-2">{symbol}</h1>
                                <p className="text-gray-500 dark:text-gray-400">Current Quote</p>
                            </div>
                            <div className="text-right">
                                <h2 className="text-3xl font-bold dark:text-white">${quote.price?.toFixed(2)}</h2>
                                <p className={`font-medium ${quote.changePercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                    {quote.changePercent >= 0 ? '+' : ''}{quote.changePercent?.toFixed(2)}%
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            <div className="bg-gray-50 dark:bg-[#2A2A2A] p-4 rounded-xl">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Previous Close</p>
                                <p className="text-lg font-semibold dark:text-white">${quote.previousClose?.toFixed(2) || 'N/A'}</p>
                            </div>
                            <div className="bg-gray-50 dark:bg-[#2A2A2A] p-4 rounded-xl">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Day High</p>
                                <p className="text-lg font-semibold dark:text-white">${quote.high?.toFixed(2) || 'N/A'}</p>
                            </div>
                            <div className="bg-gray-50 dark:bg-[#2A2A2A] p-4 rounded-xl">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Day Low</p>
                                <p className="text-lg font-semibold dark:text-white">${quote.low?.toFixed(2) || 'N/A'}</p>
                            </div>
                        </div>

                        <div className="flex gap-2 mb-4">
                            <button onClick={() => setTimeRange('7d')} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${timeRange === '7d' ? 'bg-primaryHighlight text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'}`}>7D</button>
                            <button onClick={() => setTimeRange('1mo')} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${timeRange === '1mo' ? 'bg-primaryHighlight text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'}`}>1M</button>
                        </div>
                        
                        {loading ? (
                            <div className="h-80 flex items-center justify-center"><div className="animate-pulse w-full h-full bg-gray-100 dark:bg-gray-800 rounded-lg"></div></div>
                        ) : (
                            <ChartComponent data={history} />
                        )}
                    </div>
                </div>

                <div className="lg:w-1/3">
                    <div className="bg-white dark:bg-darkCard p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 sticky top-24">
                        <h3 className="text-xl font-bold dark:text-white mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">Trade {symbol}</h3>
                        
                        {tradeMessage && (
                            <div className={`mb-6 px-4 py-3 rounded-lg flex items-start gap-2 text-sm ${tradeMessage.type === 'success' ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800' : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800'}`}>
                                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                                <p>{tradeMessage.text}</p>
                            </div>
                        )}

                        <div className="space-y-8">
                            <form onSubmit={handleBuy}>
                                <div className="flex items-center gap-3 mb-3">
                                    <ShoppingCart size={20} className="text-green-500" />
                                    <h4 className="font-semibold dark:text-white">Buy Position</h4>
                                </div>
                                <div className="flex gap-3 mb-4">
                                    <input 
                                        type="number" 
                                        min="1" 
                                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#2A2A2A] border border-gray-300 dark:border-gray-700 rounded-md focus:ring-green-500 focus:border-green-500 dark:text-white"
                                        value={buyQuantity}
                                        onChange={(e) => setBuyQuantity(e.target.value)}
                                    />
                                    <div className="bg-gray-100 dark:bg-gray-800 px-4 flex justify-center items-center rounded-md font-medium dark:text-gray-300 shrink-0">
                                        Total: ${(buyQuantity * quote.price).toFixed(2)}
                                    </div>
                                </div>
                                <button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 rounded-md transition-colors">Submit Buy Request</button>
                            </form>

                            <div className="h-px bg-gray-100 dark:bg-gray-800"></div>

                            <form onSubmit={handleSell}>
                                <div className="flex items-center gap-3 mb-3">
                                    <DollarSign size={20} className="text-red-500" />
                                    <h4 className="font-semibold dark:text-white">Sell Position</h4>
                                </div>
                                <div className="flex gap-3 mb-4">
                                    <input 
                                        type="number" 
                                        min="1" 
                                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#2A2A2A] border border-gray-300 dark:border-gray-700 rounded-md focus:ring-red-500 focus:border-red-500 dark:text-white"
                                        value={sellQuantity}
                                        onChange={(e) => setSellQuantity(e.target.value)}
                                    />
                                    <div className="bg-gray-100 dark:bg-gray-800 px-4 flex justify-center items-center rounded-md font-medium dark:text-gray-300 shrink-0">
                                        Total: ${(sellQuantity * quote.price).toFixed(2)}
                                    </div>
                                </div>
                                <button type="submit" className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 rounded-md transition-colors">Submit Sell Request</button>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default StockDetailsPage;
