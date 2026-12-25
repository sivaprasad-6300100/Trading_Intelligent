import { useState } from "react";
import DataTable from "../components/DataTable.jsx";
import { sendPaper } from "../services/paper.js";

export default function Risk() {
  const [symbol, setSymbol] = useState("");
  const [stop, setStop] = useState("");
  const [plan, setPlan] = useState(null);
  const [message, setMessage] = useState("");

  const run = (action) =>
    sendPaper({ action, symbol, stop })
      .then((p) => {
        setPlan(p);
        setMessage(action === "buy" ? `Bought ${p.quantity} ${p.symbol} on paper.` : "");
      })
      .catch((e) => setMessage(e.message));

  const edit = (set) => (e) => {
    set(e.target.value);
    setPlan(null);
    setMessage("");
  };

  return (
    <>
      <p>
        <label>Symbol <input value={symbol} onChange={edit(setSymbol)} /></label>{" "}
        <label>Stop-loss <input type="number" value={stop} onChange={edit(setStop)} placeholder="Auto (2 x ATR)" /></label>{" "}
        <button onClick={() => run("plan")}>Check size</button>{" "}
        {plan && <button onClick={() => run("buy")}>Buy on paper</button>}
      </p>
      <p role="status">{message}</p>
      <DataTable
        columns={["Symbol", "Date", "Entry", "Stop-loss", "Target", "Quantity", "Cost", "Planned loss"]}
        rows={plan ? [{ Symbol: plan.symbol, Date: plan.date, Entry: plan.entry, "Stop-loss": plan.stop,
          Target: plan.target, Quantity: plan.quantity, Cost: plan.cost, "Planned loss": plan.max_loss }] : []}
        empty="Type a symbol and check the size."
      />
    </>
  );
}
