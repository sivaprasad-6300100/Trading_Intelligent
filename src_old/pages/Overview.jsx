import PageHeader from '../components/PageHeader.jsx'
import State from '../components/State.jsx'
import DataTable from '../components/DataTable.jsx'
import HorizonDiagram from '../charts/HorizonDiagram.jsx'
import useApi from '../hooks/useApi.js'
import { pages } from './pageConfig.js'

const signals = pages.find((p) => p.path === 'signals')

export default function Overview() {
  const q = useApi(signals.endpoint)
  return (
    <>
      <PageHeader title="Overview" about="What the engine found after the last market close." />
      <section className="panel">
        <h3>How a signal is judged</h3>
        <HorizonDiagram />
      </section>
      <section className="panel">
        <h3>Latest signals</h3>
        {q.data?.length ? <DataTable columns={signals.columns} rows={q.data.slice(0, 10)} />
          : <State {...q} empty={signals.empty} />}
      </section>
    </>
  )
}
