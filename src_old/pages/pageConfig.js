// Table pages. Each endpoint should return a JSON array of objects keyed like `columns`.
const page = (path, title, group, about, columns, empty) => ({
  path, title, group, about, columns, empty, endpoint: `/api/${path}/`,
})

export const pages = [
  page('universe', 'Stock universe', 'Research', 'NSE instruments that pass the eligibility filters.',
    ['symbol', 'isin', 'sector', 'close', 'volume'], 'Import an authorised data file to list instruments.'),
  page('signals', 'Signals', 'Research', 'Signals generated after market close. No trade is a valid result.',
    ['symbol', 'signal', 'bullish', 'bearish', 'sideways', 'entry', 'target', 'stop'], 'Signals appear once the engine has run on stored data.'),
  page('trends', 'Market trends', 'Research', 'Trend strength across the market and sectors.',
    ['sector', 'trend', 'momentum', 'volatility'], 'Trends need stored price history.'),
  page('indicators', 'Indicators', 'Research', 'Latest technical readings per stock.',
    ['symbol', 'rsi', 'macd', 'atr', 'relative_volume'], 'Indicators are calculated in Phase 5.'),
  page('risk', 'Risk analysis', 'Testing', 'Position size, risk and reward, and warnings.',
    ['symbol', 'quantity', 'risk_amount', 'reward_ratio', 'warning'], 'The risk engine arrives in Phase 9.'),
  page('backtests', 'Backtests', 'Testing', 'Results after costs and slippage. Past results do not guarantee future ones.',
    ['run', 'trades', 'win_rate', 'total_return', 'max_drawdown', 'profit_factor'], 'No backtest has been run.'),
  page('paper', 'Paper portfolio', 'Testing', 'Virtual trades only. No real money and no live orders.',
    ['symbol', 'entry', 'exit', 'status', 'pnl'], 'No virtual trades yet.'),
  page('accuracy', 'Prediction accuracy', 'Testing', 'Predicted outcomes compared with what happened.',
    ['horizon', 'predictions', 'correct', 'calibration_error'], 'Accuracy appears after predictions reach their horizon.'),
  page('data', 'Data management', 'System', 'Imports, validation results and data sources.',
    ['file', 'source', 'rows', 'rejected', 'imported_at'], 'No files imported.'),
  page('broker', 'Broker connection', 'System', 'Dhan status. Credentials stay on the server.',
    ['setting', 'status'], 'Dhan is added in Phase 12.'),
  page('health', 'System health', 'System', 'Service status and recent log entries.',
    ['time', 'level', 'message'], 'No log entries received.'),
]
