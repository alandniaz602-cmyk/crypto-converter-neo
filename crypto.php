<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Crypto converter</title>
    <link rel="stylesheet" href="crypto.css">
</head>
<body>
    <div class="head">
        <p>Crypto Converter</p>
    </div>
    <div id="left">
    </div>
    <div class="main">
        <p>start your conversion here</p>
        <hr>
        <label>convert:</label>
        <select name="crypto1" id="crypto1">
            <option value="bitcoin">Bitcoin</option>
            <option value="dollar">Dollar</option>
            <option value="bnb">BNB</option>
            <option value="Ethereum">Ethereum</option>
            <option value="hyperliquid">Hyperliquid</option>
            <option value="solana">Solana</option>
            <option value="TRON">TRON</option>
            <option value="USDC">USDC</option>
            <option value="usdt">USDT</option>
        </select>
        <label>to:</label>
        <select name="crypto2" id="crypto2">
            <option value="bitcoin">Bitcoin</option>
            <option value="dollar">Dollar</option>
            <option value="bnb">BNB</option>
            <option value="Ethereum">Ethereum</option>
            <option value="hyperliquid">Hyperliquid</option>
            <option value="solana">Solana</option>
            <option value="TRON">TRON</option>
            <option value="USDC">USDC</option>
            <option value="usdt">USDT</option>
        </select>
        <br>
        <br>
        <input type="number" placeholder="enter the amount" id="i1">
        <br>
        <br>
        <button id="convert">Convert</button>
        <br>
        <br>
        <input type="number" id="result" readonly><samp id="samp"></samp>
        <br>
        <br>
    </div>
    <div id="right">
    </div>
    <div class="money">
        <a href="https://tether.to/en/">
            <div class="U">USDT
                <img src="usdt.png" alt="USDT" width="60px" height="60px">
            </div>
        </a>
        <a href="https://www.bnbchain.org/en">
            <div class="U">BNB
                <img src="bnb.png" alt="BNB" width="60px" height="60px">
            </div>
        </a>
        <a href="https://bitcoin.org/en/">
            <div class="U">BTC
                <img src="bitcoin7.png" alt="USDT" width="60px" height="60px">
            </div>
        </a>
        <a href="https://coinmarketcap.com/currencies/usd-coin/">
            <div class="U">USDC
                <img src="USDC2.png" alt="USDT" width="60px" height="60px">
            </div>
        </a>
        <a href="https://solana.com/">
            <div class="U">SOL
                <img src="Solana2.png" alt="solana" width="60px" height="60px">
            </div>
        </a>
        <a href="https://tron.network/">
            <div class="U">TRX
                <img src="TRON.png" alt="USDT" width="60px" height="60px">
            </div>
        </a>
        <a href="https://ethereum.org/">
            <div class="U">
                ETH
                <img src="ethereum.png" alt="USDT" width="60px" height="60px">
            </div>
        </a>
        <a href="https://app.hyperliquid.xyz/trade">
            <div class="U">HYPE
                <img src="Hyperliquid2.png" alt="USDT" width="60px" height="60px">
            </div>
        </a>
    </div>
    <script src="crypto.js"></script>
</body>
</html>