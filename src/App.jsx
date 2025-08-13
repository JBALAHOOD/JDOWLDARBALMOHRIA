import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Tables from './pages/Tables'
import Tests from './pages/Tests'
import Tips from './pages/Tips'
import Table1 from './pages/Table1'
import Table2 from './pages/Table2'
import Table3 from './pages/Table3'
import Table4 from './pages/Table4'
import Table5 from './pages/Table5'
import Table6 from './pages/Table6'
import Table7 from './pages/Table7'
import Table8 from './pages/Table8'
import Table9 from './pages/Table9'
import Table10 from './pages/Table10'
import Table11 from './pages/Table11'
import Table12 from './pages/Table12'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/tables" element={<Tables />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/table1" element={<Table1 />} />
          <Route path="/table2" element={<Table2 />} />
          <Route path="/table3" element={<Table3 />} />
          <Route path="/table4" element={<Table4 />} />
          <Route path="/table5" element={<Table5 />} />
          <Route path="/table6" element={<Table6 />} />
          <Route path="/table7" element={<Table7 />} />
          <Route path="/table8" element={<Table8 />} />
          <Route path="/table9" element={<Table9 />} />
          <Route path="/table10" element={<Table10 />} />
          <Route path="/table11" element={<Table11 />} />
          <Route path="/table12" element={<Table12 />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App