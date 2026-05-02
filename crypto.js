alert("the currency here willnot be updated over time ");
var x = document.getElementById("crypto1");
var y = document.getElementById("crypto2");
var i1 = document.getElementById("i1");
var result = document.getElementById("result");
var samp=document.getElementById("samp");
const button = document.getElementById("convert");
result.value = "0";
const rates = {
    bitcoin: { dollar: 66437, bitcoin: 1, bnb: 110, Ethereum: 20, hyperliquid: 10800, solana: 430, TRON: 540000, USDC: 60000, usdt: 70000 },
    dollar: { dollar: 1, bitcoin: 0.000015, bnb: 0.0017, Ethereum: 0.00028, hyperliquid: 0.12, solana: 0.008, TRON: 6.5, USDC: 1, usdt: 1 },
    bnb: { dollar: 550, bitcoin: 0.00846, bnb: 1, Ethereum: 0.1719, hyperliquid: 91.6, solana: 3.66, TRON: 4583, USDC: 550, usdt: 550 },
    Ethereum: { dollar: 3200, bitcoin: 0.0492, bnb: 5.82, Ethereum: 1, hyperliquid: 533, solana: 21.33, TRON: 26666, USDC: 3200, usdt: 3200 },
    hyperliquid: { dollar: 6, bitcoin: 0.0000923, bnb: 0.0109, Ethereum: 0.001875, hyperliquid: 1, solana: 0.04, TRON: 50, USDC: 6, usdt: 6 },
    solana: { dollar: 150, bitcoin: 0.00231, bnb: 0.2727, Ethereum: 0.0469, hyperliquid: 25, solana: 1, TRON: 1250, USDC: 150, usdt: 150 },
    TRON: { dollar: 0.12, bitcoin: 0.000001846, bnb: 0.000218, Ethereum: 0.0000375, hyperliquid: 0.02, solana: 0.0008, TRON: 1, USDC: 0.12, usdt: 0.12 },
    USDC: { dollar: 1, bitcoin: 0.00001538, bnb: 0.001818, Ethereum: 0.0003125, hyperliquid: 0.1667, solana: 0.006667, TRON: 8.333, USDC: 1, usdt: 1 },
    usdt: { dollar: 1, bitcoin: 0.00001538, bnb: 0.001818, Ethereum: 0.0003125, hyperliquid: 0.1667, solana: 0.006667, TRON: 8.333, USDC: 1, usdt: 1 }
};
button.addEventListener("click", function () {
    const from = x.value;
    const to = y.value;
    const amount = parseFloat(i1.value);
    if (!isNaN(amount)) {
        result.value = (rates[from][to] * amount).toFixed(9); // optional rounding
    } else {
        result.value = "0";
    }
}
);
var left = document.getElementById("left");
var right = document.getElementById("right");

x.addEventListener("change", function () {
    if (x.value == "bitcoin") {
        left.innerHTML = "<img src='bitcoin7.png' width='250'>";
    }
    else if (x.value == "dollar") {
        left.innerHTML = "<img src='dollar2.png' width='250'>";
    }
    else if (x.value == "bnb") {
        left.innerHTML = "<img src='bnb.png' alt='bitcoin' width='250px' height='250px'  > ";
    }
    else if (x.value == "Ethereum") {
        left.innerHTML = "<img src='Ethereum.png' alt='Ethereum' width='250px' height='250px'  > ";
    }
    else if (x.value == "hyperliquid") {
        left.innerHTML = "<img src='Hyperliquid2.png' alt='hyperliquid' width='250px' height='250px'  > ";
    }
    else if (x.value == "solana") {
        left.innerHTML = "<img src='Solana2.png' alt='solana' width='200px' height='200px'  > ";
    }
    else if (x.value == "TRON") {
        left.innerHTML = "<img src='TRON.png' alt='TRON' width='250px' height='250px'  > ";
    }
    else if (x.value == "USDC") {
        left.innerHTML = "<img src='USDC2.png' alt='USDC' width='250px' height='250px'  > ";
    }
    else if (x.value == "usdt") {
        left.innerHTML = "<img src='usdt.png' alt='usdt' width='250px' height='250px'  > ";
    }
});
if (y.value == "Dollar") {
    right.innerHTML = "<img src='dollar2.png' alt='dollar' width='250px' height='250px'  > ";
}
y.addEventListener("change", function () {
    if (y.value == "bitcoin") {
        right.innerHTML = "<img src='bitcoin7.png' width='250'>";
                samp.innerHTML="BTC";
    }
    else if (y.value == "dollar") {
        right.innerHTML = "<img src='dollar2.png' width='250'>";
        samp.innerHTML="USD";
    }
    else if (y.value == "bnb") {
        right.innerHTML = "<img src='bnb.png' alt='bitcoin' width='250px' height='250px'  > ";
                samp.innerHTML="BNB";
    }
    else if (y.value == "Ethereum") {
        right.innerHTML = "<img src='Ethereum.png' alt='Ethereum' width='250px' height='250px'  > ";
                samp.innerHTML="ETH";
    }
    else if (y.value == "hyperliquid") {
        right.innerHTML = "<img src='Hyperliquid2.png' alt='hyperliquid' width='250px' height='250px'  > ";
                samp.innerHTML="HYPE";
    }
    else if (y.value == "solana") {
        right.innerHTML = "<img src='Solana2.png' alt='solana' width='200px' height='200px'  > ";
                samp.innerHTML="SOL";
    }
    else if (y.value == "TRON") {
        right.innerHTML = "<img src='TRON.png' alt='TRON' width='250px' height='250px'  > ";
                samp.innerHTML="TRX";
    }
    else if (y.value == "USDC") {
        right.innerHTML = "<img src='USDC2.png' alt='USDC' width='250px' height='250px'  > ";
                samp.innerHTML="USDC";
    }
    else if (y.value == "usdt") {
        right.innerHTML = "<img src='usdt.png' alt='usdt' width='250px' height='250px'  > ";
                samp.innerHTML="USDT";
    }
});