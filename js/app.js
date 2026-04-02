/* ============================================================
   BANCO DIGITAL — App Logic
   High contrast, toast, ripple, sidebar, currency display
   ============================================================ */

'use strict';

/* ── High Contrast Mode ───────────────────────────────────── */
const CONTRAST_KEY = 'banco_high_contrast';

function initHighContrast() {
  const toggle = document.getElementById('contrast-toggle');
  const isHC = localStorage.getItem(CONTRAST_KEY) === '1';
  if (isHC) {
    document.body.classList.add('high-contrast');
    if (toggle) toggle.checked = true;
  }
  if (toggle) {
    toggle.addEventListener('change', () => {
      const enabled = toggle.checked;
      document.body.classList.toggle('high-contrast', enabled);
      localStorage.setItem(CONTRAST_KEY, enabled ? '1' : '0');
      showToast(enabled ? 'Alto contraste activado' : 'Alto contraste desactivado', 'info');
    });
  }
}

/* ── Toast Notifications ──────────────────────────────────── */
function showToast(message, type = 'info', duration = 4000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');
  toast.innerHTML = `
    <span style="font-size:18px">${icons[type] || icons.info}</span>
    <span style="flex:1">${message}</span>
    <button onclick="this.closest('.toast').remove()" 
      style="background:none;border:none;cursor:pointer;font-size:16px;color:var(--color-text-muted);padding:0 0 0 8px"
      aria-label="Cerrar notificación">×</button>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
}

/* ── Ripple Effect ────────────────────────────────────────── */
function initRipple() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.btn-primary, .btn-outline, .btn-success, .btn-danger');
    if (!btn || btn.disabled) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    ripple.style.cssText = `
      width:${size}px; height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top - size/2}px;
    `;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
}

/* ── Sidebar toggle (tablet/mobile) ──────────────────────── */
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const hamburger = document.getElementById('hamburger');
  if (!sidebar) return;

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger?.addEventListener('click', () => {
    sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
  });
  overlay?.addEventListener('click', closeSidebar);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) closeSidebar();
  });
}

/* ── Render user info in sidebar ──────────────────────────── */
function renderUserInfo(session) {
  const nameEl   = document.getElementById('user-name');
  const avatarEl = document.getElementById('user-avatar');
  if (!session) return;
  if (nameEl)   nameEl.textContent   = session.name;
  if (avatarEl) avatarEl.textContent = session.avatar;
}

/* ── Animate elements on scroll ───────────────────────────── */
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-slide-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .account-card, .transaction-item').forEach(el => {
    observer.observe(el);
  });
}

/* ── Number counter animation ─────────────────────────────── */
function animateCounter(el, target, duration = 800, prefix = 'GTQ ') {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = start + (target - start) * eased;
    el.textContent = prefix + value.toLocaleString('es-GT', {
      minimumFractionDigits: 2, maximumFractionDigits: 2
    });
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

/* ── Date & currency formatting ───────────────────────────── */
function fmtCurrency(amount, showSign = false) {
  const abs = Math.abs(amount);
  const str = 'GTQ ' + abs.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (!showSign) return str;
  return amount < 0 ? `- ${str}` : `+ ${str}`;
}

function fmtDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('es-GT', { day: '2-digit', month: 'short', year: 'numeric' });
}

function fmtDateRelative(dateStr) {
  const d     = new Date(dateStr + 'T12:00:00');
  const today = new Date();
  const diff  = Math.floor((today - d) / 86400000);
  if (diff === 0) return 'Hoy';
  if (diff === 1) return 'Ayer';
  if (diff < 7)  return `Hace ${diff} días`;
  return fmtDate(dateStr);
}

/* ── Init all common features ─────────────────────────────── */
function initApp() {
  initRipple();
  initHighContrast();
  initSidebar();
  initScrollAnimations();

  // Logout buttons
  document.querySelectorAll('[data-action="logout"]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      AUTH.logout();
    });
  });
}

document.addEventListener('DOMContentLoaded', initApp);
