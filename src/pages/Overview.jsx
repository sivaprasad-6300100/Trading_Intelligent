import { useEffect, useState } from "react";
import { getHealth } from "../services/api.js";

export default function Overview() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    getHealth()
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("Backend not reachable. Start the Django server, then reload."));
  }, []);

  return (
    <>
      <p role="status">{status}</p>
      <p>No market data has been imported yet.</p>
    </>
  );
}
