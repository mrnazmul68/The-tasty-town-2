import React, { useEffect, useRef, useState } from 'react';
import { assets } from '../assets/assets';
import { FiChevronDown, FiLogOut, FiMenu, FiSearch, FiShoppingCart, FiUser, FiX } from 'react-icons/fi';

const navItems = ['Home', 'Menu', 'Top Foods', 'Contact Us'];
const sectionMap = {
  Home: 'home',
  Menu: 'menu',
  'Top Foods': 'top-foods',
  'Contact Us': 'contact-us',
};

const Navbar = ({
  activePage,
  cartCount,
  onCartClick,
  onHomeClick,
  onLogout,
  onProfileClick,
  onSignInClick,
  onNavigate,
  searchQuery,
  onSearchChange,
  userProfile,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState('Home');
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const searchContainerRef = useRef(null);
  const desktopSearchInputRef = useRef(null);
  const mobileSearchInputRef = useRef(null);
  const profileMenuRef = useRef(null);

  const userInitials = userProfile?.fullName
    ?.split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isSearchOpen &&
        !searchQuery.trim() &&
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsSearchOpen(false);
      }

      if (
        isProfileMenuOpen &&
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsProfileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isProfileMenuOpen, isSearchOpen, searchQuery]);

  useEffect(() => {
    if (!isSearchOpen) {
      return;
    }

    const activeInput = window.innerWidth >= 768
      ? desktopSearchInputRef.current
      : mobileSearchInputRef.current;

    activeInput?.focus();
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !searchQuery.trim()) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [searchQuery]);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 20) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
        setIsMenuOpen(false);
        if (!searchQuery.trim()) {
          setIsSearchOpen(false);
        }
        setIsProfileMenuOpen(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [searchQuery]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    if (activePage !== 'home') {
      return undefined;
    }

    const updateActiveSection = () => {
      const viewportTarget = 140;
      const sections = Object.entries(sectionMap)
        .map(([item, id]) => {
          const element = document.getElementById(id);

          if (!element) {
            return null;
          }

          const rect = element.getBoundingClientRect();
          return {
            item,
            top: rect.top,
            bottom: rect.bottom,
            distance: Math.abs(rect.top - viewportTarget),
          };
        })
        .filter(Boolean);

      if (sections.length === 0) {
        return;
      }

      if (window.scrollY <= 40) {
        setActiveSection('Home');
        return;
      }

      const visibleSection = sections.find(
        (section) => section.top <= viewportTarget && section.bottom >= viewportTarget
      );

      if (visibleSection) {
        setActiveSection(visibleSection.item);
        return;
      }

      const closestSection = sections.sort(
        (left, right) => left.distance - right.distance
      )[0];

      if (closestSection) {
        setActiveSection(closestSection.item);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [activePage]);

  const getNavItemClassName = (item, isMobile = false) => {
    const isActive = activePage === 'home' && activeSection === item;

    if (isMobile) {
      return `block rounded-xl px-3 py-2 transition-colors duration-200 ${
        isActive
          ? 'bg-orange-500/15 text-orange-500'
          : 'hover:bg-orange-500/10 hover:text-orange-500 active:bg-orange-500/10 active:text-orange-500'
      }`;
    }

    return `border-b-2 pb-1 transition-all duration-200 ${
      isActive
        ? 'border-orange-500 text-orange-500'
        : 'border-transparent hover:border-orange-500 hover:text-orange-500 active:border-orange-500 active:text-orange-500'
    }`;
  };

  return (
    <div
      className={`fixed left-1/2 top-3 z-50 w-[calc(100%-1rem)] max-w-7xl -translate-x-1/2 transition-transform duration-300 sm:w-[calc(100%-3rem)] lg:w-[calc(100%-10rem)] ${
        isVisible ? 'translate-y-0' : '-translate-y-[140%]'
      }`}
    >
      <nav className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border border-white/10 bg-black/80 px-4 py-4 shadow-[0_14px_40px_rgba(220,32,22,0.35)] backdrop-blur sm:gap-4 sm:px-5 sm:py-5">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => {
              setActiveSection('Home');
              onHomeClick();
            }}
            aria-label="Go to home page"
          >
            <img
              src={assets.logo}
              alt="Tasty Town logo"
              className="h-[44px] w-[44px] object-contain sm:h-[50px] sm:w-[50px]"
            />
          </button>
        </div>

        <ul className="hidden items-center justify-center gap-8 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  if (item === 'Home') {
                    onHomeClick();
                  }
                  setActiveSection(item);
                  onNavigate(item);
                }}
                className={getNavItemClassName(item)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-self-center md:justify-self-auto md:justify-end">
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <div ref={searchContainerRef} className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Search"
                onClick={() => setIsSearchOpen((open) => !open)}
                className="rounded-full p-2 transition-all duration-200 hover:bg-orange-50 hover:text-orange-500 active:bg-orange-50 active:text-orange-500 md:hidden"
              >
                <FiSearch className="text-xl sm:text-2xl" />
              </button>

              <div className="hidden items-center gap-2 md:flex">
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isSearchOpen ? 'w-60 opacity-100 lg:w-72' : 'w-0 opacity-0'
                  }`}
                >
                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    <FiSearch className="text-base text-slate-400" />
                    <input
                      ref={desktopSearchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(event) => onSearchChange(event.target.value)}
                      placeholder="Search foods or category..."
                      className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
                    />
                    {searchQuery.trim() && (
                      <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        className="text-slate-400 transition-colors duration-200 hover:text-orange-400"
                        aria-label="Clear search"
                      >
                        <FiX className="text-base" />
                      </button>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Search"
                  onClick={() => setIsSearchOpen((open) => !open)}
                  className="rounded-full p-2 transition-all duration-200 hover:bg-orange-50 hover:text-orange-500 active:bg-orange-50 active:text-orange-500"
                >
                  <FiSearch className="text-xl sm:text-2xl" />
                </button>
              </div>

              {isSearchOpen && (
                <div className="absolute left-1/2 top-full z-40 mt-3 flex w-[min(24rem,calc(100vw-2rem))] -translate-x-1/2 items-center gap-2 rounded-2xl border border-white/10 bg-neutral-950/95 px-3 py-3 shadow-xl backdrop-blur md:hidden">
                  <FiSearch className="text-lg text-slate-400" />
                  <input
                    ref={mobileSearchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search foods or category..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
                  />
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      className="text-slate-400 transition-colors duration-200 hover:text-orange-400"
                      aria-label="Clear search"
                    >
                      <FiX className="text-base" />
                    </button>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              aria-label="View cart"
              onClick={onCartClick}
              className="rounded-full p-2 transition-all duration-200 hover:bg-orange-50 hover:text-orange-500 active:bg-orange-50 active:text-orange-500"
            >
              <span className="relative block">
                <FiShoppingCart className="text-xl sm:text-2xl" />
                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </span>
            </button>

            {userProfile ? (
              <div ref={profileMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsProfileMenuOpen((open) => !open)}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-2 text-left transition-all duration-200 hover:border-orange-500 hover:bg-white/10"
                >
                  {userProfile.photo ? (
                    <img
                      src={userProfile.photo}
                      alt={`${userProfile.fullName} profile`}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                      {userInitials || 'TT'}
                    </span>
                  )}
                  <span className="hidden sm:block">
                    <span className="block max-w-28 truncate text-sm font-semibold text-white">
                      {userProfile.fullName}
                    </span>
                    <span className="block text-[11px] text-slate-400">My Profile</span>
                  </span>
                  <FiChevronDown className="hidden text-sm text-slate-300 sm:block" />
                </button>

                {isProfileMenuOpen && (
                  <div className="absolute right-0 top-full z-40 mt-2 w-56 rounded-2xl border border-white/10 bg-neutral-950/95 p-2 shadow-xl backdrop-blur">
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        onProfileClick();
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-200 transition-colors duration-200 hover:bg-orange-500/10 hover:text-orange-400"
                    >
                      <FiUser className="text-base" />
                      Edit Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        onLogout();
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-200 transition-colors duration-200 hover:bg-orange-500/10 hover:text-orange-400"
                    >
                      <FiLogOut className="text-base" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={onSignInClick}
                className="rounded-full border border-orange-500 px-3 py-2 text-xs font-semibold text-orange-500 transition-all duration-200 hover:bg-orange-500 hover:text-white active:bg-orange-500 active:text-white sm:px-5 sm:text-sm"
              >
                Sign In
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-1 md:hidden">
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="rounded-full p-2 transition-all duration-200 hover:bg-orange-50 hover:text-orange-500 active:bg-orange-50 active:text-orange-500"
          >
            {isMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 rounded-2xl border border-white/10 bg-neutral-950/95 p-4 shadow-xl backdrop-blur md:hidden">
          <ul className="flex flex-col gap-3 text-sm font-medium">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  onClick={(event) => {
                    event.preventDefault();
                    if (item === 'Home') {
                      onHomeClick();
                    }
                    setActiveSection(item);
                    onNavigate(item);
                    setIsMenuOpen(false);
                  }}
                  className={getNavItemClassName(item, true)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
