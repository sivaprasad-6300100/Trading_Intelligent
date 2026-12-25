const W = 800;
const PRICE = 300;
const VOL = 70;
const LEFT = 60;

export default function CandleChart({ symbol, rows }) {
  const high = Math.max(...rows.map((r) => r.high));
  const low = Math.min(...rows.map((r) => r.low));
  const maxVol = Math.max(...rows.map((r) => r.volume)) || 1;
  const step = (W - LEFT) / Math.max(rows.length, 30);
  const x = (i) => LEFT + i * step + step / 2;
  const y = (v) => 10 + ((high - v) / (high - low || 1)) * (PRICE - 20);
  const line = (key) => rows.map((r, i) => (r[key] === null ? "" : `${x(i)},${y(r[key])}`)).join(" ");

  return (
    <figure style={{ margin: "0 0 16px" }}>
      <svg viewBox={`0 0 ${W} ${PRICE + VOL}`} width="100%" role="img" aria-label={`${symbol} daily prices`}>
        {[high, (high + low) / 2, low].map((v, i) => (
          <g key={i}>
            <line x1={LEFT} x2={W} y1={y(v)} y2={y(v)} stroke="var(--line)" />
            <text x="0" y={y(v) + 4} fontSize="12" fill="currentColor">{v.toFixed(1)}</text>
          </g>
        ))}
        {rows.map((r, i) => {
          const up = r.close >= r.open;
          const color = up ? "#1a9e6c" : "#d64550";
          const height = (r.volume / maxVol) * VOL;
          return (
            <g key={r.date}>
              <title>{`${r.date}  O ${r.open}  H ${r.high}  L ${r.low}  C ${r.close}  Vol ${r.volume}`}</title>
              <line x1={x(i)} x2={x(i)} y1={y(r.high)} y2={y(r.low)} stroke={color} />
              <rect x={x(i) - step * 0.35} width={step * 0.7} y={y(Math.max(r.open, r.close))}
                height={Math.max(1, Math.abs(y(r.open) - y(r.close)))} stroke={color} fill={up ? "var(--bg)" : color} />
              <rect x={x(i) - step * 0.35} width={step * 0.7} y={PRICE + VOL - height} height={height} fill={color} opacity="0.5" />
            </g>
          );
        })}
        <polyline points={line("sma20")} fill="none" stroke="#2f7fd1" strokeWidth="1.5" />
        <polyline points={line("sma50")} fill="none" stroke="#d08a1e" strokeWidth="1.5" />
      </svg>
      <figcaption>
        {rows[0].date} to {rows[rows.length - 1].date}. Blue line: SMA 20. Orange line: SMA 50. Bars below: volume.
      </figcaption>
    </figure>
  );
}
