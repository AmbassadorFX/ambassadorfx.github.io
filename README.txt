AUREUS MOBILE — ANDROID DASHBOARD STARTER
Build 0.1 — dashboard prototype only

WHAT THIS IS
- Installable web app (PWA) dashboard designed for Android.
- Local preview controls: Start Demo, Pause, Stop.
- Displays the agreed AUREUS strategy configuration.
- No broker connection, no market data feed, and no live order execution.
- It must not be treated as an operational trading bot.

ANDROID INSTALLATION
1. Extract this ZIP.
2. Upload the contents of this folder to an HTTPS static host (for example, a GitHub Pages site).
3. Open the hosted index.html address in Chrome on Android.
4. In Chrome, open the three-dot menu and choose "Install app" or "Add to Home screen".
5. Launch AUREUS from the home screen.

IMPORTANT TECHNICAL LIMITATION
XM's MT5 Android app does not run Expert Advisors. Public retail XM API access for direct Android execution has not been verified. The next stage is to verify a supported broker execution path, then add authenticated connectivity. Do not enter XM passwords or API secrets into this prototype.

CURRENT CONFIGURATION
- XAUUSD
- H1/M15 trend filter
- M5 entry
- EMA 20/50 pullback + RSI/candle momentum
- 2% intended risk per trade (subject to minimum-lot risk check)
- Maximum one position
- No martingale or grid
- Pause after 3 consecutive losses
- Daily loss limit 6%
- Break-even at 1R; trailing after 1.5R

For a $10 account, 2% risk is $0.20. If broker minimum volume would risk more than $0.20, the future execution engine must skip the trade.
