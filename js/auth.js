/* ============================================================
   BANCO DIGITAL — Session / Auth Simulation
   PRD RF01, RF04, RNF12, RNF14
   ============================================================ */

'use strict';

const AUTH = {
  SESSION_KEY:   'banco_session',
  TIMEOUT_MS:    15 * 60 * 1000, // 15 minutes
  _timer:        null,

  /* ── Login ─────────────────────────────────────────────── */
  login(email, password) {
    const user = MOCK_USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return { ok: false, error: 'Credenciales incorrectas. Verifique su usuario y contraseña.' };

    const session = {
      userId:    user.id,
      name:      user.name,
      avatar:    user.avatar,
      email:     user.email,
      loginAt:   new Date().toISOString(),
      expiresAt: new Date(Date.now() + AUTH.TIMEOUT_MS).toISOString(),
    };

    sessionStorage.setItem(AUTH.SESSION_KEY, JSON.stringify(session));
    AUTH._startTimer();
    return { ok: true, session };
  },

  /* ── Logout ────────────────────────────────────────────── */
  logout(redirect = true) {
    sessionStorage.removeItem(AUTH.SESSION_KEY);
    clearTimeout(AUTH._timer);
    if (redirect) window.location.href = 'index.html';
  },

  /* ── Get current session ───────────────────────────────── */
  getSession() {
    try {
      const raw = sessionStorage.getItem(AUTH.SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (new Date(s.expiresAt) < new Date()) {
        AUTH.logout();
        return null;
      }
      return s;
    } catch { return null; }
  },

  /* ── Require auth (call at top of protected pages) ─────── */
  requireAuth() {
    const s = AUTH.getSession();
    if (!s) {
      window.location.href = 'index.html';
      return null;
    }
    AUTH._refreshTimer();
    return s;
  },

  /* ── Reset inactivity timer ────────────────────────────── */
  _startTimer() {
    clearTimeout(AUTH._timer);
    AUTH._timer = setTimeout(() => {
      showToast('Tu sesión ha expirado por inactividad.', 'warning');
      setTimeout(() => AUTH.logout(), 2000);
    }, AUTH.TIMEOUT_MS);
  },

  _refreshTimer() {
    clearTimeout(AUTH._timer);
    AUTH._startTimer();
    // Update expiry in session
    try {
      const raw = sessionStorage.getItem(AUTH.SESSION_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        s.expiresAt = new Date(Date.now() + AUTH.TIMEOUT_MS).toISOString();
        sessionStorage.setItem(AUTH.SESSION_KEY, JSON.stringify(s));
      }
    } catch { /* ignore */ }
  },
};

// Reset timer on user activity
['click','keydown','mousemove','touchstart'].forEach(evt =>
  document.addEventListener(evt, () => {
    if (AUTH.getSession()) AUTH._refreshTimer();
  })
);
