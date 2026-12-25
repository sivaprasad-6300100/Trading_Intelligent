import { useEffect, useState } from "react";
import { getJson } from "../services/api.js";

export default function Overview() {
  const [status, setStatus] = useState("Checking...");
  const [stocks, setStocks] = useState(null);

  useEffect(() => {
    getJson("health/")
      .then((data) => setStatus(data[0].message))
      .catch(() => setStatus("Backend not reachable. Start the Django server, then reload."));
    getJson("universe/")
      .then((data) => setStocks(data.length))
      .catch(() => {});
  }, []);

  return (
    <>
      <p role="status">{status}</p>
      {stocks !== null && <p>Stocks in the database: {stocks}</p>}
    </>
  );
}