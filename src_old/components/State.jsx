export default function State({ loading, error, empty, retry }) {
  if (loading) return <div className="state" role="status">Loading…</div>
  if (error) return (
    <div className="state" role="alert">
      <strong>Couldn’t load this data</strong>
      <span>{error} Check that Django is running on port 8000.</span>
      <button onClick={retry}>Try again</button>
    </div>
  )
  return <div className="state"><strong>Nothing here yet</strong><span>{empty}</span></div>
}
