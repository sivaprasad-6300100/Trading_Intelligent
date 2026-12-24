import { Routes, Route } from 'react-router-dom'
import AppLayout from './layouts/AppLayout.jsx'
import Overview from './pages/Overview.jsx'
import StockAnalysis from './pages/StockAnalysis.jsx'
import DataPage from './pages/DataPage.jsx'
import NotFound from './pages/NotFound.jsx'
import { pages } from './pages/pageConfig.js'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Overview />} />
        <Route path="analysis" element={<StockAnalysis />} />
        {pages.map((p) => <Route key={p.path} path={p.path} element={<DataPage {...p} />} />)}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
