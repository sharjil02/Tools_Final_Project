import { useContext, useEffect, useState } from 'react';
import { cartContext } from '../../context/Cart/Cart';
import { Link } from 'react-router-dom';
import Spinner from '../../components/Spinner/Spinner';

export default function Cart() {
  const { getProducts, deleteProduct, updateProductQuantity } =
    useContext(cartContext);

  const [data, setData] = useState(null);

  const handleDeleteProduct = async (id) => {
    await deleteProduct(id);
    main();
  };

  const handleUpdateProductQuantity = async (id, quantity) => {
    if (quantity < 1) return;
    await updateProductQuantity(id, quantity);
    main();
  };

  async function main() {
    const data = await getProducts();
    setData(data);
  }

  useEffect(() => {
    main();
  }, []);

  return (
    /* Changed: Background color for the whole page section */
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 py-10">
      <div className="container mx-auto px-4 flex flex-wrap gap-8">
        
        {/* Table Container - Pure white background to pop against the slate-50 */}
        <div className="relative overflow-hidden bg-white dark:bg-gray-800 shadow-sm border border-slate-200 dark:border-gray-700 sm:rounded-2xl w-full lg:flex-1">
          <table className="w-full text-sm text-left text-slate-600 dark:text-gray-400">
            <thead className="text-xs text-slate-500 uppercase bg-slate-100/50 dark:bg-gray-700 border-b border-slate-200 dark:border-gray-600">
              <tr>
                <th scope="col" className="px-6 py-4">Product</th>
                <th scope="col" className="px-6 py-4"></th>
                <th scope="col" className="px-6 py-4 text-center">Quantity</th>
                <th scope="col" className="px-6 py-4">Price</th>
                <th scope="col" className="px-6 py-4">Action</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-slate-100 dark:divide-gray-700">
              {data ? (
                data.products.length === 0 ? (
                  <tr>
                    {/* Changed: Light gray background for empty state */}
                    <td colSpan={5} className="text-center py-24 bg-slate-50/50 dark:bg-gray-800/50">
                      <div className="flex flex-col items-center">
                        <i className="fas fa-shopping-basket text-6xl text-slate-200 mb-4"></i>
                        <p className="text-xl font-semibold text-slate-400">Your cart is empty</p>
                        <Link to="/" className="mt-4 text-emerald-600 font-medium hover:underline">Continue Shopping</Link>
                      </div>
                    </td>
                  </tr>
                ) : (
                  data.products.map((product) => (
                    <tr key={product._id} className="hover:bg-slate-50/80 dark:hover:bg-gray-700 transition-colors">
                      <td className="px-6 py-4 w-32">
                        <Link to={`/product/${product.product._id}`}>
                          <img
                            src={product.product.imageCover}
                            className="w-20 h-20 object-cover rounded-xl border border-slate-100 shadow-sm"
                            alt={product.product.title}
                          />
                        </Link>
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">
                        <Link to={`/product/${product.product._id}`} className="hover:text-emerald-600">
                          {product.product.title}
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() => handleUpdateProductQuantity(product.product._id, product.count - 1)}
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-slate-200 bg-white hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all shadow-sm"
                          >
                            <i className="fas fa-minus text-xs"></i>
                          </button>
                          <span className="text-base font-bold w-6 text-center">{product.count}</span>
                          <button
                            onClick={() => handleUpdateProductQuantity(product.product._id, product.count + 1)}
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-slate-200 bg-white hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all shadow-sm"
                          >
                            <i className="fas fa-plus text-xs"></i>
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-900 dark:text-emerald-400">
                        EGP {product.price * product.count}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDeleteProduct(product.product._id)}
                          className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                )
              ) : (
                <tr>
                  <td colSpan="5" className="py-20 text-center"><Spinner /></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Summary Card - Pure white background */}
        <div className="w-full lg:w-96">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-slate-200 dark:border-gray-700 p-6 sticky top-10">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span>EGP {data?.totalCartPrice || 0}</span>
              </div>
              <div className="flex justify-between text-slate-500 border-b border-slate-100 pb-4">
                <span>Shipping</span>
                <span className="text-emerald-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-lg font-bold text-slate-800 dark:text-white">Total</span>
                <span className="text-2xl font-black text-emerald-700">EGP {data?.totalCartPrice || 0}</span>
              </div>
            </div>

            <Link
              to={`/checkout/${data?._id}`}
              className="block w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white text-center font-bold rounded-xl shadow-lg shadow-emerald-200 dark:shadow-none transition-transform active:scale-95"
            >
              Checkout Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}