const HISTORY_KEY = 'invoice_history';

export const getHistory = () => {
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading history:', e);
    return [];
  }
};

export const saveInvoice = (invoice) => {
  try {
    const history = getHistory();
    const existingIndex = history.findIndex(item => item.id === invoice.id);
    
    if (existingIndex !== -1) {
      history[existingIndex] = { ...history[existingIndex], ...invoice, updatedAt: new Date().toISOString() };
    } else {
      history.push({ ...invoice, createdAt: new Date().toISOString(), id: Date.now().toString() });
    }
    
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    return history;
  } catch (e) {
    console.error('Error saving invoice:', e);
    return [];
  }
};

export const deleteInvoice = (id) => {
  try {
    const history = getHistory().filter(item => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    return history;
  } catch (e) {
    console.error('Error deleting invoice:', e);
    return getHistory();
  }
};

export const searchInvoices = (query, filterType = 'all') => {
  const history = getHistory();
  const q = query.toLowerCase();
  
  return history.filter(item => {
    const matchesType = filterType === 'all' || item.docType === filterType;
    const matchesSearch = !q || 
      item.customerName.toLowerCase().includes(q) || 
      item.invoiceNum.toLowerCase().includes(q);
    
    return matchesType && matchesSearch;
  });
};
