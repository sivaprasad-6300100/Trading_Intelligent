import Broker from "./pages/Broker.jsx";
import Accuracy from "./pages/Accuracy.jsx";
import Analysis from "./pages/Analysis.jsx";
import Paper from "./pages/Paper.jsx";
import Risk from "./pages/Risk.jsx";
import { useEffect, useState } from "react";
import DataTable from "./components/DataTable.jsx";
import Layout from "./layouts/Layout.jsx";
import Overview from "./pages/Overview.jsx";
import { pages } from "./pages/pages.js";
import { getJson } from "./services/api.js";

// Screens that have a backend API. "row" turns API data into table columns.
const live = {
  backtests: {
    path: "backtests/",
    columns: ["Run", "Horizon", "Trades", "Win rate %", "Average after costs %", "Worst trade %"],
    row: (b) => ({ Run: b.run, Horizon: b.horizon, Trades: b.trades, "Win rate %": b.win ?? "-",
      "Average after costs %": b.average ?? "-", "Worst trade %": b.worst ?? "-" }),
    empty: "No backtest yet. Run run_backtest in the backend.",
  },
  accuracy: {
    path: "predictions/",
    columns: ["Date", "Symbol", "Signal", "Close", "After 5 days %", "Result"],
    row: (p) => ({ Date: p.date, Symbol: p.symbol, Signal: p.signal, Close: p.close,
      "After 5 days %": p.change ?? "-", Result: p.result }),
    empty: "Nothing saved yet. Run save_signals in the backend.",
  },
  signals: {
    path: "signals/",
    columns: ["Symbol", "Date", "Close", "Signal", "Reason"],
    row: (s) => ({ Symbol: s.symbol, Date: s.date, Close: s.close, Signal: s.signal, Reason: s.reason }),
    empty: "No prices yet. Import price files in the backend.",
  },
  indicators: {
    path: "indicators/",
    columns: ["Symbol", "Close", "Days", "SMA 20", "SMA 50", "RSI", "MACD", "Signal", "ATR", "Note"],
    row: (s) => ({ Symbol: s.symbol, Close: s.close, Days: s.days, "SMA 20": s.sma20 ?? "-",
      "SMA 50": s.sma50 ?? "-", RSI: s.rsi ?? "-", MACD: s.macd ?? "-",
      Signal: s.signal ?? "-", ATR: s.atr ?? "-", Note: s.note }),
    empty: "No prices yet. Import price files in the backend.",
  },
  universe: {
    path: "universe/",
    columns: ["Symbol", "ISIN", "Close", "Volume", "Sector"],
    row: (s) => ({ Symbol: s.symbol, ISIN: s.isin, Close: s.close, Volume: s.volume, Sector: s.sector }),
    empty: "No stocks yet. Import a price file in the backend.",
  },
  health: {
    path: "health/",
    columns: ["Time", "Level", "Message"],
    row: (h) => ({ Time: h.time, Level: h.level, Message: h.message }),
    empty: "No status received.",
  },
};

function LiveTable({ path, columns, row, empty }) {
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    getJson(path)
      .then((data) => {
        setRows(data.map(row));
        setMessage(empty);
      })
      .catch(() => setMessage("Couldn't load data. Start the Django server, then reload."));
  }, [path]);

  return <DataTable columns={columns} rows={rows} empty={message} />;
}

const readPage = () =>
  pages.find((p) => p.id === window.location.hash.slice(1)) ?? pages[0];

export default function App() {
  const [page, setPage] = useState(readPage);

  useEffect(() => {
    const onChange = () => setPage(readPage());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  let content = <DataTable columns={page.columns} empty={page.empty} />;
  if (page.id === "overview") content = <Overview />;
  else if (page.id === "risk") content = <Risk />;
  else if (page.id === "paper") content = <Paper />;
  else if (page.id === "analysis") content = <Analysis />;
  else if (page.id === "broker") content = <Broker />;
  else if (page.id === "accuracy") content = <><Accuracy /><LiveTable {...live.accuracy} /></>;
  else if (live[page.id]) content = <LiveTable key={page.id} {...live[page.id]} />;

  return (
    <Layout pages={pages} current={page.id}>
      <h1>{page.title}</h1>
      {content}
    </Layout>
  );
}