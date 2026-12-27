import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

const CITIES = ['Bengaluru', 'Mumbai', 'Hyderabad', 'Delhi'];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isCityOpen, setIsCityOpen] = useState(false);
  const [city, setCity] = useState('Bengaluru');
  const headerRef = useRef(null);
  const location = useLocation();

  const isActive = (path) => (location.pathname === path ? 'page' : undefined);
  const navClass = (path, base) =>
    `${base} ${
      isActive(path)
        ? 'bg-light-primary-container text-light-on-primary-container'
        : 'text-light-on-surface hover:bg-light-surface-container'
    }`;
  const closeMenu = () => setIsMenuOpen(false);

  const toggleMenu = () => {
    setIsMenuOpen((open) => !open);
    setIsNotifOpen(false);
    setIsCityOpen(false);
  };

  const toggleNotifications = () => {
    setIsNotifOpen((open) => !open);
    setIsMenuOpen(false);
    setIsCityOpen(false);
  };

  const toggleCity = () => {
    setIsCityOpen((open) => !open);
    setIsMenuOpen(false);
    setIsNotifOpen(false);
  };

  const selectCity = (selected) => {
    setCity(selected);
    setIsCityOpen(false);
  };

  useEffect(() => {
    setIsMenuOpen(false);
    setIsNotifOpen(false);
    setIsCityOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsMenuOpen(false);
        setIsNotifOpen(false);
        setIsCityOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setIsNotifOpen(false);
        setIsCityOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo + Tagline */}
        <Link to="/" className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md p-1">
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M20 7C18.5 5 15.5 5.2 14.5 7.2C13.7 8.8 14.8 10.8 20 14.2C25.2 10.8 26.3 8.8 25.5 7.2C24.5 5.2 21.5 5 20 7Z"
              fill="#A9545E"
            />
            <path
              d="M7 20C7 27.18 12.82 33 20 33C27.18 33 33 27.18 33 20H7Z"
              fill="#4F7554"
            />
            <path
              d="M6 20H34"
              stroke="#4A372E"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M29 14C31.5 11.5 34.5 12 35 14.5C32.5 16.5 30 16 29 14Z"
              fill="#A9C1A4"
              stroke="#4F7554"
              strokeWidth="1.4"
            />
          </svg>
          <span className="flex flex-col">
            <span
              className="font-headline text-title-lg text-light-on-surface leading-none"
              data-design-text-token="title-lg"
            >
              MealMitra
            </span>
            <span
              className="hidden sm:inline font-body text-label-sm text-light-on-surface-variant"
              data-design-text-token="label-sm"
            >
              Sharing meals, spreading smiles
            </span>
          </span>
        </Link>

        {/* Location Selector (md: visible) */}
        <div className="relative hidden md:block">
          <button
            id="city-btn"
            type="button"
            onClick={toggleCity}
            aria-haspopup="menu"
            aria-expanded={isCityOpen}
            aria-controls="city-dropdown"
            aria-label={`Select city, currently ${city}`}
            className="flex items-center gap-1.5 bg-light-surface-container border border-light-outline-variant rounded-md px-3 min-h-[48px] hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-[transform,colors] duration-state-change active:scale-[0.98]"
          >
            <span
              className="material-symbols-outlined text-light-primary text-title-md"
              aria-hidden="true"
            >
              location_on
            </span>
            <span className="font-label text-label-md text-light-on-surface">
              {city}
            </span>
            <span
              className={`material-symbols-outlined text-light-on-surface-variant text-title-md transition-transform duration-state-change ${isCityOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>
          <div
            id="city-dropdown"
            role="menu"
            aria-label="Select city"
            hidden={!isCityOpen}
            className="mm-dropdown-panel absolute left-0 top-full mt-2 w-48 bg-light-surface border border-light-outline-variant rounded-lg p-2 z-50"
          >
            {CITIES.map((option) => {
              const selected = city === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => selectCity(option)}
                  className={`w-full min-h-[44px] px-3 rounded-md flex items-center justify-between text-left font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    selected
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : 'text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <span>{option}</span>
                  {selected && (
                    <span
                      className="material-symbols-outlined text-light-primary text-title-md"
                      aria-hidden="true"
                    >
                      check
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Navigation (lg: visible) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-2"
        >
          <Link
            to="/"
            aria-current={isActive('/')}
            className={navClass('/', 'inline-flex items-center gap-1.5 min-h-[48px] px-4 rounded-md font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-[transform,colors] duration-state-change active:scale-[0.98]')}
          >
            <span data-design-text-token="label-md">Home</span>
          </Link>
          <Link
            to="/ngo-directory"
            aria-current={isActive('/ngo-directory')}
            className={navClass('/ngo-directory', 'inline-flex items-center gap-1.5 min-h-[48px] px-4 rounded-md font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-[transform,colors] duration-state-change active:scale-[0.98]')}
          >
            <span data-design-text-token="label-md">NGOs</span>
          </Link>
          <Link
            to="/food-hero-directory"
            aria-current={isActive('/food-hero-directory')}
            className={navClass('/food-hero-directory', 'inline-flex items-center gap-1.5 min-h-[48px] px-4 rounded-md font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-[transform,colors] duration-state-change active:scale-[0.98]')}
          >
            <span data-design-text-token="label-md">Food Heroes</span>
          </Link>
        </nav>

        {/* Global Utility Actions */}
        <div className="flex items-center gap-2 sm:gap-3 relative">
          <div className="relative">
            <button
              id="notif-btn"
              type="button"
              onClick={toggleNotifications}
              aria-expanded={isNotifOpen}
              aria-controls="notif-dropdown"
              aria-label="Notifications (3 unread)"
              className="relative inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-[transform,colors] duration-state-change active:scale-[0.98]"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                notifications
              </span>
              <span
                data-component-id="badge-dot"
                data-component-type="badge"
                data-component-variant="dot"
                className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-light-secondary-strong"
                aria-hidden="true"
              ></span>
            </button>
            <div
              id="notif-dropdown"
              hidden={!isNotifOpen}
              className="mm-dropdown-panel absolute right-0 mt-2 w-80 bg-light-surface border border-light-outline-variant rounded-lg p-4 z-50 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-2">
                <span
                  data-design-text-token="title-md"
                  className="font-title text-title-md text-light-on-surface"
                >
                  Notifications
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm text-light-primary"
                >
                  3 unread
                </span>
              </div>
              <div className="p-3 rounded-md bg-light-surface-container flex flex-col gap-1">
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface"
                >
                  Asha Kiran Foundation wants to connect with you.
                </p>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  10 mins ago
                </span>
              </div>
              <div className="p-3 rounded-md bg-light-surface-container flex flex-col gap-1">
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface"
                >
                  Chapati listing is approaching its best-before time.
                </p>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  35 mins ago
                </span>
              </div>
            </div>
          </div>

          <Link
            to="/settings"
            aria-label="Settings"
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-[transform,colors] duration-state-change active:scale-[0.98]"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              settings
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button (lg: hidden) */}
        <button
          id="mobile-menu-btn"
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-surface-container text-light-on-surface border border-light-outline-variant transition-[transform,colors] duration-state-change active:scale-[0.98]"
        >
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            menu
          </span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav"
        hidden={!isMenuOpen}
        className="mm-dropdown-panel lg:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4 flex flex-col gap-2"
        aria-label="Mobile navigation menu"
      >
        <Link
          to="/"
          onClick={closeMenu}
          aria-current={isActive('/')}
          className={navClass('/', 'flex items-center gap-2 min-h-[48px] px-4 rounded-md font-label text-label-lg')}
        >
          Home
        </Link>
        <Link
          to="/ngo-directory"
          onClick={closeMenu}
          aria-current={isActive('/ngo-directory')}
          className={navClass('/ngo-directory', 'flex items-center gap-2 min-h-[48px] px-4 rounded-md font-label text-label-lg')}
        >
          NGOs
        </Link>
        <Link
          to="/food-hero-directory"
          onClick={closeMenu}
          aria-current={isActive('/food-hero-directory')}
          className={navClass('/food-hero-directory', 'flex items-center gap-2 min-h-[48px] px-4 rounded-md font-label text-label-lg')}
        >
          Food Heroes
        </Link>
        <Link
          to="/join"
          onClick={closeMenu}
          aria-current={isActive('/join')}
          className="flex items-center justify-center gap-2 min-h-[52px] px-4 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg"
        >
          Login / Join
        </Link>
      </div>
    </header>
  );
};

export default Navbar;