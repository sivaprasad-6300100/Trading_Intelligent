import { useEffect, useState } from "react";
import DataTable from "../components/DataTable.jsx";
import { getJson } from "../services/api.js";

export default function Broker() {
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("Checking Dhan...");

  useEffect(() => {
    getJson("broker/")
      .then((d) => { setData(d); setMessage(d.message); })
      .catch(() => setMessage("Couldn't load. Start the Django server, then reload."));
  }, []);

  const rows = (data?.holdings ?? []).map((h) => ({
    Symbol: h.symbol, Quantity: h.quantity, "Average cost": h.average,
  }));

  return (
    <>
      <p role="status">{message}</p>
      {data?.connected && (
        <>
          <p>Connected to Dhan (read only). Available cash: ₹{data.cash ?? "-"}</p>
          <p>Data API: {data.dataPlan === "Active" ? "active" : "not active, so no price download yet"}.
            Token valid until: {data.validity ?? "-"}</p>
          <h2>Holdings</h2>
          <DataTable columns={["Symbol", "Quantity", "Average cost"]} rows={rows} empty="No holdings found." />
        </>
      )}
    </>
  );
}
