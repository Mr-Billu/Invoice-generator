import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Trash2, Eye } from 'lucide-react';
import { getHistory, deleteInvoice } from '../utils/storage';

const History = ({ onBack, onView }) => {
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allHistory = useMemo(() => getHistory(), []);

  const filteredHistory = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return allHistory.filter((item) => {
      const matchesType = filterType === 'all' || item.docType === filterType;
      const matchesSearch = !q || 
        item.customerName.toLowerCase().includes(q) ||
        item.invoiceNum.toLowerCase().includes(q);
      return matchesType && matchesSearch;
    });
  }, [allHistory, filterType, searchQuery]);

  const handleDelete = (id) => {
    if (window.confirm('Delete this record?')) {
      deleteInvoice(id);
      window.location.reload();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8"
    >
      <div className="max-w-6xl mx-auto">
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
            Invoice History
          </h1>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 mb-8 hover:shadow-xl transition-shadow duration-300"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Search by Name or Number
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search invoices..."
                className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-slate-300 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Filter by Type
              </label>
              <div className="flex gap-2">
                {['all', 'invoice', 'quote'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all transform hover:scale-105 active:scale-95 ${
                      filterType === type
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* History List */}
        {filteredHistory.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <svg className="w-16 h-16 text-slate-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <h3 className="text-xl font-semibold text-slate-300 mb-2">No records found</h3>
            <p className="text-slate-400">Start creating invoices to see them here</p>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {filteredHistory.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 hover:shadow-xl hover:scale-102 transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    {/* Type Badge */}
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                      item.docType === 'invoice'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {item.docType.toUpperCase()}
                    </span>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-900 truncate">
                        {item.customerName}
                      </h3>
                      <div className="text-sm text-slate-600 mt-1 space-y-1">
                        <p>#{item.invoiceNum} • {item.date}</p>
                        <p>{item.phone}</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => onView(JSON.parse(item.data))}
                      className="p-2 hover:bg-blue-100 rounded-lg text-blue-600 hover:text-blue-700 transition-all transform hover:scale-110 active:scale-95 duration-200 font-medium"
                      title="View"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 hover:bg-red-100 rounded-lg text-red-600 hover:text-red-700 transition-all transform hover:scale-110 active:scale-95 duration-200 font-medium"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default History;
