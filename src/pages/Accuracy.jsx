import { useEffect, useState } from "react";
import DataTable from "../components/DataTable.jsx";
import { getJson } from "../services/api.js";

export default function Accuracy() {
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    getJson("accuracy/")
      .then((data) => {
        setRows(data.map((r) => ({ Signal: r.signal, Count: r.count, Dates: r.dates,
          "Right %": r.right ?? "-", "Normal %": r.normal ?? "-",
          "Average change %": r.change ?? "-", Verdict: r.verdict })));
        setMessage("Not tested yet. Run test_accuracy in the backend.");
      })
      .catch(() => setMessage("Couldn't load data. Start the Django server, then reload."));
  }, []);

  return (
    <>
      <p>Past test over 5 trading days, before costs. "Normal %" is the result for any stock on the same dates.</p>
      <DataTable columns={["Signal", "Count", "Dates", "Right %", "Normal %", "Average change %", "Verdict"]}
        rows={rows} empty={message} />
      <h2>Saved predictions</h2>
    </>
  );
}
