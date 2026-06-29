const API_KEY = "CG-Z1h2WuvGigtpPrykYNKRCgDY";

let chart;

// Press Enter to search
document.getElementById("coin").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getCoin();
    }
});

async function getCoin() {

    const coin = document.getElementById("coin").value.toLowerCase().trim();

    if (coin === "") {
        alert("Please enter a coin name.");
        return;
    }

    document.getElementById("status").textContent = "Loading...";

    try {

        const response = await fetch(
            `https://api.coingecko.com/api/v3/coins/${coin}`,
            {
                headers: {
                    "x-cg-demo-api-key": API_KEY
                }
            }
        );

        if (!response.ok) {
            throw new Error("Coin not found");
        }

        const data = await response.json();

        document.title = data.name + " Dashboard";

        document.getElementById("image").src = data.image.small;
        document.getElementById("name").textContent = data.name;
        document.getElementById("price").textContent =
            "$" + data.market_data.current_price.usd;

        const change = data.market_data.price_change_percentage_24h;

        document.getElementById("change").textContent =
            change.toFixed(2) + "%";

        document.getElementById("change").style.color =
            change >= 0 ? "green" : "red";

        document.getElementById("marketcap").textContent =
            "$" + data.market_data.market_cap.usd.toLocaleString();

        document.getElementById("volume").textContent =
            "$" + data.market_data.total_volume.usd.toLocaleString();

        document.getElementById("status").textContent = "";

        drawGraph(coin);

    } catch (error) {

        document.getElementById("status").textContent = "";
        alert("Coin not found.");

    }
}

async function drawGraph(coin) {

    const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=7`,
        {
            headers: {
                "x-cg-demo-api-key": API_KEY
            }
        }
    );

    const data = await response.json();

    const labels = [];
    const prices = [];

    data.prices.forEach((item, index) => {
        labels.push(index + 1);
        prices.push(item[1]);
    });

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(document.getElementById("graph"), {

        type: "line",

        data: {
            labels: labels,
            datasets: [{
                label: "7 Day Price",
                data: prices,
                borderColor: "black",
                fill: false,
                tension: 0.2
            }]
        },

        options: {
            responsive: false
        }

    });
}