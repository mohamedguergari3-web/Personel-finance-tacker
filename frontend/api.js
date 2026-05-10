const BudgetAPI = (() => {
  const BASE_URL = 'http://localhost:3000/api';  // change si le port diffère

  // Gestion du token dans le navigateur
  function setToken(token) { localStorage.setItem('auth_token', token); }
  function getToken() { return localStorage.getItem('auth_token'); }
  function clearToken() { localStorage.removeItem('auth_token'); }

  // Fonction générique pour les appels authentifiés
  async function authFetch(url, options = {}) {
    const token = getToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const response = await fetch(BASE_URL + url, { ...options, headers });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }
    return data;
  }

  // API publiques
  async function checkHealth() {
    const res = await fetch(BASE_URL + '/auth/health');
    return res.json();
  }

  async function login(username, password) {
    const res = await fetch(BASE_URL + '/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.success) setToken(data.token);
    return data;
  }

  async function register(username, password) {
    const res = await fetch(BASE_URL + '/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.success) setToken(data.token);
    return data;
  }

  function getSession() {
    // Vérifie si un token existe (redirige vers index.html si oui)
    return getToken();
  }

  // Fonctions pour le tracker (utilisées dans script.js)
  async function getSalary() {
    return authFetch('/user/salary');
  }

  async function updateSalary(salary) {
    return authFetch('/user/salary', {
      method: 'PUT',
      body: JSON.stringify({ salary })
    });
  }

  async function getExpenses() {
    return authFetch('/expenses');
  }

  async function addExpense(expense) {
    return authFetch('/expenses', {
      method: 'POST',
      body: JSON.stringify(expense)
    });
  }

  async function deleteExpense(id) {
    return authFetch(`/expenses/${id}`, { method: 'DELETE' });
  }

  async function clearAllExpenses() {
    return authFetch('/expenses', { method: 'DELETE' });
  }

  return {
    checkHealth,
    login,
    register,
    getSession,
    clearToken,
    getSalary,
    updateSalary,
    getExpenses,
    addExpense,
    deleteExpense,
    clearAllExpenses
  };
})();