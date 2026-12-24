// Explains the labelling method. It is a diagram, not market data.
export default function HorizonDiagram() {
  return (
    <svg viewBox="0 0 640 220" role="img" aria-label="Five-session horizon with upper and lower barriers">
      {[0, 1, 2, 3, 4, 5].map((d) => (
        <g key={d}>
          <line x1={60 + d * 100} y1="30" x2={60 + d * 100} y2="180" stroke="var(--line)" />
          <text x={60 + d * 100} y="204" textAnchor="middle">{d === 0 ? 'Entry' : `Day ${d}`}</text>
        </g>
      ))}
      <line x1="60" y1="45" x2="560" y2="45" stroke="var(--up)" strokeWidth="2" strokeDasharray="6 5" />
      <line x1="60" y1="165" x2="560" y2="165" stroke="var(--down)" strokeWidth="2" strokeDasharray="6 5" />
      <line x1="60" y1="105" x2="560" y2="105" stroke="var(--brass)" strokeWidth="1.5" />
      <text x="70" y="36">Upper barrier first: bullish</text>
      <text x="70" y="98">Neither by day 5: sideways</text>
      <text x="70" y="156">Lower barrier first: bearish</text>
    </svg>
  )
}
