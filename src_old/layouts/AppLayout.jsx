import { NavLink, Outlet } from 'react-router-dom'
import { pages } from '../pages/pageConfig.js'

const links = [
  { path: '', title: 'Overview', group: 'Research' },
  { path: 'analysis', title: 'Stock analysis', group: 'Research' },
  ...pages,
]

export default function AppLayout() {
  return (
    <div className="shell">
      <aside className="side">
        <div className="brand">Trading Intelligence</div>
        <nav>
          {['Research', 'Testing', 'System'].map((g) => (
            <div className="group" key={g}>
              <h2>{g}</h2>
              {links.filter((l) => l.group === g).map((l) => (
                <NavLink key={l.path} to={`/${l.path}`} end>{l.title}</NavLink>
              ))}
            </div>
          ))}
        </nav>
        <p className="note">Research and paper trading only</p>
      </aside>
      <main><Outlet /></main>
    </div>
  )
}
