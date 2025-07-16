import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import SubCategoryPage from './pages/SubCategoryPage';
import Profile from './pages/Profile'; // 👈 Import Profile page

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:main" element={<CategoryPage />} />
        <Route path="/category/:main/:sub" element={<SubCategoryPage />} />
        <Route path="/profile" element={<Profile />} /> {/* 👈 New Route */}
      </Routes>
    </Router>
  );
}
