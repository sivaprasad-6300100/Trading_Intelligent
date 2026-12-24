import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import State from '../components/State.jsx'
import CandleChart from '../charts/CandleChart.jsx'
import useApi from '../hooks/useApi.js'

export default function StockAnalysis() {
  const [text, setText] = useState('')
  const [symbol, setSymbol] = useState('')
  const q = useApi(symbol && `/api/stocks/${encodeURIComponent(symbol)}/candles/`)
  const submit = (e) => { e.preventDefault(); setSymbol(text.trim().toUpperCase()) }

  return (
    <>
      <PageHeader title="Stock analysis" about="Daily price history for one stock.">
        <form onSubmit={submit} className="search">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="NSE symbol" aria-label="NSE symbol" />
          <button>Show chart</button>
        </form>
      </PageHeader>
      <section className="panel">
        {q.data?.length ? <CandleChart data={q.data} />
          : <State {...q} empty={symbol ? `No price history for ${symbol}.` : 'Enter a symbol to see its chart.'} />}
      </section>
    </>
  )
}
