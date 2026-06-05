// Dummy Product Data
export const products = {
  heaters: [
    { id: 1, name: 'Charnwood Country 12' , price: 3500, models: ['Compact', 'Standard', 'Large'] },
    { id: 2, name: 'Pacific Energy Neo 1750', price: 4200, models: ['Classic', 'Modern'] },
    { id: 3, name: 'True North Furnace', price: 3800, models: ['Deluxe', 'Premium'] },
    { id: 4, name: 'Yunca Urban Air', price: 4800, models: ['Small', 'Medium', 'Large'] },
    { id: 5, name: 'Jarrahdale Firemaster', price: 3200, models: ['Standard', 'XL'] },
    { id: 6, name: 'Esse Ironheart', price: 4500, models: ['Traditional', 'Contemporary'] },
    { id: 7, name: 'Tilting Stove Heritage', price: 3900, models: ['Classic', 'Premium'] },
  ],

  stoves: [
    { id: 1, name: 'JA Robys Heritage', price: 2800, models: ['Small', 'Large'] },
    { id: 2, name: 'JA Robys Ultra', price: 3200, models: ['Standard', 'Pro'] },
    { id: 3, name: 'Victoria Traditional', price: 2500, models: ['Compact'] },
    { id: 4, name: 'Victoria Modern Max', price: 3500, models: ['Standard', 'XL'] },
    { id: 5, name: 'AGA Rayburn', price: 5000, models: ['2 Oven', '3 Oven'] },
    { id: 6, name: 'Everhot', price: 4800, models: ['90cm', '120cm'] },
  ],

  flueKits: [
    { id: 1, name: 'Triple Skin Flue Kit', price: 750 },
    { id: 2, name: 'Insulated Flue Kit', price: 1150 },
    { id: 3, name: 'Fully Insulated RSF Flue Kit', price: 1250 },
    { id: 4, name: 'Stainless Steel Flue Kit', price: 900 },
  ],

  stoveFlueKits: [
    { id: 1, name: 'Triple Skin Flue Kit', price: 750 },
    { id: 2, name: 'Insulated Flue Kit', price: 1150 },
    { id: 3, name: 'Fully Insulated RSF Flue Kit', price: 1250 },
    { id: 4, name: 'Stainless Steel Flue Kit', price: 900 },
  ],

  extras: [
    { id: 1, label: 'Outside Air Intake', price: 100 },
    { id: 2, label: 'Blower Fan System', price: 150 },
    { id: 3, label: 'Enamel Top (Elda/Exo)', price: 200 },
    { id: 4, label: 'Chrome Top with Mirror', price: 250 },
    { id: 5, label: 'Decorative Surround', price: 350 },
    { id: 6, label: 'Stainless Steel Shelf', price: 180 },
    { id: 7, label: 'Safety Rail Kit', price: 120 },
  ],

  deliveryOptions: [
    { id: 1, name: 'Pickup at Showroom - Goulburn NSW', charge: 0 },
    { id: 2, name: 'Delivery to Address', charge: 0 },
  ]
};

export const installationPrices = {
  base: 400,
  premium: 550,
};

export const dummyInvoiceHistory = [
  {
    id: '1',
    invoiceNum: '0001',
    customerName: 'John Smith',
    date: '2026-05-15',
    docType: 'invoice',
    phone: '02 4860 3333',
    data: JSON.stringify({ dtype: 'INVOICE', customer_name: 'John Smith', address: '123 Main St, Sydney' })
  },
  {
    id: '2',
    invoiceNum: '0002',
    customerName: 'Sarah Johnson',
    date: '2026-05-18',
    docType: 'quote',
    phone: '0412 345 678',
    data: JSON.stringify({ dtype: 'QUOTATION', customer_name: 'Sarah Johnson', address: '456 Oak Ave, Melbourne' })
  }
];
