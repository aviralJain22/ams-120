import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import CustomerSearch from './pages/CustomerSearch';
import PolicyList from './pages/PolicyList';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/customers" element={<CustomerSearch />} />
        <Route path="/customers/:clientId/policies" element={<PolicyList />} />
      </Routes>
    </BrowserRouter>
  );
}
