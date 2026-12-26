import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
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
  // Global reduced-motion handler and click-outside handler for mobile nav
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const style = document.createElement('style');
    style.textContent = `
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          transition-duration: 0.01ms !important;
          animation-duration: 0.01ms !important;
        }
      }
    `;
    document.head.appendChild(style);

    const handleMotionChange = (e) => {
      const duration = e.matches ? '0.01ms' : '';
      document.documentElement.style.setProperty('--transition-state-change', duration);
      document.documentElement.style.setProperty('--transition-card-hover', duration);
      document.documentElement.style.setProperty('--transition-surface-enter', duration);
      document.documentElement.style.setProperty('--transition-surface-exit', duration);
    };

    prefersReducedMotion.addEventListener('change', handleMotionChange);

    const handleClickOutside = (event) => {
      const mobileNav = document.getElementById('mobile-nav');
      const menuBtn = document.getElementById('mobile-menu-btn');
      if (
        mobileNav &&
        menuBtn &&
        !mobileNav.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        mobileNav.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.head.removeChild(style);
      prefersReducedMotion.removeEventListener('change', handleMotionChange);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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
