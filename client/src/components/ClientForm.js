import React, { useState, useEffect } from 'react';
import './ClientForm.css';

function ClientForm({ client, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    routerLink: '',
    expiryDate: '',
    amount: ''
  });

  useEffect(() => {
    if (client) {
      setFormData({
        name: client.name || '',
        email: client.email || '',
        phone: client.phone || '',
        routerLink: client.routerLink || '',
        expiryDate: client.expiryDate ? client.expiryDate.split('T')[0] : '',
        amount: client.amount || ''
      });
    }
  }, [client]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Введите имя клиента');
      return;
    }
    onSubmit({
      ...formData,
      expiryDate: formData.expiryDate ? new Date(formData.expiryDate).toISOString() : '',
      amount: formData.amount ? parseFloat(formData.amount) : 0
    });
  };

  return (
    <div className="form-container fade-in">
      <h2>{client ? 'Редактировать клиента' : 'Добавить нового клиента'}</h2>
      
      <form onSubmit={handleSubmit} className="client-form">
        <div className="form-group">
          <label htmlFor="name">Имя клиента *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Иван Иванов"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="ivan@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Телефон</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+7 999 123 45 67"
          />
        </div>

        <div className="form-group">
          <label htmlFor="routerLink">Ссылка для подключения роутера</label>
          <input
            type="url"
            id="routerLink"
            name="routerLink"
            value={formData.routerLink}
            onChange={handleChange}
            placeholder="https://192.168.1.1"
          />
        </div>

        <div className="form-group">
          <label htmlFor="expiryDate">Дата истечения подписки</label>
          <input
            type="date"
            id="expiryDate"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Сумма оплаты (₽)</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="1000"
            step="0.01"
            min="0"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {client ? '💾 Сохранить' : '➕ Добавить'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            ❌ Отмена
          </button>
        </div>
      </form>
    </div>
  );
}

export default ClientForm;
