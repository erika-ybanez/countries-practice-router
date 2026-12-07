// BrowserRouter: turns on routing using the browser's URL.
// Routes: picks the Route that matches the current URL.
// Route: connects one URL path to one component.
import { BrowserRouter, Routes, Route } from 'react-router'

import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import CountryList from './components/CountryList'
import CountryDetail from './components/CountryDetail'

function App() {
  return (
    // Anything that uses Link or Route must be inside BrowserRouter
    <BrowserRouter>
      {/* Header and Footer show on every page */}
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/countries" element={<CountryList />} />
          {/* :id is a route parameter. It matches /countries/nz,
              /countries/jp and so on. */}
          <Route path="/countries/:id" element={<CountryDetail />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App