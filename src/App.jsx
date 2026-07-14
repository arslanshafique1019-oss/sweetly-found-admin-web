import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Bakers from './pages/Bakers';
import Orders from './pages/Orders';
import Moderation from './pages/Moderation';
import Payments from './pages/Payments';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/bakers" element={<Bakers />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/moderation" element={<Moderation />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
