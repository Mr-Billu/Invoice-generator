import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Plus, Minus } from 'lucide-react';
import { products } from '../data/products';

const InvoiceForm = ({ onPreview, onBack, initialData }) => {
  const [docType, setDocType] = useState(initialData?.docType || 'quote');
  const [invoiceNum, setInvoiceNum] = useState(initialData?.invoiceNum || '0001');
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);
  
  // Client Info
  const [customerName, setCustomerName] = useState(initialData?.customerName || '');
  const [address, setAddress] = useState(initialData?.address || '');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [email, setEmail] = useState(initialData?.email || '');

  // Products
  const [heater, setHeater] = useState(initialData?.heater || '');
  const [heaterModel, setHeaterModel] = useState(initialData?.heaterModel || '');
  const [heaterQty, setHeaterQty] = useState(initialData?.heaterQty || 1);
  const [flue, setFlue] = useState(initialData?.flue || '');
  
  const [stove, setStove] = useState(initialData?.stove || '');
  const [stoveQty, setStoveQty] = useState(initialData?.stoveQty || 1);
  const [stoveFlue, setStoveFlue] = useState(initialData?.stoveFlue || '');

  // Delivery
  const [deliveryMode, setDeliveryMode] = useState(initialData?.deliveryMode || '');
  const [deliveryPrice, setDeliveryPrice] = useState(initialData?.deliveryPrice || 0);
  const [deliveryComments, setDeliveryComments] = useState(initialData?.deliveryComments || '');
  const [deliveryStreet, setDeliveryStreet] = useState(initialData?.deliveryStreet || '');
  const [deliveryPostcode, setDeliveryPostcode] = useState(initialData?.deliveryPostcode || '');

  // Installation
  const [installation, setInstallation] = useState(initialData?.installation || '');
  const [installationPrice, setInstallationPrice] = useState(initialData?.installationPrice || 0);

  // Extras
  const [extras, setExtras] = useState(initialData?.extras || []);
  const [extraPrices, setExtraPrices] = useState(initialData?.extraPrices || {});

  // Discount
  const [discount, setDiscount] = useState(initialData?.discount || 0);

  // Errors
  const [errors, setErrors] = useState({});

  const getHeaterModels = () => {
    const h = products.heaters.find(h => h.name === heater);
    return h ? h.models : [];
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!date) newErrors.date = 'Date is required';
    if (!customerName.trim()) newErrors.customerName = 'Customer name is required';
    if (!phone.trim()) newErrors.phone = 'Phone is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    
    if (!heater && !stove) newErrors.products = 'Select at least one heater or stove';
    if (!deliveryMode) newErrors.deliveryMode = 'Delivery option is required';
    
    if (deliveryMode === 'Delivery to Address') {
      if (!deliveryStreet) newErrors.deliveryStreet = 'Street address is required';
      if (!deliveryPostcode) newErrors.deliveryPostcode = 'Postcode is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const formData = {
      docType: docType === 'quote' ? 'QUOTATION' : 'INVOICE',
      invoiceNum,
      date,
      customerName,
      address,
      phone,
      email,
      heater,
      heaterModel,
      heaterQty,
      flue,
      stove,
      stoveQty,
      stoveFlue,
      deliveryMode,
      deliveryPrice,
      deliveryComments,
      deliveryStreet,
      deliveryPostcode,
      installation,
      installationPrice,
      extras,
      discount,
    };

    onPreview(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center gap-4"
        >
          <button
            onClick={onBack}
            className="p-2 hover:bg-slate-700 rounded-lg transition text-white transform hover:scale-110 active:scale-95 duration-200"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-4xl font-display font-bold text-white">
            Create {docType === 'quote' ? 'Quotation' : 'Invoice'}
          </h1>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Document Type & Basic Info */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Document Type</h2>
            
            <div className="flex gap-4 mb-8">
              {['quote', 'invoice'].map((type) => (
                <label key={type} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="docType"
                    value={type}
                    checked={docType === type}
                    onChange={(e) => setDocType(e.target.value)}
                    className="w-5 h-5"
                  />
                  <span className="text-lg font-medium text-slate-700 capitalize">{type}</span>
                </label>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {docType === 'quote' ? 'Quote' : 'Invoice'} Number
                </label>
                <input
                  type="text"
                  value={invoiceNum}
                  onChange={(e) => setInvoiceNum(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                />
                {errors.date && <p className="text-red-600 text-sm mt-1">{errors.date}</p>}
              </div>
            </div>
          </div>

          {/* Client Information */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Client Information</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                  placeholder="John Smith"
                />
                {errors.customerName && <p className="text-red-600 text-sm mt-1">{errors.customerName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                  placeholder="123 Main Street, Sydney NSW 2000"
                />
                {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                    placeholder="02 1234 5678"
                  />
                  {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Products</h2>
            
            <div className="space-y-8">
              {/* Heater */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Wood Heater</label>
                <select
                  value={heater}
                  onChange={(e) => {
                    setHeater(e.target.value);
                    setHeaterModel('');
                  }}
                  className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                >
                  <option value="">Select a heater</option>
                  <option value="">None</option>
                  {products.heaters.map((h) => (
                    <option key={h.id} value={h.name}>{h.name} - ${h.price}</option>
                  ))}
                </select>

                {heater && (
                  <div className="mt-4 space-y-4">
                    {getHeaterModels().length > 0 && (
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Model</label>
                        <select
                          value={heaterModel}
                          onChange={(e) => setHeaterModel(e.target.value)}
                          className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                        >
                          <option value="">Select model</option>
                          {getHeaterModels().map((model) => (
                            <option key={model} value={model}>{model}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-slate-700">Quantity:</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setHeaterQty(Math.max(1, heaterQty - 1))}
                          className="p-2 hover:bg-blue-100 rounded transition transform hover:scale-110 active:scale-95 duration-200"
                        >
                          <Minus className="w-4 h-4 text-blue-600" />
                        </button>
                        <span className="w-8 text-center font-semibold text-slate-900">{heaterQty}</span>
                        <button
                          type="button"
                          onClick={() => setHeaterQty(heaterQty + 1)}
                          className="p-2 hover:bg-blue-100 rounded transition transform hover:scale-110 active:scale-95 duration-200"
                        >
                          <Plus className="w-4 h-4 text-blue-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {heater && (
                  <div className="mt-4">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Flue Kit</label>
                    <select
                      value={flue}
                      onChange={(e) => setFlue(e.target.value)}
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                    >
                      <option value="">Select flue kit</option>
                      {products.flueKits.map((f) => (
                        <option key={f.id} value={f.name}>{f.name} - ${f.price}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Stove */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Cooking Stove</label>
                <select
                  value={stove}
                  onChange={(e) => setStove(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                >
                  <option value="">Select a stove</option>
                  <option value="">None</option>
                  {products.stoves.map((s) => (
                    <option key={s.id} value={s.name}>{s.name} - ${s.price}</option>
                  ))}
                </select>

                {stove && (
                  <div className="mt-4 space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-slate-700">Quantity:</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setStoveQty(Math.max(1, stoveQty - 1))}
                          className="p-2 hover:bg-blue-100 rounded transition transform hover:scale-110 active:scale-95 duration-200"
                        >
                          <Minus className="w-4 h-4 text-blue-600" />
                        </button>
                        <span className="w-8 text-center font-semibold text-slate-900">{stoveQty}</span>
                        <button
                          type="button"
                          onClick={() => setStoveQty(stoveQty + 1)}
                          className="p-2 hover:bg-blue-100 rounded transition transform hover:scale-110 active:scale-95 duration-200"
                        >
                          <Plus className="w-4 h-4 text-blue-600" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Stove Flue Kit</label>
                      <select
                        value={stoveFlue}
                        onChange={(e) => setStoveFlue(e.target.value)}
                        className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                      >
                        <option value="">Select flue kit</option>
                        {products.stoveFlueKits.map((f) => (
                          <option key={f.id} value={f.name}>{f.name} - ${f.price}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {errors.products && <p className="text-red-600 text-sm mt-4">{errors.products}</p>}
          </div>

          {/* Delivery */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Delivery Options</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Select Delivery Method</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {products.deliveryOptions.map((opt) => (
                    <div
                      key={opt.id}
                      onClick={() => {
                        setDeliveryMode(opt.name);
                        if (opt.name === 'Pickup at Showroom - Goulburn NSW') {
                          setDeliveryPrice(0);
                        }
                      }}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all transform hover:scale-105 active:scale-95 duration-200 ${
                        deliveryMode === opt.name
                          ? 'border-blue-500 bg-blue-50 shadow-md'
                          : 'border-slate-200 hover:border-blue-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          checked={deliveryMode === opt.name}
                          onChange={() => setDeliveryMode(opt.name)}
                          className="w-5 h-5"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">{opt.name}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {errors.deliveryMode && <p className="text-red-600 text-sm mt-2">{errors.deliveryMode}</p>}
              </div>

              {/* Pickup Option - Show Readonly $0 */}
              {deliveryMode === 'Pickup at Showroom - Goulburn NSW' && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Delivery Charge</label>
                  <input
                    type="text"
                    value="$0.00"
                    readOnly
                    className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg bg-slate-100 text-slate-600 font-semibold cursor-not-allowed"
                  />
                  <p className="text-xs text-slate-600 mt-2">No charge for pickup at showroom</p>
                </div>
              )}

              {/* Delivery Address Option - Show Input Fields */}
              {deliveryMode === 'Delivery to Address' && (
                <div className="space-y-4 bg-blue-50 p-4 rounded-lg border-2 border-blue-300">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Street Address</label>
                    <input
                      type="text"
                      value={deliveryStreet}
                      onChange={(e) => setDeliveryStreet(e.target.value)}
                      placeholder="e.g., 123 Main Street"
                      className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-400 bg-white transition-all duration-200"
                    />
                    {errors.deliveryStreet && <p className="text-red-600 text-sm mt-1">{errors.deliveryStreet}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Postcode</label>
                      <input
                        type="text"
                        value={deliveryPostcode}
                        onChange={(e) => setDeliveryPostcode(e.target.value)}
                        placeholder="e.g., 2000"
                        className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-400 bg-white transition-all duration-200"
                      />
                      {errors.deliveryPostcode && <p className="text-red-600 text-sm mt-1">{errors.deliveryPostcode}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Delivery Charge ($)</label>
                      <input
                        type="number"
                        value={deliveryPrice}
                        onChange={(e) => setDeliveryPrice(parseFloat(e.target.value) || 0)}
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-400 bg-white transition-all duration-200"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Delivery Notes (Optional)</label>
                <textarea
                  value={deliveryComments}
                  onChange={(e) => setDeliveryComments(e.target.value)}
                  placeholder="Any special delivery instructions..."
                  className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 h-20 resize-none hover:border-slate-300 transition-all duration-200"
                />
              </div>
            </div>
          </div>

          {/* Installation (show only for Address delivery) */}
          {deliveryMode && deliveryMode.includes('Address') && (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 hover:shadow-xl transition-shadow duration-300">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Installation Service</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Do you require installation?</label>
                  <select
                    value={installation}
                    onChange={(e) => setInstallation(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                  >
                    <option value="">Select option</option>
                    <option value="Yes">Yes, include installation</option>
                    <option value="No">No, delivery only</option>
                  </select>
                  {errors.installation && <p className="text-red-600 text-sm mt-1">{errors.installation}</p>}
                </div>

                {installation === 'Yes' && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Installation Price ($)</label>
                    <input
                      type="number"
                      value={installationPrice}
                      onChange={(e) => setInstallationPrice(parseFloat(e.target.value) || 0)}
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Discount */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Additional Details</h2>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Discount Amount ($)</label>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
                placeholder="0.00"
                className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 pb-8">
            <button
              type="submit"
              className="flex-1 py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
            >
              Preview & Generate PDF
            </button>
          </div>
        </motion.form>
      </div>
    </motion.div>
  );
};

export default InvoiceForm;
