import { Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import LoanPage from './pages/LoanPage';

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/loan" replace />} />
          <Route path="/loan" element={<LoanPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;