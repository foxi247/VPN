import React from 'react';
import './ClientList.css';

function ClientList({ clients, onEdit, onDelete }) {
  const getTimeRemaining = (expiryDate) => {
    if (!expiryDate) return 'Нет даты';
    const expiry = new Date(expiryDate);
    const now = new Date();
    const diff = expiry - now;

    if (diff < 0) return '❌ Истекла';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    if (days > 0) return `📅 ${days} дн.`;
    if (hours > 0) return `⏱️ ${hours} ч.`;
    return '🔴 Менее часа';
  };

  return (
    <div className="clients-list">
      {clients.length === 0 ? (
        <div className="empty-state">
          <p>📭 Клиентов нет</p>
        </div>
      ) : (
        clients.map(client => (
          <div key={client.id} className="client-card fade-in">
            <div className="client-header">
              <h3>{client.name}</h3>
              <span className={`status ${getTimeRemaining(client.expiryDate).includes('Истекла') ? 'expired' : 'active'}`}>
                {getTimeRemaining(client.expiryDate)}
              </span>
            </div>

            <div className="client-details">
              {client.email && (
                <div className="detail">
                  <span className="label">📧 Email:</span>
                  <span className="value">{client.email}</span>
                </div>
              )}

              {client.phone && (
                <div className="detail">
                  <span className="label">📱 Телефон:</span>
                  <span className="value">{client.phone}</span>
                </div>
              )}

              {client.amount && (
                <div className="detail">
                  <span className="label">💵 Оплачено:</span>
                  <span className="value">{client.amount} ₽</span>
                </div>
              )}

              {client.routerLink && (
                <div className="detail">
                  <span className="label">🔗 Ссылка роутера:</span>
                  <a href={client.routerLink} target="_blank" rel="noopener noreferrer" className="link">
                    Открыть
                  </a>
                </div>
              )}

              {client.expiryDate && (
                <div className="detail">
                  <span className="label">📆 Истекает:</span>
                  <span className="value">{new Date(client.expiryDate).toLocaleDateString('ru-RU')}</span>
                </div>
              )}
            </div>

            <div className="client-actions">
              <button
                className="btn btn-secondary"
                onClick={() => onEdit(client)}
              >
                ✏️ Редактировать
              </button>
              <button
                className="btn btn-danger"
                onClick={() => onDelete(client.id)}
              >
                🗑️ Удалить
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ClientList;
