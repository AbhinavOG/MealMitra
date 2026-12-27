import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Homepage from './pages/Homepage';
import Join from './pages/Join';
import NGODirectory from './pages/NGODirectory';
import FoodHeroDirectory from './pages/FoodHeroDirectory';
import FoodHeroDetail from './pages/FoodHeroDetail';
import SignUp from './pages/SignUp';
import NGOSignIn from './pages/NGOSignIn';
import NGOSignUp from './pages/NGOSignUp';
import AddSurplusFood from './pages/AddSurplusFood';
import Settings from './pages/Settings';

function App() {
  // HashRouter on static hosts (GitHub Pages) so deep links work without server rewrites
  const Router = import.meta.env.PROD ? HashRouter : BrowserRouter;

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/join" element={<Join />} />
          <Route path="/ngo-directory" element={<NGODirectory />} />
          <Route path="/food-hero-directory" element={<FoodHeroDirectory />} />
          <Route path="/food-hero-detail/:id" element={<FoodHeroDetail />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/ngo-sign-in" element={<NGOSignIn />} />
          <Route path="/ngo-sign-up" element={<NGOSignUp />} />
          <Route path="/add-surplus-food" element={<AddSurplusFood />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/*" element={<Homepage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
