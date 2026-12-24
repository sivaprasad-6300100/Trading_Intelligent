export default function PageHeader({ title, about, children }) {
  return (
    <header className="head">
      <div><h1>{title}</h1><p>{about}</p></div>
      {children}
    </header>
  )
}
