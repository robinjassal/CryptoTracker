import { Chart } from "react-google-charts";

function CoinChart({ historicalData, currency }) {
    if (!historicalData?.prices) return null;

    const chartData = [
        ["Time", `Price (${currency.name.toUpperCase()})`],
        ...historicalData.prices.map(([timestamp, price]) => [
            new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            price,
        ]),
    ];

    const options = {
        title: `Last 24h Price Chart`,
        titleTextStyle: { color: "#fff", fontSize: 16 },
        legend: { position: "bottom", textStyle: { color: "#fff" } },
        hAxis: {
            textStyle: { color: "#ccc" },
            titleTextStyle: { color: "#ccc" },
        },
        vAxis: {
            textStyle: { color: "#ccc" },
            gridlines: { color: "#333" },
        },
        backgroundColor: "transparent",
        colors: ["#4da3ff"],
        curveType: "function",
        chartArea: { width: "85%", height: "70%" },
    };

    return (
        <div className="coin-chart">
            <Chart
                chartType="LineChart"
                data={chartData}
                options={options}
                width="100%"
                height="400px"
                loader={<div className="chart-loader">Loading Chart...</div>}
            />
        </div>
    );
}

export default CoinChart;
