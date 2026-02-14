import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import ClientList from './components/ClientList';
import ClientForm from './components/ClientForm';
import CashRegister from './components/CashRegister';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [activeTab, setActiveTab] = useState('clients');
  const [clients, setClients] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [editingClient, setEditingClient] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadClients();
    loadTransactions();
    const interval = setInterval(() => {
      loadClients();
      loadTransactions();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadClients = async () => {
    try {
      const response = await axios.get(`${API_BASE}/clients`);
      setClients(response.data);
    } catch (error) {
      console.error('Error loading clients:', error);
    }
  };

  const loadTransactions = async () => {
    try {
      const response = await axios.get(`${API_BASE}/transactions`);
      setTransactions(response.data);
    } catch (error) {
      console.error('Error loading transactions:', error);
    }
  };

  const handleAddClient = async (formData) => {
    try {
      await axios.post(`${API_BASE}/clients`, formData);
      loadClients();
      setShowForm(false);
    } catch (error) {
      console.error('Error adding client:', error);
    }
  };

  const handleUpdateClient = async (formData) => {
    try {
      await axios.put(`${API_BASE}/clients/${editingClient.id}`, formData);
      loadClients();
      setEditingClient(null);
      setShowForm(false);
    } catch (error) {
      console.error('Error updating client:', error);
    }
  };

  const handleDeleteClient = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этого клиента?')) {
      try {
        await axios.delete(`${API_BASE}/clients/${id}`);
        loadClients();
      } catch (error) {
        console.error('Error deleting client:', error);
      }
    }
  };

  const handleAddTransaction = async (transactionData) => {
    try {
      await axios.post(`${API_BASE}/transactions`, transactionData);
      loadTransactions();
    } catch (error) {
      console.error('Error adding transaction:', error);
    }
  };

  const handleEditClient = (client) => {
    setEditingClient(client);
    setShowForm(true);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>VPN Подписки</h1>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-button ${activeTab === 'clients' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('clients');
            setShowForm(false);
            setEditingClient(null);
          }}
        >
          👥 Клиенты
        </button>
        <button
          className={`nav-button ${activeTab === 'cash' ? 'active' : ''}`}
          onClick={() => setActiveTab('cash')}
        >
          💰 Касса
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'clients' && (
          <div className="clients-section">
            {!showForm ? (
              <>
                <button
                  className="btn btn-primary btn-add"
                  onClick={() => {
                    setEditingClient(null);
                    setShowForm(true);
                  }}
                >
                  + Добавить клиента
                </button>
                <ClientList
                  clients={clients}
                  onEdit={handleEditClient}
                  onDelete={handleDeleteClient}
                />
              </>
            ) : (
              <ClientForm
                client={editingClient}
                onSubmit={editingClient ? handleUpdateClient : handleAddClient}
                onCancel={() => {
                  setShowForm(false);
                  setEditingClient(null);
                }}
              />
            )}
          </div>
        )}

        {activeTab === 'cash' && (
          <CashRegister
            clients={clients}
            transactions={transactions}
            onAddTransaction={handleAddTransaction}
          />
        )}
      </main>
    </div>
  );
}

export default App;
