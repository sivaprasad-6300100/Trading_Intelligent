import { useEffect, useState } from "react";
import DataTable from "./components/DataTable.jsx";
import Layout from "./layouts/Layout.jsx";
import Overview from "./pages/Overview.jsx";
import { pages } from "./pages/pages.js";

const readPage = () =>
  pages.find((p) => p.id === window.location.hash.slice(1)) ?? pages[0];

export default function App() {
  const [page, setPage] = useState(readPage);

  useEffect(() => {
    const onChange = () => setPage(readPage());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return (
    <Layout pages={pages} current={page.id}>
      <h1>{page.title}</h1>
      {page.id === "overview" ? (
        <Overview />
      ) : (
        <DataTable columns={page.columns} empty={page.empty} />
      )}
    </Layout>
  );
}
