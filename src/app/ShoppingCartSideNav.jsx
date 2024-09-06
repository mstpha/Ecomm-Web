import React, { useState, forwardRef } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import emailjs from 'emailjs-com';

const ShoppingCartSideNav = forwardRef(({ isOpen, setIsOpen, cartItems, updateCartItem, removeCartItem }, ref) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', phoneNumber: '', address: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleConfirm = async (e) => {
    e.preventDefault();
    const itemsList = cartItems?.map(item => `${item.name} x${item.quantity} prix: ${item.price} x${item.quantity}=${item.price*item.quantity} `).join('\n');
    try {
      await emailjs.send(
        'service_rpfwwoe',
        'template_5i5u9zk',
        {
          to_email: 'benmstphaadem@gmail.com',
          order_items: itemsList,
          customer_name: formData.fullName,
          customer_phone: formData.phoneNumber,
          customer_address: formData.address,
        },
        'T35n8dyVRSaLvgNsH'
      );
      alert('Commande confirmée!');
      setShowConfirmModal(false);
      setIsOpen(false);
      // Clear cart here
    } catch (error) {
      console.error('Failed to send email:', error);
      alert('Erreur lors de la confirmation de la commande. Veuillez réessayer.');
    }
  };

  return (
    <>
      <div
        ref={ref}
        className={`fixed top-0 right-0 h-full w-64 bg-[#4A3C31] text-[#F5F2E9] transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <X
          className="absolute top-4 right-4 cursor-pointer"
          onClick={() => setIsOpen(false)}
        />
        <h2 className="text-2xl font-bold p-4">Panier</h2>
        <ul className="mt-8 px-4">
          {cartItems?.map((item) => (
            <li key={item.id} className="mb-4 flex items-center justify-between">
              <span>{item.name}</span>
              <div className="flex items-center">
                <button onClick={() => updateCartItem(item.id, item.quantity - 1)}>
                  <Minus size={16} />
                </button>
                <span className="mx-2">{item.quantity}</span>
                <button onClick={() => updateCartItem(item.id, item.quantity + 1)}>
                  <Plus size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setShowConfirmModal(true)}
          className="absolute bottom-4 left-4 right-4 bg-[#1A9D8F] text-white font-bold py-2 px-4 rounded"
        >
          Confirmer
        </button>
      </div>

      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-sm w-11/12">
            <h2 className="text-xl font-bold mb-3">Confirmer la commande</h2>
            <form onSubmit={handleConfirm}>
              <input
                type="text"
                name="fullName"
                placeholder="Nom complet"
                value={formData.fullName}
                onChange={handleInputChange}
                className="mb-2 w-full p-2 border rounded"
                required
              />
              <input
                type="tel"
                name="phoneNumber"
                placeholder="Numéro de téléphone"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="mb-2 w-full p-2 border rounded"
                required
              />
              <textarea
                name="address"
                placeholder="Adresse"
                value={formData.address}
                onChange={handleInputChange}
                className="mb-2 w-full p-2 border rounded"
                required
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="mr-2 px-4 py-2 bg-gray-300 rounded"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#1A9D8F] text-white rounded"
                >
                  Confirmer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
});

export default ShoppingCartSideNav;