export const ELEVATE_ITEMS = [
  {
    id: "journal",
    label: "Auto Journaling",
    title: "Automatic Trade Journaling",
    desc: "Every futures trade is captured the moment it closes — entry, exit, leverage, fees, and net PnL logged without you lifting a finger. Filter by ticker, session, or strategy and replay any trade in full detail.",
    features: [
      "Captures all order types: market, limit, TP/SL",
      "Fees & funding rates factored into true net PnL",
      "Importable CSV + PDF report backup",
    ],
  },
  {
    id: "signals",
    label: "AI Signals",
    title: "AI-Powered Entry & Exit Signals",
    desc: "Our model combines funding rate anomalies, open interest shifts, and liquidation cluster data to surface high-probability setups before they play out on the chart.",
    features: [
      "Confidence score with every signal",
      "Long & short setups with TP / SL zones",
      "Backtested signal accuracy shown per asset",
    ],
  },
  {
    id: "risk",
    label: "Risk Engine",
    title: "Real-Time Risk Engine",
    desc: "Monitor portfolio heat, max drawdown, and correlated exposure across all open positions simultaneously. Get alerted before a losing streak turns account-threatening.",
    features: [
      "Dynamic position sizing calculator",
      "Drawdown protection alerts via Telegram",
      "Correlation matrix across all open futures",
    ],
  },
  {
    id: "analytics",
    label: "Performance Analytics",
    title: "Deep Performance Analytics",
    desc: "Know your edge precisely: win rate by session, average RRR by setup type, best-performing leverage levels, and time-of-day profitability heatmaps.",
    features: [
      "Heatmaps by hour, day, and market session",
      "Breakdown by long vs short & leverage bracket",
      "Sharpe ratio, expectancy & profit factor",
    ],
  },
  {
    id: "alerts",
    label: "Smart Alerts",
    title: "Smart Futures Alerts",
    desc: "Set triggers on funding rate thresholds, liquidation proximity, open interest spikes, or whale wallet movements. Delivered to Telegram, Discord, email, or custom webhook.",
    features: [
      "Funding rate & OI spike notifications",
      "Liquidation heatmap proximity alerts",
      "Custom webhook for any automation stack",
    ],
  },
]