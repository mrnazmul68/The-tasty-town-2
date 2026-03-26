import React, { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Menu from './Components/Menu';
import TopFood from './Components/TopFood';
import Cart from './Components/Cart';
import { food_list } from './assets/assets';
import Contact from './Components/Contact';
import SearchResults from './Components/SearchResults';
import SignIn from './Pages/SignIn';
import OrderSuccess from './Pages/OrderSuccess';
import FoodsOrder from './Pages/FoodsOrder';
import Profile from './Pages/Profile';
import Checkout from './Pages/Checkout';
import Menu1 from './Pages/menu_1';
import Menu2 from './Pages/menu2';
import Menu3 from './Pages/Memu3';
import Menu4 from './Pages/Menu4';
import Menu5 from './Pages/Menu5';
import Menu6 from './Pages/Menu6';
import Menu7 from './Pages/Menu7';
import Menu8 from './Pages/Menu8';

const VALID_PAGES = new Set([
  'home',
  'cart',
  'sign-in',
  'profile',
  'checkout',
  'foods-order',
  'order-success',
  'burger-menu',
  'chicken-menu',
  'dessert-menu',
  'sandwich-menu',
  'cake-menu',
  'lassi-menu',
  'pasta-menu',
  'noodles-menu',
]);

const getPageFromHistoryState = (state) => {
  const page = state?.page;
  return VALID_PAGES.has(page) ? page : null;
};

const App = () => {
  const [userProfile, setUserProfile] = useState(() => {
    if (typeof window === 'undefined') {
      return null;
    }

    const savedProfile = window.localStorage.getItem('tastytown-user-profile');

    if (!savedProfile) {
      return null;
    }

    try {
      return JSON.parse(savedProfile);
    } catch (error) {
      window.localStorage.removeItem('tastytown-user-profile');
      return null;
    }
  });
  const [cartItems, setCartItems] = useState({});
  const [activePage, setActivePage] = useState(() => {
    if (typeof window === 'undefined') {
      return 'home';
    }

    const savedPage = window.localStorage.getItem('tastytown-active-page');
    return savedPage && VALID_PAGES.has(savedPage) ? savedPage : 'home';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [orderedItems, setOrderedItems] = useState([]);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [lastOrderDetails, setLastOrderDetails] = useState(null);
  const pageScrollPositionsRef = useRef({});
  const pendingScrollRestoreRef = useRef(null);
  const previousActivePageRef = useRef(activePage);
  const isHandlingPopStateRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (userProfile) {
      window.localStorage.setItem(
        'tastytown-user-profile',
        JSON.stringify(userProfile)
      );
      return;
    }

    window.localStorage.removeItem('tastytown-user-profile');
  }, [userProfile]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem('tastytown-active-page', activePage);
  }, [activePage]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const historyPage = getPageFromHistoryState(window.history.state);

    if (historyPage !== activePage) {
      window.history.replaceState({ page: activePage }, '', window.location.href);
    }

    const handlePopState = (event) => {
      const nextPage = getPageFromHistoryState(event.state) || 'home';
      
      if (typeof window !== 'undefined') {
        pageScrollPositionsRef.current[previousActivePageRef.current] = window.scrollY;
      }

      pendingScrollRestoreRef.current = pageScrollPositionsRef.current[nextPage] ?? 0;
      isHandlingPopStateRef.current = true;
      setActivePage(nextPage);
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (isHandlingPopStateRef.current) {
      isHandlingPopStateRef.current = false;
      previousActivePageRef.current = activePage;
      return;
    }

    const historyPage = getPageFromHistoryState(window.history.state);

    if (historyPage !== activePage) {
      window.history.pushState({ page: activePage }, '', window.location.href);
    }

    previousActivePageRef.current = activePage;
  }, [activePage]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (pendingScrollRestoreRef.current !== null) {
      const nextScrollPosition = pendingScrollRestoreRef.current;
      pendingScrollRestoreRef.current = null;

      window.requestAnimationFrame(() => {
        window.scrollTo({
          top: nextScrollPosition,
          behavior: 'auto',
        });
      });
    }
  }, [activePage]);

  const goToPage = (nextPage, options = {}) => {
    if (typeof window !== 'undefined') {
      pageScrollPositionsRef.current[activePage] = window.scrollY;
    }

    if (options.preserveScroll === false) {
      pendingScrollRestoreRef.current = null;
    } else {
      pendingScrollRestoreRef.current = pageScrollPositionsRef.current[nextPage] ?? 0;
    }

    setActivePage(nextPage);
  };

  const handleAddToCart = (itemId) => {
    setCartItems((current) => ({
      ...current,
      [itemId]: (current[itemId] || 0) + 1,
    }));
  };

  const handleRemoveFromCart = (itemId) => {
    setCartItems((current) => {
      const quantity = current[itemId] || 0;
      if (quantity <= 1) {
        const updated = { ...current };
        delete updated[itemId];
        return updated;
      }

      return {
        ...current,
        [itemId]: quantity - 1,
      };
    });
  };

  const cartCount = Object.values(cartItems).reduce((total, count) => total + count, 0);

  const cartProducts = useMemo(
    () =>
      food_list
        .filter((item) => cartItems[item._id])
        .map((item) => ({
          ...item,
          quantity: cartItems[item._id],
        })),
    [cartItems]
  );

  const totalAmount = cartProducts.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return [];
    }

    const scoreItem = (item) => {
      const name = item.name.toLowerCase();
      const category = item.category.toLowerCase();
      const description = item.description.toLowerCase();

      if (name === query) return 100;
      if (name.startsWith(query)) return 90;
      if (category === query) return 80;
      if (category.startsWith(query)) return 70;
      if (name.includes(query)) return 60;
      if (category.includes(query)) return 50;
      if (description.includes(query)) return 40;
      return 0;
    };

    return food_list
      .map((item) => ({ ...item, score: scoreItem(item) }))
      .filter((item) => item.score > 0)
      .sort((left, right) => right.score - left.score || left.name.localeCompare(right.name))
      .slice(0, 9);
  }, [searchQuery]);

  const handleNavigate = (item) => {
    const sectionMap = {
      Home: 'home',
      Menu: 'menu',
      'Top Foods': 'top-foods',
      'Contact Us': 'contact-us',
    };

    const sectionId = sectionMap[item];
    if (!sectionId) {
      return;
    }

    goToPage('home', { preserveScroll: false });

    window.requestAnimationFrame(() => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleMenuSelect = (menuName) => {
    if (menuName === 'Burger') {
      goToPage('burger-menu');
      return;
    }

    if (menuName === 'Chicken') {
      goToPage('chicken-menu');
      return;
    }

    if (menuName === 'Deserts') {
      goToPage('dessert-menu');
      return;
    }

    if (menuName === 'Sandwich') {
      goToPage('sandwich-menu');
      return;
    }

    if (menuName === 'Cake') {
      goToPage('cake-menu');
      return;
    }

    if (menuName === 'Lassi') {
      goToPage('lassi-menu');
      return;
    }

    if (menuName === 'Pasta') {
      goToPage('pasta-menu');
      return;
    }

    if (menuName === 'Noodles') {
      goToPage('noodles-menu');
      return;
    }

    handleNavigate('Menu');
  };

  const handleMenuPageBack = () => {
    goToPage('home');
  };

  const handleOrderNow = () => {
    if (cartProducts.length === 0) {
      return;
    }

    setCheckoutItems(cartProducts);
    goToPage('checkout');
  };

  const handleOrderItem = (item) => {
    setCheckoutItems([{ ...item, quantity: 1 }]);
    goToPage('checkout');
  };

  const handleSignIn = ({ fullName, email, password, rememberMe }) => {
    const trimmedName = fullName.trim();
    const name = trimmedName || 'Guest User';

    setUserProfile({
      fullName: name,
      email: email.trim(),
      phone: '+880 1700-000000',
      address: '12 Food Street, Dhaka',
      photo: null,
      password,
      rememberMe,
      memberSince: '2026',
    });
    goToPage('profile');
  };

  const handleProfileSave = (updatedProfile) => {
    setUserProfile((current) => ({
      ...current,
      ...updatedProfile,
    }));
  };

  const handlePlaceOrder = (orderDetails) => {
    if (checkoutItems.length === 0) {
      return;
    }

    setOrderedItems(checkoutItems);
    setLastOrderDetails(orderDetails);

    const isCartCheckout = checkoutItems.length > 1 || checkoutItems.some(
      (item) => cartItems[item._id]
    );

    if (isCartCheckout) {
      setCartItems((current) => {
        const updated = { ...current };
        checkoutItems.forEach((item) => {
          delete updated[item._id];
        });
        return updated;
      });
    }

    setCheckoutItems([]);
    goToPage('order-success');
  };

  return (
    <div className="mx-auto min-h-screen max-w-7xl bg-black px-4 pt-24 text-white sm:px-6 sm:pt-28 lg:px-20">
      <Navbar
        activePage={activePage}
        cartCount={cartCount}
        onCartClick={() => goToPage('cart')}
        onHomeClick={() => goToPage('home')}
        onSignInClick={() => goToPage('sign-in')}
        onProfileClick={() => goToPage('profile')}
        onLogout={() => {
          setUserProfile(null);
          goToPage('home');
        }}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        userProfile={userProfile}
      />

      {activePage === 'cart' ? (
        <Cart
          items={cartProducts}
          totalAmount={totalAmount}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onContinueShopping={() => goToPage('home')}
          onOrderNow={handleOrderNow}
        />
      ) : activePage === 'sign-in' ? (
        <SignIn onBack={() => goToPage('home')} onSignIn={handleSignIn} />
      ) : activePage === 'profile' ? (
        <Profile
          userProfile={userProfile}
          onBack={() => goToPage('home')}
          onSave={handleProfileSave}
        />
      ) : activePage === 'checkout' ? (
        <Checkout
          items={checkoutItems}
          userProfile={userProfile}
          onBack={() => {
            goToPage(checkoutItems.length > 1 ? 'cart' : 'foods-order');
          }}
          onPlaceOrder={handlePlaceOrder}
        />
      ) : activePage === 'foods-order' ? (
        <FoodsOrder
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onOrderItem={handleOrderItem}
        />
      ) : activePage === 'order-success' ? (
        <OrderSuccess
          orderedItems={orderedItems}
          orderDetails={lastOrderDetails}
          onBackHome={() => goToPage('home')}
        />
      ) : activePage === 'burger-menu' ? (
        <Menu1
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onOrderItem={handleOrderItem}
          onBack={handleMenuPageBack}
        />
      ) : activePage === 'chicken-menu' ? (
        <Menu2
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onOrderItem={handleOrderItem}
          onBack={handleMenuPageBack}
        />
      ) : activePage === 'dessert-menu' ? (
        <Menu3
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onOrderItem={handleOrderItem}
          onBack={handleMenuPageBack}
        />
      ) : activePage === 'sandwich-menu' ? (
        <Menu4
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onOrderItem={handleOrderItem}
          onBack={handleMenuPageBack}
        />
      ) : activePage === 'cake-menu' ? (
        <Menu5
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onOrderItem={handleOrderItem}
          onBack={handleMenuPageBack}
        />
      ) : activePage === 'lassi-menu' ? (
        <Menu6 onBack={handleMenuPageBack} />
      ) : activePage === 'pasta-menu' ? (
        <Menu7
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onOrderItem={handleOrderItem}
          onBack={handleMenuPageBack}
        />
      ) : activePage === 'noodles-menu' ? (
        <Menu8
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onOrderItem={handleOrderItem}
          onBack={handleMenuPageBack}
        />
      ) : (
        <>
          <SearchResults
            query={searchQuery}
            results={searchResults}
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
          />
          <Hero
            onOrderNow={() => goToPage('foods-order')}
            onExploreMenu={() => handleNavigate('Menu')}
          />
          <Menu onMenuSelect={handleMenuSelect} />
          <TopFood
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onOrderItem={handleOrderItem}
          />
          <Contact/>
        </>
      )}
    </div>
  );
};

export default App;
