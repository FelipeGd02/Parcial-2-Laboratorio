import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { SummaryBar } from './components/SummaryBar';
import { SpacesPage } from './pages/SpacesPage';
import { ReservationsPage } from './pages/ReservationsPage';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <SummaryBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<SpacesPage />} />
            <Route path="/reservas" element={<ReservationsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
