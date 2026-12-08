import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Createemp from './components/Createemp';
import Allemp from './components/Allemp';
import Editemp from './components/Editemp';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<Createemp />} />
            <Route path="/employees" element={<Allemp />} />
            <Route path="/edit/:id" element={<Editemp />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
