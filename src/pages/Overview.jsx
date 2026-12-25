import { useEffect, useState } from "react";
import DataTable from "../components/DataTable.jsx";
import { getJson } from "../services/api.js";

export default function Overview() {
  const [info, setInfo] = useState(null);
  const [signals, setSignals] = useState(null);
  const [paper, setPaper] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fail = () => setMessage("Some data didn't load. Check the Django server, then reload.");
    getJson("dashboard/").then(setInfo).catch(fail);
    getJson("signals/").then(setSignals).catch(fail);
    getJson("paper/").then(setPaper).catch(fail);
  }, []);

  const count = (name) => (signals ? signals.filter((s) => s.signal === name).length : "...");
  const rows = (signals ?? [])
    .filter((s) => s.signal === "Bullish" || s.signal === "Bearish")
    .slice(0, 15)
    .map((s) => ({ Symbol: s.symbol, Signal: s.signal, Close: s.close, Reason: s.reason }));

  return (
    <>
      <p role="status">{message}</p>
      {info && <p>{info.stocks} stocks, {info.days} trading days loaded, latest {info.latest ?? "none"}.
        {info.days < 50 && " Signals need at least 50 days."}</p>}
      <DataTable columns={["Bullish", "Bearish", "Sideways", "No Trade"]} rows={[{
        Bullish: count("Bullish"), Bearish: count("Bearish"),
        Sideways: count("Sideways"), "No Trade": count("No Trade") }]} />
      {paper && <p>Paper trading: {paper.trades.filter((t) => t.open).length} open trades, virtual cash ₹{paper.cash}.</p>}
      <h2>Bullish and Bearish stocks</h2>
      <DataTable columns={["Symbol", "Signal", "Close", "Reason"]} rows={rows}
        empty={signals ? "None right now." : "Loading..."} />
    </>
  );
}
