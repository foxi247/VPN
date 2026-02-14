import React, { useState } from 'react';
import './CashRegister.css';

function CashRegister({ clients, transactions, onAddTransaction }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'income',
    amount: '',
    paymentMethod: 'cash',
    description: '',
    clientId: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      alert('Введите корректную сумму');
      return;
    }

    onAddTransaction({
      ...formData,
      amount: parseFloat(formData.amount),
      clientId: formData.clientId || null
    });

    setFormData({
      type: 'income',
      amount: '',
      paymentMethod: 'cash',
      description: '',
      clientId: ''
    });
    setShowForm(false);
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const cashAmount = transactions
    .filter(t => t.paymentMethod === 'cash')
    .reduce((sum, t) => {
      return sum + (t.type === 'income' ? t.amount : -t.amount);
    }, 0);

  const cardAmount = transactions
    .filter(t => t.paymentMethod === 'card')
    .reduce((sum, t) => {
      return sum + (t.type === 'income' ? t.amount : -t.amount);
    }, 0);

  const getClientName = (clientId) => {
    const client = clients.find(c => c.id === clientId);
    return client ? client.name : 'Неизвестный';
  };

  return (
    <div className="cash-register">
      <div className="summary-grid">
        <div className="summary-card income">
          <div className="summary-icon">📈</div>
          <div className="summary-content">
            <span className="summary-label">Доход</span>
            <span className="summary-value">{totalIncome.toFixed(2)} ₽</span>
          </div>
        </div>

        <div className="summary-card expense">
          <div className="summary-icon">📉</div>
          <div className="summary-content">
            <span className="summary-label">Расход</span>
            <span className="summary-value">{totalExpense.toFixed(2)} ₽</span>
          </div>
        </div>

        <div className="summary-card balance">
          <div className="summary-icon">💰</div>
          <div className="summary-content">
            <span className="summary-label">Баланс</span>
            <span className="summary-value">{balance.toFixed(2)} ₽</span>
          </div>
        </div>
      </div>

      <div className="accounts-grid">
        <div className="account-card cash">
          <div className="account-icon">💵</div>
          <div className="account-content">
            <span className="account-label">Наличные</span>
            <span className="account-value">{cashAmount.toFixed(2)} ₽</span>
          </div>
        </div>

        <div className="account-card card">
          <div className="account-icon">💳</div>
          <div className="account-content">
            <span className="account-label">Карта</span>
            <span className="account-value">{cardAmount.toFixed(2)} ₽</span>
          </div>
        </div>
      </div>

      {!showForm ? (
        <button
          className="btn btn-primary btn-add-transaction"
          onClick={() => setShowForm(true)}
        >
          + Добавить операцию
        </button>
      ) : (
        <div className="transaction-form-container">
          <h3>Новая операция</h3>
          <form onSubmit={handleSubmit} className="transaction-form">
            <div className="form-row">
              <div className="form-group">
                <label>Тип операции *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="income">📈 Доход</option>
                  <option value="expense">📉 Расход</option>
                </select>
              </div>

              <div className="form-group">
                <label>Способ оплаты *</label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  required
                >
                  <option value="cash">💵 Наличные</option>
                  <option value="card">💳 Карта</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Сумма (₽) *</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                required
                placeholder="1000"
                step="0.01"
                min="0"
              />
            </div>

            <div className="form-group">
              <label>Клиент (опционально)</label>
              <select
                name="clientId"
                value={formData.clientId}
                onChange={handleChange}
              >
                <option value="">-- Не указан --</option>
                {clients.map(client => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Описание</label>
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Например: Оплата за подписку VPN"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                ✅ Добавить
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowForm(false)}
              >
                ❌ Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="transactions-history">
        <h3>История операций</h3>
        {transactions.length === 0 ? (
          <div className="empty-state">
            <p>📭 Операций нет</p>
          </div>
        ) : (
          <div className="transactions-list">
            {transactions.map(transaction => (
              <div key={transaction.id} className="transaction-item fade-in">
                <div className="transaction-icon">
                  {transaction.type === 'income' ? '📈' : '📉'}
                </div>
                <div className="transaction-info">
                  <div className="transaction-top">
                    <span className="transaction-description">
                      {transaction.description || (transaction.type === 'income' ? 'Доход' : 'Расход')}
                    </span>
                    <span className="transaction-method">
                      {transaction.paymentMethod === 'cash' ? '💵' : '💳'}
                    </span>
                  </div>
                  <div className="transaction-bottom">
                    {transaction.clientId && (
                      <span className="transaction-client">{getClientName(transaction.clientId)}</span>
                    )}
                    <span className="transaction-date">
                      {new Date(transaction.createdAt).toLocaleDateString('ru-RU')}
                    </span>
                  </div>
                </div>
                <div className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'income' ? '+' : '-'}{transaction.amount.toFixed(2)} ₽
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CashRegister;
