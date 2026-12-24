import { Link } from 'react-router-dom'
export default function NotFound() {
  return <div className="state"><strong>Page not found</strong><Link to="/">Go to overview</Link></div>
}
