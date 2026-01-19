import { useFormik } from 'formik';
import axios from 'axios';
import * as Yup from 'yup';
import { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { cartContext } from '../../context/Cart/Cart';
import { authContext } from '../../context/Auth/Auth';
import Swal from 'sweetalert2';

export default function Checkout() {
  const [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const { emptyCart } = useContext(cartContext);
  const { userToken } = useContext(authContext);

  const buttonProps = {
    type: 'submit',
    className:
      'w-full text-white bg-emerald-600 hover:bg-emerald-700 focus:ring-4 focus:outline-none focus:ring-emerald-300 font-bold rounded-xl text-md px-5 py-3 text-center transition-all active:scale-95 disabled:bg-slate-300 disabled:cursor-not-allowed',
  };

  function handleCheckout(data) {
    setIsLoading(true);

    axios
      .post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${id}?url=${window.location.origin}`,
        { shippingAddress: data },
        { headers: { token: userToken } }
      )
      .then((response) => {
        setIsLoading(false);

        if (response.data.status === 'success') {
          Swal.fire({
            icon: 'success',
            title: 'Order Confirmed!',
            text: 'Your order has been placed successfully.',
            confirmButtonColor: '#059669',
          }).then(() => {
            emptyCart();
            navigate('/');
          });
        }
      })
      .catch(() => {
        setIsLoading(false);
        Swal.fire({
          icon: 'error',
          title: 'Checkout Failed',
          text: 'Please check your connection and try again.',
          confirmButtonColor: '#dc2626',
        });
      });
  }

  const validationSchema = Yup.object({
    city: Yup.string()
      .required('City is required')
      .min(3, 'City must be at least 3 characters'),

    details: Yup.string()
      .required('Address details are required'),

    phone: Yup.string()
      .required('Phone number is required')
      .matches(/^[0-9]{11}$/, 'Phone number must be exactly 11 digits'),
  });

  const formik = useFormik({
    initialValues: {
      city: '',
      details: '',
      phone: '',
    },
    validationSchema,
    onSubmit: handleCheckout,
  });

  return (
    <>
      <Helmet>
        <title>Checkout</title>
      </Helmet>

      <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-slate-800">Checkout</h1>
            <p className="text-slate-500 mt-2">
              Enter your shipping information
            </p>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-6">
            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Detailed Address
              </label>
              <input
                type="text"
                {...formik.getFieldProps('details')}
                placeholder="Street name, Building No."
                className={`w-full p-3 rounded-xl border outline-none ${
                  formik.touched.details && formik.errors.details
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-slate-200 focus:ring-2 focus:ring-emerald-500'
                }`}
              />
              {formik.touched.details && formik.errors.details && (
                <p className="text-red-600 text-xs mt-1">
                  {formik.errors.details}
                </p>
              )}
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                City
              </label>
              <input
                type="text"
                {...formik.getFieldProps('city')}
                placeholder="City name"
                className={`w-full p-3 rounded-xl border outline-none ${
                  formik.touched.city && formik.errors.city
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-slate-200 focus:ring-2 focus:ring-emerald-500'
                }`}
              />
              {formik.touched.city && formik.errors.city && (
                <p className="text-red-600 text-xs mt-1">
                  {formik.errors.city}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Phone Number
              </label>
              <div className="relative">
                <input
                  type="tel"
                  maxLength="11"
                  placeholder="01XXXXXXXXX"
                  value={formik.values.phone}
                  onBlur={formik.handleBlur}
                  onChange={(e) => {
                    const onlyNums = e.target.value.replace(/[^0-9]/g, '');
                    formik.setFieldValue('phone', onlyNums);
                  }}
                  className={`w-full p-3 rounded-xl border outline-none font-mono text-lg tracking-wider ${
                    formik.touched.phone && formik.errors.phone
                      ? 'border-red-500 ring-1 ring-red-500'
                      : 'border-slate-200 focus:ring-2 focus:ring-emerald-500'
                  }`}
                />
                <span className="absolute right-3 top-3.5 text-xs font-bold text-slate-300">
                  {formik.values.phone.length}/11
                </span>
              </div>
              {formik.touched.phone && formik.errors.phone && (
                <p className="text-red-600 text-xs mt-1">
                  {formik.errors.phone}
                </p>
              )}
            </div>

            <button
              {...buttonProps}
              disabled={isLoading || formik.values.phone.length !== 11}
            >
              {isLoading ? (
                <i className="fa-solid fa-circle-notch animate-spin text-xl"></i>
              ) : (
                'Confirm Order'
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
