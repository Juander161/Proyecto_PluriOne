/* ============================================================
   BANCO DIGITAL — Transfer Wizard Logic
   PRD RF08, RF09, RF10, UC-002, US05, US06, US07
   ============================================================ */

'use strict';

let currentStep = 1;
let transferData = {};
const TOTAL_STEPS = 3;

/* ── Step navigation ──────────────────────────────────────── */
function goToStep(step) {
  // Validate before advancing
  if (step > currentStep) {
    if (!validateStep(currentStep)) return;
  }

  // Update step UI
  document.querySelectorAll('.transfer-step').forEach(el => el.classList.remove('active'));
  document.getElementById(`step-${step}`)?.classList.add('active');

  // Update stepper indicator
  document.querySelectorAll('.step-item').forEach((el, i) => {
    const num = i + 1;
    el.classList.remove('active', 'done');
    if (num < step)   el.classList.add('done');
    if (num === step) el.classList.add('active');
  });

  if (step === 2) renderConfirmation();
  if (step === 3) processTransfer();
  currentStep = step;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── Step 1 Validation ────────────────────────────────────── */
function validateStep(step) {
  if (step === 1) {
    const source    = document.getElementById('source-account').value;
    const recipient = document.getElementById('recipient').value;
    const amount    = parseFloat(document.getElementById('amount').value);
    const concept   = document.getElementById('concept').value.trim();

    clearErrors();
    let valid = true;

    if (!source) {
      setError('source-account', 'Seleccione la cuenta de origen');
      valid = false;
    }
    if (!recipient) {
      setError('recipient', 'Seleccione o ingrese el destinatario');
      valid = false;
    }
    if (!amount || isNaN(amount) || amount <= 0) {
      setError('amount', 'Ingrese un monto válido mayor a Q 0.00');
      valid = false;
    }
    if (!concept) {
      setError('concept', 'El concepto de la transferencia es requerido');
      valid = false;
    }

    if (valid) {
      // Check sufficient funds
      const session  = AUTH.getSession();
      const accounts = MOCK_ACCOUNTS[session.userId] || [];
      const srcAcc   = accounts.find(a => a.id === source);

      if (srcAcc && amount > srcAcc.available) {
        setError('amount', `Fondos insuficientes. Disponible: ${fmtCurrency(srcAcc.available)}`);
        return false;
      }

      // Save data
      const recipientSel = document.getElementById('recipient');
      const recipientOpt = recipientSel.options[recipientSel.selectedIndex];
      transferData = {
        sourceId:       source,
        sourceName:     srcAcc ? srcAcc.label : '',
        sourceNumber:   srcAcc ? srcAcc.number : '',
        sourceBalance:  srcAcc ? srcAcc.available : 0,
        recipientName:  recipientOpt?.text || recipient,
        recipientValue: recipient,
        amount,
        concept,
        date:           new Date().toISOString(),
        reference:      'REF-' + Date.now(),
      };
    }
    return valid;
  }
  return true;
}

/* ── Render confirmation summary ──────────────────────────── */
function renderConfirmation() {
  document.getElementById('conf-origin').textContent   = `${transferData.sourceName} (${transferData.sourceNumber})`;
  document.getElementById('conf-dest').textContent     = transferData.recipientName;
  document.getElementById('conf-amount').textContent   = fmtCurrency(transferData.amount);
  document.getElementById('conf-concept').textContent  = transferData.concept;
  document.getElementById('conf-date').textContent     = new Date(transferData.date)
    .toLocaleDateString('es-GT', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  document.getElementById('conf-ref').textContent      = transferData.reference;
  document.getElementById('conf-balance').textContent  =
    fmtCurrency(transferData.sourceBalance - transferData.amount);
}

/* ── Process transfer ─────────────────────────────────────── */
function processTransfer() {
  const loader = document.getElementById('transfer-loading');
  const success = document.getElementById('transfer-success');
  const error   = document.getElementById('transfer-error');

  if (loader)  loader.style.display  = 'flex';
  if (success) success.style.display = 'none';
  if (error)   error.style.display   = 'none';

  // Simulate async processing
  setTimeout(() => {
    if (loader) loader.style.display = 'none';

    // Update mock balance in session storage (simulate state)
    updateMockBalance();

    if (success) {
      success.style.display = 'block';
      const el = document.getElementById('success-amount');
      if (el) el.textContent = fmtCurrency(transferData.amount);
      const el2 = document.getElementById('success-dest');
      if (el2) el2.textContent = transferData.recipientName;
      const el3 = document.getElementById('success-ref');
      if (el3) el3.textContent = transferData.reference;
    }
    showToast('¡Transferencia realizada con éxito!', 'success');
  }, 1800);
}

/* ── Update balance in mock data ──────────────────────────── */
function updateMockBalance() {
  const session = AUTH.getSession();
  if (!session) return;
  const accounts = MOCK_ACCOUNTS[session.userId];
  if (!accounts) return;
  const srcAcc = accounts.find(a => a.id === transferData.sourceId);
  if (srcAcc) {
    srcAcc.balance   -= transferData.amount;
    srcAcc.available -= transferData.amount;

    // Add transaction to history
    const txList = MOCK_TRANSACTIONS[srcAcc.id];
    if (txList) {
      txList.unshift({
        id:        transferData.reference,
        date:      transferData.date.slice(0, 10),
        desc:      `Transferencia enviada - ${transferData.recipientName}`,
        type:      'debit',
        amount:    transferData.amount,
        category:  'transfer',
        reference: transferData.reference,
      });
    }
  }
}

/* ── Error helpers ────────────────────────────────────────── */
function setError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  const group = field.closest('.form-group');
  if (!group) return;
  group.classList.add('has-error');
  const errEl = group.querySelector('.form-error');
  if (errEl) errEl.textContent = message;
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', fieldId + '-error');
}

function clearErrors() {
  document.querySelectorAll('.form-group.has-error').forEach(g => {
    g.classList.remove('has-error');
    const errEl = g.querySelector('.form-error');
    if (errEl) errEl.textContent = '';
  });
  document.querySelectorAll('[aria-invalid]').forEach(el => {
    el.removeAttribute('aria-invalid');
  });
}

/* ── Populate dropdowns on load ───────────────────────────── */
function populateTransferForm() {
  const session  = AUTH.getSession();
  if (!session) return;
  const accounts = MOCK_ACCOUNTS[session.userId] || [];

  // Source account dropdown
  const sourceEl = document.getElementById('source-account');
  if (sourceEl) {
    sourceEl.innerHTML = '<option value="">-- Seleccione cuenta --</option>';
    accounts.filter(a => a.type !== 'credit').forEach(acc => {
      const opt = document.createElement('option');
      opt.value = acc.id;
      opt.textContent = `${acc.label} (${acc.number}) — ${fmtCurrency(acc.available)}`;
      sourceEl.appendChild(opt);
    });

    // Show available balance on change
    sourceEl.addEventListener('change', () => {
      const acc = accounts.find(a => a.id === sourceEl.value);
      const hint = document.getElementById('available-balance');
      if (hint) {
        hint.textContent = acc ? `Disponible: ${fmtCurrency(acc.available)}` : '';
      }
    });
  }

  // Recipient dropdown
  const recipientEl = document.getElementById('recipient');
  if (recipientEl) {
    recipientEl.innerHTML = '<option value="">-- Seleccione destinatario --</option>';
    MOCK_RECIPIENTS.forEach(r => {
      const opt = document.createElement('option');
      opt.value = r.id;
      opt.textContent = `${r.name} — ${r.account} (${r.bank})`;
      recipientEl.appendChild(opt);
    });
  }
}

/* ── DOMContentLoaded init ────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.getElementById('transfer-page');
  if (!page) return;

  populateTransferForm();
  goToStep(1);

  const btnNext1    = document.getElementById('btn-next-1');
  const btnBack2    = document.getElementById('btn-back-2');
  const btnConfirm  = document.getElementById('btn-confirm');
  const btnNewTx    = document.getElementById('btn-new-transfer');
  const btnDashboard= document.getElementById('btn-go-dashboard');

  btnNext1?.addEventListener('click',   () => goToStep(2));
  btnBack2?.addEventListener('click',   () => goToStep(1));
  btnConfirm?.addEventListener('click', () => goToStep(3));
  btnNewTx?.addEventListener('click', () => {
    transferData = {};
    clearErrors();
    document.getElementById('transfer-form')?.reset();
    goToStep(1);
  });
  btnDashboard?.addEventListener('click', () => window.location.href = 'dashboard.html');

  // Validate amount in real-time
  document.getElementById('amount')?.addEventListener('input', e => {
    const v = parseFloat(e.target.value);
    const hint = document.getElementById('amount-hint');
    if (hint && !isNaN(v) && v > 0) {
      hint.textContent = `Monto a transferir: ${fmtCurrency(v)}`;
    }
  });
});
