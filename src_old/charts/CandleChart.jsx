import { useEffect, useRef } from 'react'
import { createChart } from 'lightweight-charts'

// data: [{ time: 'YYYY-MM-DD', open, high, low, close }], oldest first
export default function CandleChart({ data }) {
  const ref = useRef(null)
  useEffect(() => {
    const chart = createChart(ref.current, { autoSize: true })
    chart.addCandlestickSeries({
      upColor: '#0f7a5a', downColor: '#b4323c', borderVisible: false,
      wickUpColor: '#0f7a5a', wickDownColor: '#b4323c',
    }).setData(data)
    chart.timeScale().fitContent()
    return () => chart.remove()
  }, [data])
  return <div ref={ref} className="chart" />
}
