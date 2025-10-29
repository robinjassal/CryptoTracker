import React, { useContext, useEffect, useState } from "react";
import "./coin.css";
import { useParams } from "react-router-dom";
import { CoinContext } from "../../context/CoinContext";
import CoinChart from "../../components/CoinChart";

function Coin() {
    const { currency } = useContext(CoinContext);
    const { coinId } = useParams();
    const [coinData, setCoinData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [historicalData, setHistoricalData] = useState()
    const fetchHistoricalData = async () => {
        const url = `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=1`;
        const options = { method: 'GET', headers: { 'x-cg-demo-api-key': 'CG-or9K9oyfF4ALTJe5SszpbUby' }, body: undefined };

        try {
            const response = await fetch(url, options);
            const data = await response.json();
            setHistoricalData(data);
        } catch (error) {
            console.error(error);
        }
    }

    const fetchCoinData = async () => {
        setLoading(true);
        try {
            const response = await fetch(
                `https://api.coingecko.com/api/v3/coins/${coinId}`,
                {
                    headers: { "x-cg-demo-api-key": "CG-or9K9oyfF4ALTJe5SszpbUby" },
                }
            );
            const data = await response.json();
            setCoinData(data);
        } catch (error) {
            console.error("Error fetching coin data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCoinData();
        fetchHistoricalData()
        // eslint-disable-next-line
    }, [coinId, currency]);

    if (loading)
        return (
            <div className="coin-loader">
                <div className="spinner"></div>
                <p>Loading {coinId} data...</p>
            </div>
        );

    if (!coinData) return <div className="error">No data available.</div>;

    return (
        <div className="coin-container">
            {/* Header Section */}
            <div className="coin-header">
                <img
                    src={coinData?.image?.large}
                    alt={coinData?.name}
                    className="coin-logo"
                />
                <div>
                    <h1>{coinData?.name}</h1>
                    <p className="coin-symbol">{coinData?.symbol?.toUpperCase()}</p>
                    <p className="coin-rank">Rank #{coinData?.market_cap_rank}</p>
                </div>
            </div>

            {/* Market Stats */}
            <div className="coin-stats">
                <div>
                    <h4>Market Cap</h4>
                    <p>
                        {currency.symbol}
                        {coinData?.market_data?.market_cap?.[currency.name].toLocaleString()}
                    </p>
                </div>
                <div>
                    <h4>Current Price</h4>
                    <p>
                        {currency.symbol}
                        {coinData?.market_data?.current_price?.[currency.name].toLocaleString()}
                    </p>
                </div>
                <div>
                    <h4>24h Change</h4>
                    <p
                        className={
                            coinData?.market_data?.price_change_percentage_24h >= 0
                                ? "positive"
                                : "negative"
                        }
                    >
                        {coinData?.market_data?.price_change_percentage_24h.toFixed(2)}%
                    </p>
                </div>
                <div>
                    <h4>Genesis Date</h4>
                    <p>{coinData?.genesis_date || "N/A"}</p>
                </div>
            </div>
            <CoinChart historicalData={historicalData} currency={currency} />
            {/* Description */}
            <div className="coin-description">
                <h3>About {coinData?.name}</h3>
                <p> {coinData?.description?.en?.split(". ").slice(0, 3).join(". ")} </p>
            </div>

            {/* Links */}
            <div className="coin-links">
                <h3>Useful Links</h3>
                <ul>
                    {coinData?.links?.homepage?.[0] && (
                        <li>
                            <a href={coinData.links.homepage[0]} target="_blank" rel="noreferrer">
                                🌐 Official Website
                            </a>
                        </li>
                    )}
                    {coinData?.links?.whitepaper && (
                        <li>
                            <a href={coinData.links.whitepaper} target="_blank" rel="noreferrer">
                                📄 Whitepaper
                            </a>
                        </li>
                    )}
                    {coinData?.links?.subreddit_url && (
                        <li>
                            <a href={coinData.links.subreddit_url} target="_blank" rel="noreferrer">
                                💬 Reddit
                            </a>
                        </li>
                    )}
                    {coinData?.links?.repos_url?.github?.length > 0 && (
                        <li>
                            <a href={coinData.links.repos_url.github[0]} target="_blank" rel="noreferrer">
                                💻 GitHub
                            </a>
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
}

export default Coin;
