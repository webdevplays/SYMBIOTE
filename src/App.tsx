import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Ecosystem from './pages/Ecosystem';
import Infect from './pages/Infect';
import Breed from './pages/Breed';
import { WalletContextProvider } from './components/WalletContextProvider';

export default function App() {
  return (
    <WalletContextProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/app" element={<Dashboard />} />
            <Route path="/app/ecosystem" element={<Ecosystem />} />
            <Route path="/app/infect" element={<Infect />} />
            <Route path="/app/breed" element={<Breed />} />
            <Route path="/app/leaderboard" element={<Ecosystem />} /> {/* Reusing for now */}
          </Routes>
        </Layout>
      </Router>
    </WalletContextProvider>
  );
}
