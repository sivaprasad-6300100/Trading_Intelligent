// One entry per screen. "columns" are the table headings each screen will use.
export const pages = [
  { id: "overview", title: "Overview" },
  { id: "universe", title: "NSE stock universe", columns: ["Symbol", "ISIN", "Series", "Eligible"], empty: "Import an instrument list to see stocks." },
  { id: "analysis", title: "Stock analysis", columns: ["Date", "Open", "High", "Low", "Close", "Volume"], empty: "Import daily price data to analyse a stock." },
  { id: "signals", title: "Prediction signals", columns: ["Symbol", "Signal", "Bullish", "Bearish", "Sideways", "Entry", "Target", "Stop-loss"], empty: "Signals appear after the intelligence engine is built." },
  { id: "trends", title: "Market trends", columns: ["Index or sector", "Trend", "Volatility"], empty: "Needs authorised index and sector data." },
  { id: "indicators", title: "Technical indicators", columns: ["Symbol", "RSI", "MACD", "ATR", "Relative volume"], empty: "Indicators appear after price data is processed." },
  { id: "risk", title: "Risk analysis", columns: ["Symbol", "Risk/reward", "Position size", "Warnings"], empty: "Needs signals and your risk settings." },
  { id: "backtests", title: "Backtesting reports", columns: ["Run", "Horizon", "Trades", "Win rate", "Max drawdown", "Return after costs"], empty: "No backtests have been run." },
  { id: "paper", title: "Paper trading portfolio", columns: ["Symbol", "Quantity", "Entry", "Exit", "Profit or loss", "Status"], empty: "No virtual trades yet." },
  { id: "accuracy", title: "Prediction accuracy", columns: ["Date", "Symbol", "Predicted", "Actual"], empty: "Accuracy appears once predictions have outcomes." },
  { id: "data", title: "Data management", columns: ["File", "Imported at", "Rows", "Errors"], empty: "CSV import arrives in Phase 3." },
  { id: "broker", title: "Broker connection", columns: ["Broker", "Status", "Last checked"], empty: "Dhan arrives in Phase 12. Keys stay in the backend, never in the browser." },
  { id: "health", title: "System health and logs", columns: ["Time", "Level", "Message"], empty: "No log feed is connected yet." },
];
