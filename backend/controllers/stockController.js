const axios = require('axios');

const FINNHUB_KEY = process.env.FINNHUB_API_KEY;

const getQuote = async (req, res) => {
    const { symbol } = req.params;
    try {
        const url = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_KEY}`;
        const { data } = await axios.get(url);

        if (!data || data.c === 0) {
            return res.status(404).json({ message: 'Stock not found' });
        }

        const changePercent = data.pc > 0 ? (((data.c - data.pc) / data.pc) * 100) : 0;

        res.json({
            symbol: symbol.toUpperCase(),
            price: data.c,
            high: data.h,
            low: data.l,
            previousClose: data.pc,
            changePercent: parseFloat(changePercent.toFixed(2))
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching quote', error: error.message });
    }
};

const getHistory = async (req, res) => {
    const { symbol } = req.params;
    const { period = '1mo' } = req.query;

    try {
        let now = Math.floor(Date.now() / 1000);
        let from;
        if (period === '7d') {
            from = now - 7 * 24 * 60 * 60;
        } else {
            from = now - 30 * 24 * 60 * 60;
        }

        const url = `https://finnhub.io/api/v1/stock/candle?symbol=${symbol}&resolution=D&from=${from}&to=${now}&token=${FINNHUB_KEY}`;
        const { data } = await axios.get(url);

        if (data.s === 'no_data') {
            return res.json([]);
        }

        const result = data.t.map((timestamp, i) => ({
            date: new Date(timestamp * 1000).toISOString(),
            open: data.o[i],
            high: data.h[i],
            low: data.l[i],
            close: data.c[i],
            volume: data.v[i]
        }));

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching history', error: error.message });
    }
};

module.exports = { getQuote, getHistory };
