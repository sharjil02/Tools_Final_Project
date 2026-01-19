import logo from '../../assets/freshcart-logo.svg';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { authContext } from '../../context/Auth/Auth';
import { initFlowbite } from 'flowbite';
import { productsContext } from '../../context/Products/Products';

export default function Navbar() {
  const { userToken, setUserToken } = useContext(authContext);
  const location = useLocation();
  const { data, setSearchRes } = useContext(productsContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function logout() {
    setUserToken(null);
    localStorage.removeItem('authToken');
  }

  function handleSearch(e) {
    if (e.key === 'Enter') {
      const query = e.target.value;
      const filteredProducts = data.filter((product) =>
        product.title.toLowerCase().includes(query.toLowerCase().trim())
      );
      setSearchRes(filteredProducts);
      navigate('/search');
    }
  }

  useEffect(() => {
    initFlowbite();
  }, []);

  const getLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `relative py-2 transition-all duration-300 group ${
      isActive ? 'text-emerald-600 font-bold' : 'text-slate-600 hover:text-emerald-600 dark:text-slate-300'
    }`;
  };

  return (
    <nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 fixed top-0 w-full z-50 transition-all duration-300">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        
        {/* LEFT: Logo Section */}
        <Link to="/" className="flex items-center group">
          <img src={logo} className="h-9 transition-transform group-hover:scale-105" alt="Freshcart Logo" />
        </Link>

        {/* RIGHT: Search + Auth Buttons (Order 2) */}
        <div className="flex lg:order-2 items-center space-x-4">
          {userToken && (
            <div className="relative hidden md:block group">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400 group-focus-within:text-emerald-500 transition-colors">
                <i className="fas fa-search text-sm"></i>
              </div>
              <input
                type="text"
                onKeyUp={handleSearch}
                className="block w-40 lg:w-48 p-2 ps-10 text-sm text-slate-900 border border-slate-200 rounded-full bg-slate-50 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:w-64 transition-all duration-300 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                placeholder="Search..."
              />
            </div>
          )}

          {/* Logout Button - Specifically placed here for Right Side alignment */}
          {userToken ? (
            <Link
              to="/login"
              onClick={logout}
              className="hidden lg:flex items-center px-4 py-2 rounded-full border border-rose-100 text-rose-600 hover:bg-rose-600 hover:text-white transition-all duration-300 text-sm font-bold"
            >
              <i className="fas fa-sign-out-alt mr-2"></i>
              Logout
            </Link>
          ) : (
            <div className="hidden lg:flex items-center space-x-3">
               <Link to="/login" className="text-slate-600 hover:text-emerald-600 font-bold text-sm transition-colors">
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="px-5 py-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 shadow-lg shadow-emerald-200 text-sm font-bold transition-all"
                >
                  Register
                </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-slate-500 rounded-xl lg:hidden hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars-staggered'} text-xl`}></i>
          </button>
        </div>

        {/* CENTER/LEFT: Main Navigation Links */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} w-full lg:flex lg:w-auto lg:order-1 items-center`}>
          <ul className="flex flex-col lg:flex-row items-center font-semibold mt-4 lg:mt-0 lg:space-x-8 text-sm">
            {userToken && (
              <>
                <li>
                  <Link to="/" className={getLinkClass('/')}>
                    Home
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-emerald-500 transition-all duration-300 ${location.pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" className={getLinkClass('/wishlist')}>
                    Wishlist
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-emerald-500 transition-all duration-300 ${location.pathname === '/wishlist' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className={getLinkClass('/cart')}>
                    Cart
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-emerald-500 transition-all duration-300 ${location.pathname === '/cart' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </Link>
                </li>
                <li>
                  <Link to="/brands" className={getLinkClass('/brands')}>
                    Brands
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-emerald-500 transition-all duration-300 ${location.pathname === '/brands' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </Link>
                </li>
                <li>
                  <Link to="/categories" className={getLinkClass('/categories')}>
                    Categories
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-emerald-500 transition-all duration-300 ${location.pathname === '/categories' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </Link>
                </li>
                {/* Logout for Mobile Menu only (hidden on desktop) */}
                <li className="lg:hidden mt-4 w-full">
                   <Link
                    to="/login"
                    onClick={logout}
                    className="flex justify-center items-center px-5 py-3 rounded-xl bg-rose-50 text-rose-600 font-bold w-full"
                  >
                    Logout
                  </Link>
                </li>
              </>
            )}
            
            {/* Login/Register for Mobile Menu only (hidden on desktop) */}
            {!userToken && (
              <div className="lg:hidden flex flex-col space-y-3 w-full mt-4">
                <Link to="/login" className="text-center py-3 rounded-xl border border-slate-200">Login</Link>
                <Link to="/register" className="text-center py-3 rounded-xl bg-emerald-600 text-white">Register</Link>
              </div>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}