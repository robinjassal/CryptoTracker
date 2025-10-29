import React, { useContext, useEffect, useState } from 'react'
import "./home.css"
import { CoinContext } from '../../context/CoinContext'
import { Link } from 'react-router-dom'

function Home() {
    const { allCoin, currency } = useContext(CoinContext)
    console.log(currency);
    const [displayCoin, setDisplayCoin] = useState([])
    const [input, setInput] = useState("")
    const SearchCoin = (e) => {
        setInput(e.target.value)
        if (e.target.value === "") {

            setDisplayCoin(allCoin.slice(0, 10))
        }
    }

    useEffect(() => {
        setDisplayCoin(allCoin.slice(0, 10))
    }, [allCoin])

    function onSubmit(e) {
        e.preventDefault();
        const topTen = allCoin.slice(0, 10);
        const filtered = topTen.filter((item) =>
            item.name.toLowerCase().includes(input.toLowerCase())
        )
        setDisplayCoin(filtered);
    }
    return (
        <div className='home'>
            <div className="hero">
                <h1>Crypto Tracker</h1>
                <p>Welcome to this Crypto tracker platform.</p>
                <form onSubmit={onSubmit}>
                    <input type="text" placeholder='Search Crypto..' onChange={SearchCoin} required value={input} />
                    <button type='submit'>Explore</button>
                </form>
            </div>
            <div className='crypto-table'>
                <div className="table-layout">
                    <p>#</p>
                    <p>Coin Name</p>
                    <p>Symbol</p>
                    <p>Current Price (USD)</p>
                    <p className='market-cap'>Market Cap</p>
                    <p>24h % Change</p>
                    <p>Last Updated </p>
                </div>
                {displayCoin?.slice(0, 10)?.map((coin, index) => (
                    <Link to={`/coin/${coin?.id}`} className="table-layout " key={coin?.id}>
                        <p>{coin?.market_cap_rank}</p>
                        <p className="coin-name">
                            <img
                                src={coin?.image.replace(/<|>/g, "")} // remove angle brackets
                                alt={coin?.name}
                                width="24"
                                height="24"
                                style={{ marginRight: "8px", verticalAlign: "middle" }}
                            />
                            {coin?.name}
                        </p>
                        <p>{coin?.symbol.toUpperCase()}</p>
                        <p>{currency?.symbol}{coin?.current_price.toLocaleString()}</p>
                        <p className="market-cap">{currency.symbol}{coin?.market_cap.toLocaleString()}</p>
                        <p
                            style={{
                                color: coin.price_change_percentage_24h >= 0 ? "limegreen" : "red", textAlign: "center"
                            }}
                        >
                            {coin?.price_change_percentage_24h.toFixed(2)}%
                        </p>
                        <p>{new Date(coin?.last_updated).toLocaleString()}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Home