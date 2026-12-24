import PageHeader from '../components/PageHeader.jsx'
import State from '../components/State.jsx'
import DataTable from '../components/DataTable.jsx'
import useApi from '../hooks/useApi.js'

export default function DataPage({ title, about, endpoint, columns, empty }) {
  const q = useApi(endpoint)
  return (
    <>
      <PageHeader title={title} about={about} />
      <section className="panel">
        {q.data?.length ? <DataTable columns={columns} rows={q.data} /> : <State {...q} empty={empty} />}
      </section>
    </>
  )
}
