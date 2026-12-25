import { useCallback, useEffect, useState } from "react";
import DataTable from "../components/DataTable.jsx";
import { getJson } from "../services/api.js";
import { sendPaper } from "../services/paper.js";

export default function Paper() {
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");

  const load = useCallback(() => {
    getJson("paper/").then(setData).catch(() => setMessage("Couldn't load trades. Start the Django server."));
  }, []);
  useEffect(load, [load]);

  const closeTrade = (id) =>
    sendPaper({ action: "close", id })
      .then((r) => { setMessage(r.message); load(); })
      .catch((e) => setMessage(e.message));

  const rows = (data?.trades ?? []).map((t) => ({
    Symbol: t.symbol, Quantity: t.quantity, Bought: t.date, Entry: t.entry, "Stop-loss": t.stop,
    Target: t.target, Exit: t.exit ?? "-", "Profit or loss": t.pnl, Status: t.status,
    Action: t.open ? <button onClick={() => closeTrade(t.id)}>Close</button> : "-",
  }));

  return (
    <>
      {data && <p>Virtual cash: ₹{data.cash} of ₹{data.capital}</p>}
      <p role="status">{message}</p>
      <DataTable
        columns={["Symbol", "Quantity", "Bought", "Entry", "Stop-loss", "Target", "Exit", "Profit or loss", "Status", "Action"]}
        rows={rows}
        empty="No virtual trades yet. Buy one from Risk analysis."
      />
    </>
  );
}
