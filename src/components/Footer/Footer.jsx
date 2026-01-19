import { Link } from 'react-router-dom';
import logo from '../../assets/freshcart-logo.svg';
import { useContext } from 'react';
import { authContext } from '../../context/Auth/Auth';
import Swal from 'sweetalert2';
import { FaLinkedin, FaGithub, FaFacebook } from 'react-icons/fa';

export default function Footer() {
  const { userToken } = useContext(authContext);

  const handleSendMessage = () => {
    Swal.fire({
      icon: 'success',
      title: 'Message Sent!',
      text: 'We will get back to you soon.',
      confirmButtonColor: '#10b981',
    });
  };

  return (
    <>
      <footer className="bg-white border-t mt-6 dark:bg-gray-900 transition-colors">
        <div className="p-4 mx-auto">

          {/* 🔹 Compact Contact Section */}
          <section className="py-8 bg-slate-50 dark:bg-gray-800/50 rounded-3xl mb-8">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden border border-slate-100 dark:border-gray-700">
                <div className="p-6 md:p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-1">
                      Contact Us
                    </h3>
                    <div className="w-10 h-1 bg-emerald-500 mx-auto rounded-full"></div>
                  </div>
                  
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1 ml-1 uppercase">Name</label>
                        <input
                          type="text"
                          placeholder="Adnan Jahangir"
                          className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1 ml-1 uppercase">Email</label>
                        <input
                          type="email"
                          placeholder="name@example.com"
                          className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1 ml-1 uppercase">Message</label>
                      <textarea
                        rows="3"
                        placeholder="How can we help?"
                        className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all resize-none outline-none"
                      ></textarea>
                    </div>

                    <div className="flex justify-center">
                      <button
                        type="submit"
                        onClick={handleSendMessage}
                        className="group flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-emerald-700 transition-all shadow-md active:scale-95 w-full sm:w-auto text-sm"
                      >
                        <span>Send Message</span>
                        <i className="fas fa-paper-plane text-xs group-hover:translate-x-1 transition-transform"></i>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>

          {/* FOOTER MAIN CONTENT */}
          <div className="lg:flex px-6">
            <div className="w-full lg:w-2/5 mb-6 lg:mb-0">
              <Link to="/">
                <img className="w-auto h-7" src={logo} alt="Site Logo" />
              </Link>
              <p className="max-w-sm mt-2 text-sm text-gray-500 dark:text-gray-400">
                Discover More, Spend Less - Shop the Best at Your Fingertips!
              </p>
            </div>

            <div className="lg:flex-1">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                
                {/* 🔹 Social Media with Official Brand Colors on Hover */}
                <div>
                  <h3 className="text-gray-700 font-bold uppercase dark:text-white text-xs tracking-wider">Follow Us</h3>
                  <div className="flex gap-4 mt-3 text-xl">
                    <a 
                      href="https://github.com/adnan-jahangir" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all transform hover:scale-110"
                    >
                      <FaGithub />
                    </a>
                    <a 
                      href="https://www.linkedin.com/in/adnan-jahangir" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-400 hover:text-[#0077b5] transition-all transform hover:scale-110"
                    >
                      <FaLinkedin />
                    </a>
                    <a 
                      href="https://www.facebook.com/adnanadu231" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-400 hover:text-[#1877f2] transition-all transform hover:scale-110"
                    >
                      <FaFacebook />
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-gray-700 font-bold uppercase dark:text-white text-xs tracking-wider">Jump to</h3>
                  <div className="mt-3 space-y-2">
                    {userToken ? (
                      ['Home', 'Wishlist', 'Cart', 'Brands', 'Categories'].map(link => (
                        <Link key={link} to={link === 'Home' ? '/' : `/${link.toLowerCase()}`} className="block text-sm text-gray-500 hover:text-emerald-600 transition-colors">{link}</Link>
                      ))
                    ) : (
                      <>
                        <Link to="/login" className="block text-sm text-gray-500 hover:text-emerald-600 transition-colors">Login</Link>
                        <Link to="/register" className="block text-sm text-gray-500 hover:text-emerald-600 transition-colors">Register</Link>
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-gray-700 font-bold uppercase dark:text-white text-xs tracking-wider">Contact</h3>
                  <a href="mailto:freshcart@gmail.com" className="block mt-3 text-sm text-gray-500 hover:text-emerald-600 transition-colors">freshcart@gmail.com</a>
                </div>
              </div>
            </div>
          </div>

          <hr className="h-px my-6 bg-gray-200 border-none dark:bg-gray-700" />

          <div className="text-center text-xs text-gray-400 pb-4">
            <p className="mb-2 italic">"It does not matter how slowly you go as long as you do not stop." – Confucius</p>
            <p>© 2026 Freshcart. All rights reserved.</p>
          </div>

        </div>
      </footer>
    </>
  );
}