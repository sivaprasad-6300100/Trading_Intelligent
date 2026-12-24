export default function Layout({ pages, current, children }) {
  return (
    <div className="shell">
      <nav aria-label="Main">
        <strong>Trading Intelligence</strong>
        {pages.map((p) => (
          <a key={p.id} href={`#${p.id}`} aria-current={p.id === current ? "page" : undefined}>
            {p.title}
          </a>
        ))}
      </nav>
      <main>
        {children}
        <footer>For research and paper trading only. No profit is guaranteed.</footer>
      </main>
    </div>
  );
}
