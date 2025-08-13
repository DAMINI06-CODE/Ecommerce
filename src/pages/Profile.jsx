import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';
import { FaBoxOpen, FaMapMarkerAlt, FaCreditCard, FaHeart, FaHeadphones, FaPlus, FaEdit, FaTrash, FaStar } from 'react-icons/fa';
import api from '../api/axios';

export default function Profile() {
  const { user, updateProfile, refreshProfile, logout } = useContext(AuthContext);
  const { show } = useToast();
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [addressEditing, setAddressEditing] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({
    name: '',
    line1: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
    phone: '',
    isDefault: false
  });
  const [editingAddressId, setEditingAddressId] = useState(null);

  useEffect(() => {
    if (user) {
      const addressValue = typeof user.address === 'object' 
        ? `${user.address.line1 || ''} ${user.address.city || ''} ${user.address.state || ''} ${user.address.country || ''}`.trim()
        : user.address || '';
      setForm({ name: user.name || '', email: user.email || '', address: addressValue });
    }
  }, [user]);

  if (!user) return (
    <div className="max-w-3xl mx-auto p-6 text-center">
      <p className="mb-2">You must login to view profile.</p>
      <a href="/login" className="text-purple-700 underline">Go to Login</a>
    </div>
  );

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async () => {
    try {
      if (!form.name || !form.email) {
        show('Name and email are required', 'error');
        return;
      }
      setSaving(true);
      const addressValue = typeof form.address === 'object' 
        ? `${form.address.line1 || ''} ${form.address.city || ''} ${form.address.state || ''} ${form.address.country || ''}`.trim()
        : form.address;
      await updateProfile({ name: form.name, email: form.email, address: addressValue });
      await refreshProfile();
      setEditing(false);
      show('Profile updated', 'success');
    } catch (err) {
      show(err.response?.data?.message || 'Update error', 'error');
    } finally {
      setSaving(false);
    }
  };

  const useCurrentLocation = async () => {
    if (!navigator.geolocation) return show('Geolocation not supported', 'error');
    
    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });
      
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
        const data = await r.json();
      
      const addressData = {
        name: 'Current Location',
        line1: data.address?.road || data.address?.house_number || '',
        city: data.address?.city || data.address?.town || data.address?.village || '',
        state: data.address?.state || '',
        country: data.address?.country || '',
        pincode: data.address?.postcode || '',
        phone: '',
        isDefault: true,
        lat,
        lon
      };
      
      await addNewAddress(addressData);
      show('Current location saved as delivery address', 'success');
    } catch (err) {
      show('Failed to get current location', 'error');
    }
  };

  const addNewAddress = async (addressData) => {
    try {
      await api.post('/profile/addresses', addressData);
      await refreshProfile();
    } catch (err) {
      show('Failed to save address', 'error');
    }
  };

  const updateAddress = async (addressId, addressData) => {
    try {
      await api.put(`/profile/addresses/${addressId}`, addressData);
      await refreshProfile();
    } catch (err) {
      show('Failed to update address', 'error');
    }
  };

  const deleteAddress = async (addressId) => {
    try {
      await api.delete(`/profile/addresses/${addressId}`);
        await refreshProfile();
      show('Address deleted', 'success');
    } catch (err) {
      show('Failed to delete address', 'error');
    }
  };

  const handleAddressSubmit = async () => {
    if (!addressForm.name || !addressForm.line1 || !addressForm.city) {
      show('Please fill in required fields', 'error');
      return;
    }

    try {
      if (editingAddressId) {
        await updateAddress(editingAddressId, addressForm);
        show('Address updated', 'success');
      } else {
        await addNewAddress(addressForm);
        show('Address added', 'success');
      }
      
      setShowAddressForm(false);
      setAddressForm({
        name: '',
        line1: '',
        city: '',
        state: '',
        country: '',
        pincode: '',
        phone: '',
        isDefault: false
      });
      setEditingAddressId(null);
    } catch (err) {
      show('Failed to save address', 'error');
    }
  };

  const editAddress = (address) => {
    setAddressForm({
      name: address.name || '',
      line1: address.line1 || '',
      city: address.city || '',
      state: address.state || '',
      country: address.country || '',
      pincode: address.pincode || '',
      phone: address.phone || '',
      isDefault: address.isDefault || false
    });
    setEditingAddressId(address._id);
    setShowAddressForm(true);
  };

  const initials = (user.name || 'U').split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase();

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-fuchsia-600 text-white">
        <div className="p-6 md:p-8 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/90 text-rose-700 grid place-items-center text-xl font-bold">
            {initials}
          </div>
          <div>
            <div className="text-xl font-semibold">Hello, {user.name || 'User'}</div>
            <div className="text-white/90 text-sm">{user.email}</div>
          </div>
          <button onClick={logout} className="ml-auto bg-white text-rose-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition">Logout</button>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 md:p-6 bg-white/10">
          <Link to="/orders" className="bg-white/20 hover:bg-white/30 rounded-xl p-3 text-center">
            <FaBoxOpen className="mx-auto mb-2" />
            <div className="text-sm font-medium">My Orders</div>
          </Link>
          <button onClick={useCurrentLocation} className="bg-white/20 hover:bg-white/30 rounded-xl p-3 text-center">
            <FaMapMarkerAlt className="mx-auto mb-2" />
            <div className="text-sm font-medium">Use current location</div>
          </button>
          <Link to="/wishlist" className="bg-white/20 hover:bg-white/30 rounded-xl p-3 text-center">
            <FaHeart className="mx-auto mb-2" />
            <div className="text-sm font-medium">Wishlist</div>
          </Link>
          <button className="bg-white/20 rounded-xl p-3 text-center cursor-not-allowed opacity-70">
            <FaHeadphones className="mx-auto mb-2" />
            <div className="text-sm font-medium">Help & support</div>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Address Management */}
        <section className="md:col-span-1 bg-white rounded-xl border shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Delivery Addresses</h2>
            <button 
              onClick={() => {
                setShowAddressForm(true);
                setEditingAddressId(null);
                setAddressForm({
                  name: '',
                  line1: '',
                  city: '',
                  state: '',
                  country: '',
                  pincode: '',
                  phone: '',
                  isDefault: false
                });
              }}
              className="text-sm px-3 py-1.5 rounded bg-purple-600 text-white flex items-center gap-1"
            >
              <FaPlus className="w-3 h-3" />
              Add New
            </button>
          </div>

          {/* Address List */}
          <div className="space-y-3">
            {user.addresses && user.addresses.length > 0 ? (
              user.addresses.map((address) => (
                <div key={address._id} className="border rounded-lg p-3 relative">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{address.name}</span>
                        {address.isDefault && (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                            <FaStar className="w-3 h-3" />
                            Default
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div>{address.line1}</div>
                        <div>{address.city}, {address.state} {address.pincode}</div>
                        <div>{address.country}</div>
                        {address.phone && <div>Phone: {address.phone}</div>}
                      </div>
                    </div>
                    <div className="flex gap-1 ml-2">
                      <button
                        onClick={() => editAddress(address)}
                        className="p-1 text-gray-500 hover:text-blue-600"
                      >
                        <FaEdit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteAddress(address._id)}
                        className="p-1 text-gray-500 hover:text-red-600"
                      >
                        <FaTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-gray-500">
                <FaMapMarkerAlt className="mx-auto text-2xl mb-2" />
                <p>No addresses saved</p>
                <p className="text-sm">Add your first delivery address</p>
              </div>
            )}
          </div>

          {/* Address Form Modal */}
          {showAddressForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl p-6 w-full max-w-md">
                <h3 className="text-lg font-semibold mb-4">
                  {editingAddressId ? 'Edit Address' : 'Add New Address'}
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address Name *</label>
                    <input
                      type="text"
                      value={addressForm.name}
                      onChange={(e) => setAddressForm({...addressForm, name: e.target.value})}
                      placeholder="Home, Office, etc."
                      className="w-full border rounded px-3 py-2"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 1 *</label>
                    <input
                      type="text"
                      value={addressForm.line1}
                      onChange={(e) => setAddressForm({...addressForm, line1: e.target.value})}
                      placeholder="Street address"
                      className="w-full border rounded px-3 py-2"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                    <input
                      type="text"
                      value={addressForm.city}
                      onChange={(e) => setAddressForm({...addressForm, city: e.target.value})}
                      placeholder="City"
                      className="w-full border rounded px-3 py-2"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                      <input
                        type="text"
                        value={addressForm.state}
                        onChange={(e) => setAddressForm({...addressForm, state: e.target.value})}
                        placeholder="State"
                        className="w-full border rounded px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                      <input
                        type="text"
                        value={addressForm.pincode}
                        onChange={(e) => setAddressForm({...addressForm, pincode: e.target.value})}
                        placeholder="Pincode"
                        className="w-full border rounded px-3 py-2"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                    <input
                      type="text"
                      value={addressForm.country}
                      onChange={(e) => setAddressForm({...addressForm, country: e.target.value})}
                      placeholder="Country"
                      className="w-full border rounded px-3 py-2"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={addressForm.phone}
                      onChange={(e) => setAddressForm({...addressForm, phone: e.target.value})}
                      placeholder="Phone number"
                      className="w-full border rounded px-3 py-2"
                    />
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="isDefault"
                      checked={addressForm.isDefault}
                      onChange={(e) => setAddressForm({...addressForm, isDefault: e.target.checked})}
                      className="mr-2"
                    />
                    <label htmlFor="isDefault" className="text-sm text-gray-700">
                      Set as default delivery address
                    </label>
                  </div>
                </div>
                
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => {
                      setShowAddressForm(false);
                      setEditingAddressId(null);
                    }}
                    className="flex-1 px-4 py-2 border rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddressSubmit}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg"
                  >
                    {editingAddressId ? 'Update' : 'Add'} Address
          </button>
        </div>
              </div>
            </div>
          )}
        </section>

        {/* Account details card */}
        <section className="md:col-span-2 bg-white rounded-xl border shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Account details</h2>
            {!editing ? (
              <button onClick={() => setEditing(true)} className="px-3 py-1.5 rounded bg-purple-600 text-white">Edit</button>
            ) : (
              <div className="flex gap-2">
                <button onClick={()=>{ 
                  const addressValue = typeof user.address === 'object' 
                    ? `${user.address.line1 || ''} ${user.address.city || ''} ${user.address.state || ''} ${user.address.country || ''}`.trim()
                    : user.address || '';
                  setForm({ name: user.name || '', email: user.email || '', address: addressValue }); 
                  setEditing(false); 
                }} className="px-3 py-1.5 rounded bg-gray-200">Cancel</button>
                <button onClick={save} disabled={saving} className="px-3 py-1.5 rounded bg-purple-600 text-white">{saving ? 'Saving...' : 'Save'}</button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="text-sm text-gray-600">Full name</label>
              <input name="name" disabled={!editing} value={form.name} onChange={handleChange} className={`mt-1 w-full border rounded px-3 py-2 ${editing ? 'bg-white' : 'bg-gray-50'}`} />
            </div>
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input name="email" type="email" disabled={!editing} value={form.email} onChange={handleChange} className={`mt-1 w-full border rounded px-3 py-2 ${editing ? 'bg-white' : 'bg-gray-50'}`} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
