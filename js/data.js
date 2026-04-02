/* ============================================================
   BANCO DIGITAL — Mock Data (PRD RNF12/RNF13: anonymized)
   ============================================================ */

'use strict';

const BANCO = {
  name: 'BancoDigital',
  version: '1.0',
  currency: 'GTQ',
  locale: 'es-GT',
};

/* ── Mock Users ───────────────────────────────────────────── */
const MOCK_USERS = [
  {
    id: 'U001',
    email: 'usuario@banco.com',
    password: 'Admin123',
    name: 'Carlos Rodríguez',
    avatar: 'CR',
    phone: '+502 5555-1234',
    lastLogin: '2026-03-09T14:30:00',
  },
  {
    id: 'U002',
    email: 'maria@banco.com',
    password: 'Maria456',
    name: 'María López',
    avatar: 'ML',
    phone: '+502 5555-5678',
    lastLogin: '2026-03-08T09:15:00',
  },
];

/* ── Mock Accounts ────────────────────────────────────────── */
const MOCK_ACCOUNTS = {
  U001: [
    {
      id: 'ACC001',
      type: 'checking',
      label: 'Cuenta Monetaria',
      number: '****4231',
      fullNumber: '0012 0034 5678 4231',
      balance: 24850.75,
      available: 24850.75,
      currency: 'GTQ',
      icon: 'checking',
      color: '#0066CC',
    },
    {
      id: 'ACC002',
      type: 'savings',
      label: 'Cuenta de Ahorro',
      number: '****8802',
      fullNumber: '0012 0098 7654 8802',
      balance: 58340.00,
      available: 58340.00,
      currency: 'GTQ',
      icon: 'savings',
      color: '#28A745',
    },
    {
      id: 'ACC003',
      type: 'credit',
      label: 'Tarjeta de Crédito',
      number: '****7713',
      fullNumber: '4111 **** **** 7713',
      balance: -3200.50,
      available: 21799.50,
      limit: 25000.00,
      currency: 'GTQ',
      icon: 'credit',
      color: '#1C2B4A',
    },
  ],
  U002: [
    {
      id: 'ACC004',
      type: 'checking',
      label: 'Cuenta Monetaria',
      number: '****9901',
      fullNumber: '0012 0055 1122 9901',
      balance: 8200.00,
      available: 8200.00,
      currency: 'GTQ',
      icon: 'checking',
      color: '#0066CC',
    },
  ],
};

/* ── Mock Transactions ────────────────────────────────────── */
const MOCK_TRANSACTIONS = {
  ACC001: [
    { id: 'T001', date: '2026-03-09', desc: 'Transferencia recibida - Empresa S.A.',  type: 'credit', amount: 5000.00,  category: 'transfer',  reference: 'REF-2026030901' },
    { id: 'T002', date: '2026-03-08', desc: 'Pago de servicios - Energuate',          type: 'debit',  amount: 450.00,  category: 'services',  reference: 'REF-2026030802' },
    { id: 'T003', date: '2026-03-07', desc: 'Transferencia enviada - María López',    type: 'debit',  amount: 1200.00, category: 'transfer',  reference: 'REF-2026030701' },
    { id: 'T004', date: '2026-03-06', desc: 'Depósito en efectivo',                  type: 'credit', amount: 3000.00, category: 'deposit',   reference: 'REF-2026030601' },
    { id: 'T005', date: '2026-03-05', desc: 'Compra en Supermercado La Torre',        type: 'debit',  amount: 865.30,  category: 'shopping',  reference: 'REF-2026030501' },
    { id: 'T006', date: '2026-03-04', desc: 'Pago de servicios - TIGO Money',         type: 'debit',  amount: 200.00,  category: 'services',  reference: 'REF-2026030401' },
    { id: 'T007', date: '2026-03-03', desc: 'Transferencia recibida - Pedro Gómez',   type: 'credit', amount: 750.00,  category: 'transfer',  reference: 'REF-2026030301' },
    { id: 'T008', date: '2026-03-02', desc: 'Retiro ATM Agencia Central',             type: 'debit',  amount: 2000.00, category: 'atm',       reference: 'REF-2026030201' },
    { id: 'T009', date: '2026-03-01', desc: 'Pago nómina - Empresa S.A.',             type: 'credit', amount: 12500.00,category: 'payroll',   reference: 'REF-2026030101' },
    { id: 'T010', date: '2026-02-28', desc: 'Pago de alquiler',                       type: 'debit',  amount: 4500.00, category: 'housing',   reference: 'REF-2026022801' },
    { id: 'T011', date: '2026-02-26', desc: 'Transferencia enviada - Ana Pérez',      type: 'debit',  amount: 500.00,  category: 'transfer',  reference: 'REF-2026022601' },
    { id: 'T012', date: '2026-02-24', desc: 'Compra en Farmacias Galeno',             type: 'debit',  amount: 320.50,  category: 'health',    reference: 'REF-2026022401' },
    { id: 'T013', date: '2026-02-22', desc: 'Recarga Claro',                          type: 'debit',  amount: 100.00,  category: 'services',  reference: 'REF-2026022201' },
    { id: 'T014', date: '2026-02-20', desc: 'Depósito bancario',                      type: 'credit', amount: 2000.00, category: 'deposit',   reference: 'REF-2026022001' },
    { id: 'T015', date: '2026-02-18', desc: 'Pago de seguro vehicular',               type: 'debit',  amount: 650.00,  category: 'insurance', reference: 'REF-2026021801' },
  ],
  ACC002: [
    { id: 'T016', date: '2026-03-01', desc: 'Transferencia desde Cuenta Monetaria',   type: 'credit', amount: 5000.00, category: 'transfer', reference: 'REF-2026030102' },
    { id: 'T017', date: '2026-02-01', desc: 'Transferencia desde Cuenta Monetaria',   type: 'credit', amount: 5000.00, category: 'transfer', reference: 'REF-2026020102' },
    { id: 'T018', date: '2026-01-01', desc: 'Intereses acreditados',                  type: 'credit', amount: 122.50,  category: 'interest', reference: 'REF-2026010101' },
  ],
  ACC003: [
    { id: 'T019', date: '2026-03-07', desc: 'Pago de cuota mínima',                   type: 'credit', amount: 500.00,  category: 'payment',  reference: 'REF-2026030702' },
    { id: 'T020', date: '2026-03-05', desc: 'Compra en Amazon Guatemala',             type: 'debit',  amount: 1250.00, category: 'shopping', reference: 'REF-2026030502' },
    { id: 'T021', date: '2026-03-01', desc: 'Restaurante La Finca',                   type: 'debit',  amount: 385.50,  category: 'food',     reference: 'REF-2026030103' },
    { id: 'T022', date: '2026-02-28', desc: 'NETFLIX Guatemala',                      type: 'debit',  amount: 119.00,  category: 'services', reference: 'REF-2026022802' },
    { id: 'T023', date: '2026-02-26', desc: 'Farmacia Carol',                         type: 'debit',  amount: 245.75,  category: 'health',   reference: 'REF-2026022602' },
    { id: 'T024', date: '2026-02-22', desc: 'Uber Guatemala',                         type: 'debit',  amount: 87.00,   category: 'transport',reference: 'REF-2026022202' },
  ],
};

/* ── Recipient Book (for transfers) ──────────────────────── */
const MOCK_RECIPIENTS = [
  { id: 'R001', name: 'María López',   account: '****9901', bank: 'BancoDigital' },
  { id: 'R002', name: 'Pedro Gómez',   account: '****3344', bank: 'Banrural' },
  { id: 'R003', name: 'Ana Pérez',     account: '****6677', bank: 'G&T Continental' },
  { id: 'R004', name: 'Luis Herrera',  account: '****1122', bank: 'Industrial' },
  { id: 'R005', name: 'Empresa S.A.',  account: '****9988', bank: 'BancoDigital' },
];

/* ── Mock Cards ───────────────────────────────────────────── */
const MOCK_CARDS = {
  U001: [
    {
      id: 'CRD001',
      accountId: 'ACC001',
      type: 'debit',
      network: 'Visa',
      label: 'Tarjeta de Débito',
      number: '4532 **** **** 8814',
      last4: '8814',
      holder: 'CARLOS RODRIGUEZ',
      expires: '12/28',
      status: 'active',
      dailyLimit: 5000.00,
      usedToday: 865.30,
      atmLimit: 2000.00,
      usedAtm: 2000.00,
    },
    {
      id: 'CRD002',
      accountId: 'ACC003',
      type: 'credit',
      network: 'Mastercard',
      label: 'Tarjeta de Crédito',
      number: '5412 **** **** 7713',
      last4: '7713',
      holder: 'CARLOS RODRIGUEZ',
      expires: '08/27',
      status: 'active',
      creditLimit: 25000.00,
      balance: 3200.50,
      available: 21799.50,
      cutDate: '15',
      payDate: '25',
      minPayment: 320.05,
      totalPayment: 3200.50,
    },
    {
      id: 'CRD003',
      accountId: 'ACC002',
      type: 'debit',
      network: 'Visa',
      label: 'Tarjeta Débito Ahorro',
      number: '4539 **** **** 3306',
      last4: '3306',
      holder: 'CARLOS RODRIGUEZ',
      expires: '05/29',
      status: 'blocked',
      dailyLimit: 3000.00,
      usedToday: 0,
      atmLimit: 1500.00,
      usedAtm: 0,
    },
  ],
};

/* ── Mock Payment Billers ─────────────────────────────────── */
const MOCK_BILLERS = [
  {
    id: 'BIL001',
    name: 'Energuate',
    category: 'electricity',
    description: 'Empresa Eléctrica de Guatemala',
    fields: [{ label: 'Número de contrato', placeholder: '123456789', key: 'contract' }],
  },
  {
    id: 'BIL002',
    name: 'EMPAGUA',
    category: 'water',
    description: 'Empresa Municipal de Agua',
    fields: [{ label: 'Código de cliente', placeholder: 'EMPxxxxxxxxx', key: 'code' }],
  },
  {
    id: 'BIL003',
    name: 'CLARO Guatemala',
    category: 'phone',
    description: 'Telefonía e internet',
    fields: [
      { label: 'Número de teléfono', placeholder: '5000-0000', key: 'phone' },
      { label: 'Tipo de cuenta', placeholder: 'Postpago / Prepago', key: 'type' },
    ],
  },
  {
    id: 'BIL004',
    name: 'TIGO Guatemala',
    category: 'phone',
    description: 'Telefonía móvil y servicios',
    fields: [{ label: 'Número de teléfono', placeholder: '4000-0000', key: 'phone' }],
  },
  {
    id: 'BIL005',
    name: 'Cable Visión',
    category: 'tv',
    description: 'Televisión por cable e internet',
    fields: [{ label: 'Número de suscriptor', placeholder: 'CV-00000', key: 'subscriber' }],
  },
  {
    id: 'BIL006',
    name: 'Municipalidad de Guatemala',
    category: 'government',
    description: 'IUSI, tasas y servicios municipales',
    fields: [{ label: 'Expediente / NIT', placeholder: 'XXXXXXXXXX', key: 'nit' }],
  },
  {
    id: 'BIL007',
    name: 'NETFLIX',
    category: 'entertainment',
    description: 'Streaming de video',
    fields: [{ label: 'Correo electrónico de cuenta', placeholder: 'correo@ejemplo.com', key: 'email' }],
  },
  {
    id: 'BIL008',
    name: 'Distribuidora GLP',
    category: 'gas',
    description: 'Gas LP domiciliar',
    fields: [{ label: 'Número de contrato', placeholder: 'GLP-000000', key: 'contract' }],
  },
];

/* ── Mock Payment History ─────────────────────────────────── */
const MOCK_PAYMENT_HISTORY = {
  U001: [
    { id: 'PAY001', date: '2026-03-08', biller: 'Energuate',         amount: 450.00,  reference: 'PAY-2026030801', status: 'success', accountId: 'ACC001', field: '784512369' },
    { id: 'PAY002', date: '2026-03-04', biller: 'TIGO Guatemala',    amount: 200.00,  reference: 'PAY-2026030401', status: 'success', accountId: 'ACC001', field: '5559-1234' },
    { id: 'PAY003', date: '2026-02-22', biller: 'CLARO Guatemala',   amount: 100.00,  reference: 'PAY-2026022201', status: 'success', accountId: 'ACC001', field: '5001-4567' },
    { id: 'PAY004', date: '2026-02-18', biller: 'Cable Visión',      amount: 349.00,  reference: 'PAY-2026021801', status: 'success', accountId: 'ACC001', field: 'CV-88321' },
    { id: 'PAY005', date: '2026-02-10', biller: 'Municipalidad de Guatemala', amount: 125.50, reference: 'PAY-2026021001', status: 'success', accountId: 'ACC001', field: '12345678-9' },
    { id: 'PAY006', date: '2026-01-08', biller: 'Energuate',         amount: 412.00,  reference: 'PAY-2026010801', status: 'success', accountId: 'ACC001', field: '784512369' },
  ],
};

/* ── Category metadata ────────────────────────────────────── */
const CATEGORIES = {
  transfer:  { label: 'Transferencia' },
  services:  { label: 'Servicios'     },
  shopping:  { label: 'Compras'       },
  deposit:   { label: 'Depósito'      },
  atm:       { label: 'ATM'           },
  payroll:   { label: 'Nómina'        },
  housing:   { label: 'Vivienda'      },
  health:    { label: 'Salud'         },
  insurance: { label: 'Seguro'        },
  interest:  { label: 'Intereses'     },
  payment:   { label: 'Pago'          },
  food:      { label: 'Alimentación'  },
  transport: { label: 'Transporte'    },
};

/* ── Biller category metadata ─────────────────────────────── */
const BILLER_CATEGORIES = {
  electricity:   { label: 'Electricidad' },
  water:         { label: 'Agua'         },
  phone:         { label: 'Telefonía'    },
  tv:            { label: 'TV / Internet'},
  government:    { label: 'Municipal'    },
  entertainment: { label: 'Streaming'    },
  gas:           { label: 'Gas'          },
};

/* ── Helpers ──────────────────────────────────────────────── */
function formatCurrency(amount, currency = 'GTQ') {
  const abs = Math.abs(amount);
  return `${currency} ${abs.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/* Alias used across all pages */
const fmtCurrency = formatCurrency;

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('es-GT', { day: '2-digit', month: 'short', year: 'numeric' });
}

const fmtDate = formatDate;

function fmtDateRelative(dateStr) {
  const d     = new Date(dateStr + 'T12:00:00');
  const today = new Date();
  const diff  = Math.floor((today - d) / 86400000);
  if (diff === 0) return 'Hoy';
  if (diff === 1) return 'Ayer';
  if (diff < 7)  return `Hace ${diff} días`;
  return formatDate(dateStr);
}

function getTotalBalance(userId) {
  const accounts = MOCK_ACCOUNTS[userId] || [];
  return accounts
    .filter(a => a.type !== 'credit')
    .reduce((sum, a) => sum + a.balance, 0);
}

function animateCounter(el, target, duration, prefix = '') {
  const start = performance.now();
  const update = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    const val = target * ease;
    el.textContent = prefix + val.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (t < 1) requestAnimationFrame(update);
    else el.textContent = prefix + target.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  requestAnimationFrame(update);
}
