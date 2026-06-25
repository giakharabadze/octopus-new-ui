export const singleStockTables = [
  {
    id: 'price-history',
    title: 'Price History',
    description: 'Daily stock price movement',
    columns: ['Date', 'Open', 'Close', 'Volume', 'Change'],
    rows: [
      ['2026-06-24', '184.20', '187.45', '12.4M', '+1.8%'],
      ['2026-06-23', '181.80', '184.05', '10.9M', '+1.2%'],
      ['2026-06-22', '183.10', '181.85', '9.7M', '-0.7%'],
      ['2026-06-19', '180.25', '183.20', '14.1M', '+1.6%'],
    ],
  },
  {
    id: 'fundamentals',
    title: 'Fundamentals',
    description: 'Core company metrics',
    columns: ['Metric', 'Current', 'Previous', 'Status'],
    rows: [
      ['Market Cap', '$2.84T', '$2.79T', 'Updated'],
      ['P/E Ratio', '31.4', '30.8', 'Updated'],
      ['EPS', '6.11', '5.96', 'Updated'],
      ['Dividend Yield', '0.52%', '0.51%', 'Review'],
    ],
  },
  {
    id: 'validation-checks',
    title: 'Validation Checks',
    description: 'Dummy validation state for visual review',
    columns: ['Check', 'Severity', 'Records', 'State'],
    rows: [
      ['Missing close price', 'High', '2', 'Open'],
      ['Duplicate ticker mapping', 'Medium', '1', 'Open'],
      ['Currency mismatch', 'Low', '4', 'Monitoring'],
      ['Stale fundamentals', 'Medium', '3', 'Open'],
    ],
  },
  {
    id: 'corporate-actions',
    title: 'Corporate Actions',
    description: 'Recent stock events',
    columns: ['Event', 'Effective Date', 'Value', 'Source'],
    rows: [
      ['Dividend', '2026-06-18', '$0.24', 'EODHD'],
      ['Split', '2025-09-03', '4:1', 'LSEG'],
      ['Buyback', '2026-05-12', '$12B', 'Company'],
      ['Earnings', '2026-04-29', 'Q2', 'EODHD'],
    ],
  },
  {
    id: 'analyst-notes',
    title: 'Analyst Notes',
    description: 'Recent analyst coverage snippets',
    columns: ['Date', 'Analyst', 'Rating', 'Note'],
    rows: [
      ['2026-06-24', 'Mariam Gelashvili', 'Buy', 'Revenue trend remains strong'],
      ['2026-06-20', 'Giorgi Maisuradze', 'Hold', 'Awaiting margin update'],
      ['2026-06-14', 'Nino Beridze', 'Buy', 'Product cycle supports upside'],
      ['2026-06-08', 'Luka Kapanadze', 'Review', 'Valuation sensitivity increased'],
    ],
  },
];

export const singleStockCompanies = [
  {
    id: 'apple',
    name: 'Apple Inc.',
    ticker: 'AAPL',
    isin: 'US0378331005',
    analyst: 'Mariam Gelashvili',
  },
  {
    id: 'microsoft',
    name: 'Microsoft Corporation',
    ticker: 'MSFT',
    isin: 'US5949181045',
    analyst: 'Giorgi Maisuradze',
  },
  {
    id: 'nvidia',
    name: 'NVIDIA Corporation',
    ticker: 'NVDA',
    isin: 'US67066G1040',
    analyst: 'Nino Beridze',
  },
  {
    id: 'tesla',
    name: 'Tesla, Inc.',
    ticker: 'TSLA',
    isin: 'US88160R1014',
    analyst: 'Luka Kapanadze',
  },
];
