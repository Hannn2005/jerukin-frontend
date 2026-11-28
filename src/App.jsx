import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./pages/Home"
import HistoryPage from "./pages/History"
import AboutPage from "./pages/About"
import Navbar from "./components/Navbar"


function NavLayout({ children }) {
  return (
    <div>
      <Navbar />
      {children}
    </div>
  )
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <NavLayout>
            <HomePage />
          </NavLayout>}
        />

        <Route path="/history" element={
          <NavLayout>
            <HistoryPage />
          </NavLayout>}
        />


        <Route path="/about" element={
          <NavLayout>
            <AboutPage />
          </NavLayout>}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App