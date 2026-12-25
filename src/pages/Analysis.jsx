import { useState } from "react";
import CandleChart from "../components/CandleChart.jsx";
import DataTable from "../components/DataTable.jsx";

export default function Analysis() {
  const [symbol, setSymbol] = useState("");
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("Type a symbol, for example RELIANCE.");

  const show = () => {
    setMessage("Loading...");
    fetch(`/api/history/?symbol=${encodeURIComponent(symbol)}`)
      .then((r) => r.json())
      .then((d) => {
        setData(d.error ? null : d);
        setMessage(d.error ?? d.note);
      })
      .catch(() => { setData(null); setMessage("Couldn't load data. Start the Django server."); });
  };

  const rows = (data?.rows ?? []).slice(-20).reverse().map((r) => ({
    Date: r.date, Open: r.open, High: r.high, Low: r.low, Close: r.close, Volume: r.volume,
  }));

  return (
    <>
      <p>
        <label>Symbol <input value={symbol} onChange={(e) => setSymbol(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && show()} /></label>{" "}
        <button onClick={show}>Show chart</button>
      </p>
      <p role="status">{message}</p>
      {data && <CandleChart symbol={data.symbol} rows={data.rows} />}
      {data && <DataTable columns={["Date", "Open", "High", "Low", "Close", "Volume"]} rows={rows} />}
    </>
  );
}
