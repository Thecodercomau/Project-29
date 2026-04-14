// Bank Tracker App JavaScript
class BankTracker {
  constructor() {
    this.transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    this.init();
  }

  init() {
    this.bindEvents();
    this.updateUI();
    this.setDefaultDate();
  }

  bindEvents() {
    // Modal controls
    document.getElementById('add-transaction-btn').addEventListener('click', () => this.openModal());
    document.getElementById('close-modal').addEventListener('click', () => this.closeModal());
    document.getElementById('transaction-modal').addEventListener('click', (e) => {
      if (e.target.id === 'transaction-modal') this.closeModal();
    });

    // Form submission
    document.getElementById('transaction-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.addTransaction();
    });
  }

  openModal() {
    document.getElementById('transaction-modal').classList.remove('hidden');
  }

  closeModal() {
    document.getElementById('transaction-modal').classList.add('hidden');
    document.getElementById('transaction-form').reset();
    this.setDefaultDate();
  }

  setDefaultDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').value = today;
  }

  addTransaction() {
    const desc = document.getElementById('desc').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    if (!desc || isNaN(amount) || !date) return;

    const transaction = {
      id: Date.now(),
      description: desc,
      amount: category === 'Income' ? amount : -amount,
      category,
      date: new Date(date).toLocaleDateString()
    };

    this.transactions.push(transaction);
    this.saveTransactions();
    this.updateUI();
    this.closeModal();
  }

  deleteTransaction(id) {
    this.transactions = this.transactions.filter(t => t.id !== id);
    this.saveTransactions();
    this.updateUI();
  }

  saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(this.transactions));
  }

  updateUI() {
    this.updateTransactionList();
    this.updateSummary();
  }

  updateTransactionList() {
    const tbody = document.getElementById('transaction-list');
    tbody.innerHTML = '';

    if (this.transactions.length === 0) {
      tbody.innerHTML = '<tr class="empty-row"><td colspan="4">No transactions yet. Add your first income or expense.</td></tr>';
      return;
    }

    // Sort transactions by date (newest first)
    const sortedTransactions = [...this.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedTransactions.forEach(transaction => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${transaction.date}</td>
        <td>${transaction.description}</td>
        <td><span class="category ${transaction.category.toLowerCase()}">${transaction.category}</span></td>
        <td class="${transaction.amount >= 0 ? 'positive' : 'negative'}">
          ${transaction.amount >= 0 ? '+' : ''}$${Math.abs(transaction.amount).toFixed(2)}
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  updateSummary() {
    const income = this.transactions
      .filter(t => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = this.transactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const balance = income - expense;

    document.getElementById('current-balance').textContent = `$${balance.toFixed(2)}`;
    document.getElementById('total-income').textContent = `$${income.toFixed(2)}`;
    document.getElementById('total-expense').textContent = `$${expense.toFixed(2)}`;
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new BankTracker();
});