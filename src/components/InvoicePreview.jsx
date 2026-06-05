import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Download, Mail, Save } from 'lucide-react';
import { generatePDF, downloadPDF } from '../utils/pdfGenerator';
import { saveInvoice } from '../utils/storage';
import { products } from '../data/products';

const InvoicePreview = ({ data, onBack }) => {
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const printRef = useRef();

  const getProductPrice = (name, type) => {
    const allProducts = {
      heaters: products.heaters,
      stoves: products.stoves,
      flues: [...products.flueKits, ...products.stoveFlueKits],
    };
    
    const product = allProducts[type]?.find(p => p.name === name);
    return product?.price || 0;
  };

  const heaterPrice = data.heater ? getProductPrice(data.heater, 'heaters') : 0;
  const stovePrice = data.stove ? getProductPrice(data.stove, 'stoves') : 0;
  const fluePrice = data.flue ? getProductPrice(data.flue, 'flues') : 0;
  const stoveFluePrice = data.stoveFlue ? getProductPrice(data.stoveFlue, 'flues') : 0;

  const subtotal = 
    (heaterPrice * data.heaterQty) +
    fluePrice +
    (stovePrice * data.stoveQty) +
    stoveFluePrice;

  const deliveryCharge = parseFloat(data.deliveryPrice) || 0;
  const installationCharge = data.installation === 'Yes' ? parseFloat(data.installationPrice) || 0 : 0;
  const discountAmount = parseFloat(data.discount) || 0;
  
  const total = subtotal + deliveryCharge + installationCharge - discountAmount;

  const handleDownloadAndSave = async () => {
    setLoading(true);
    setSuccessMsg('');
    try {
      const pdf = await generatePDF(printRef.current, `${data.docType}_${data.invoiceNum}.pdf`);
      downloadPDF(pdf, `${data.docType}_${data.invoiceNum}.pdf`);
      
      saveInvoice({
        invoiceNum: data.invoiceNum,
        customerName: data.customerName,
        date: data.date,
        docType: data.docType === 'QUOTATION' ? 'quote' : 'invoice',
        phone: data.phone,
        total: total.toFixed(2),
        data: JSON.stringify(data),
      });

      setSuccessMsg('✓ PDF downloaded and saved successfully!');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailCustomer = async () => {
    setLoading(true);
    try {
      const pdf = await generatePDF(printRef.current);
      
      saveInvoice({
        invoiceNum: data.invoiceNum,
        customerName: data.customerName,
        date: data.date,
        docType: data.docType === 'QUOTATION' ? 'quote' : 'invoice',
        phone: data.phone,
        total: total.toFixed(2),
        data: JSON.stringify(data),
      });

      setSuccessMsg(`✓ Email ready to send to ${data.email} with PDF attached!`);
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-slate-700 rounded-lg transition text-white transform hover:scale-110 active:scale-95"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h1 className="text-4xl font-display font-bold text-white">
              {data.docType} Preview
            </h1>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-3 mb-8"
        >
          <button
            onClick={handleDownloadAndSave}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-60 transform hover:scale-105 active:scale-95 duration-200"
          >
            <Download className="w-5 h-5" />
            {loading ? 'Processing...' : 'Download PDF & Save'}
          </button>
          <button
            onClick={handleEmailCustomer}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-60 transform hover:scale-105 active:scale-95 duration-200"
          >
            <Mail className="w-5 h-5" />
            Email to Customer
          </button>
        </motion.div>

        {/* Success Message */}
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-8 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded-lg shadow-lg"
          >
            {successMsg}
          </motion.div>
        )}

        {/* Printable Area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          ref={printRef}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-8 printable-area"
        >
          {/* Header with Logo */}
          <div className="flex justify-between items-start border-b-4 border-blue-600 pb-8">
            <div>
              <h1 className="text-4xl font-display font-bold text-slate-900">
                {data.docType}
              </h1>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                #{data.invoiceNum}
              </p>
              <div className="text-sm text-slate-600 mt-4 space-y-1">
                <p><strong>Date:</strong> {new Date(data.date).toLocaleDateString()}</p>
                <p><strong>Valid:</strong> 30 Days from date</p>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">Wood Cookers</h2>
              <p className="text-sm text-slate-700 space-y-1">
                <div>66 Sydney Rd, Goulburn NSW 2580</div>
                <div>ABN: 66 154 665 139</div>
                <div>sales@woodcookers.com.au</div>
                <div>02 4860 3333</div>
              </p>
            </div>
          </div>

          {/* Client Info */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Bill To:</h3>
              <div className="text-sm text-slate-700 space-y-1">
                <p><strong>{data.customerName}</strong></p>
                <p>{data.phone}</p>
                <p>{data.email}</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Delivery To:</h3>
              <div className="text-sm text-slate-700 space-y-1">
                {data.deliveryMode === 'Delivery to Address' ? (
                  <>
                    <p>{data.deliveryStreet}</p>
                    <p>{data.deliveryPostcode}</p>
                  </>
                ) : (
                  <>
                    <p>Pickup at Showroom</p>
                    <p>66 Sydney Rd, Goulburn NSW 2580</p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Line Items</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-slate-300 bg-slate-50">
                  <th className="text-left py-3 px-2 text-slate-900 font-semibold">Description</th>
                  <th className="text-center py-3 px-2 text-slate-900 font-semibold">Qty</th>
                  <th className="text-right py-3 px-2 text-slate-900 font-semibold">Unit Price</th>
                  <th className="text-right py-3 px-2 text-slate-900 font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {data.heater && (
                  <tr className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="py-3 px-2 text-slate-700">
                      {data.heater}
                      {data.heaterModel && ` - ${data.heaterModel}`}
                    </td>
                    <td className="text-center py-3 px-2">{data.heaterQty}</td>
                    <td className="text-right py-3 px-2">${heaterPrice.toFixed(2)}</td>
                    <td className="text-right py-3 px-2 font-semibold">${(heaterPrice * data.heaterQty).toFixed(2)}</td>
                  </tr>
                )}
                {data.flue && (
                  <tr className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="py-3 px-2 text-slate-700">Flue Kit: {data.flue}</td>
                    <td className="text-center py-3 px-2">1</td>
                    <td className="text-right py-3 px-2">${fluePrice.toFixed(2)}</td>
                    <td className="text-right py-3 px-2 font-semibold">${fluePrice.toFixed(2)}</td>
                  </tr>
                )}
                {data.stove && (
                  <tr className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="py-3 px-2 text-slate-700">{data.stove}</td>
                    <td className="text-center py-3 px-2">{data.stoveQty}</td>
                    <td className="text-right py-3 px-2">${stovePrice.toFixed(2)}</td>
                    <td className="text-right py-3 px-2 font-semibold">${(stovePrice * data.stoveQty).toFixed(2)}</td>
                  </tr>
                )}
                {data.stoveFlue && (
                  <tr className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="py-3 px-2 text-slate-700">Stove Flue Kit: {data.stoveFlue}</td>
                    <td className="text-center py-3 px-2">1</td>
                    <td className="text-right py-3 px-2">${stoveFluePrice.toFixed(2)}</td>
                    <td className="text-right py-3 px-2 font-semibold">${stoveFluePrice.toFixed(2)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pricing Summary */}
          <div className="flex justify-end">
            <div className="w-80 space-y-2 text-sm bg-slate-50 p-6 rounded-lg border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-700">Subtotal:</span>
                <span className="font-semibold text-slate-900">${subtotal.toFixed(2)}</span>
              </div>
              {deliveryCharge > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-700">{data.deliveryMode === 'Delivery to Address' ? 'Delivery Charge' : 'Pickup'}:</span>
                  <span className="font-semibold text-slate-900">${deliveryCharge.toFixed(2)}</span>
                </div>
              )}
              {installationCharge > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-700">Installation:</span>
                  <span className="font-semibold text-slate-900">${installationCharge.toFixed(2)}</span>
                </div>
              )}
              {discountAmount > 0 && (
                <div className="flex justify-between text-orange-600">
                  <span>Discount:</span>
                  <span className="font-semibold">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-2xl font-bold text-blue-600 border-t-2 border-slate-300 pt-3 mt-3">
                <span>TOTAL:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 text-xs text-slate-600">
            <h4 className="font-semibold text-slate-900 mb-3">Terms & Conditions</h4>
            <ul className="space-y-2">
              <li>• Prices are valid for 30 days from the date of this {data.docType.toLowerCase()}</li>
              <li>• A 50% deposit is required to secure your order</li>
              <li>• All products are subject to availability</li>
              <li>• Delivery and installation charges are estimates and may vary</li>
              <li>• All work is completed to Australian Building Standards</li>
            </ul>
          </div>

          {/* Signature Area */}
          <div className="border-t-2 border-slate-300 pt-8 grid grid-cols-2 gap-12">
            <div>
              <p className="text-sm text-slate-600 mb-12">Prepared by: ___________________</p>
              <p className="text-sm text-slate-600">Date: ___________________</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-12">Customer Signature: ___________________</p>
              <p className="text-sm text-slate-600">Date: ___________________</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default InvoicePreview;
