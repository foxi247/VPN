import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { initDatabase, getClients, addClient, updateClient, deleteClient, getTransactions, addTransaction } from './database.js';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Initialize database
initDatabase();

// Routes for Clients
app.get('/api/clients', async (req, res) => {
  try {
    const clients = await getClients();
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/clients', async (req, res) => {
  try {
    const { name, email, phone, routerLink, expiryDate, amount } = req.body;
    const client = await addClient(name, email, phone, routerLink, expiryDate, amount);
    res.json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/clients/:id', async (req, res) => {
  try {
    const { name, email, phone, routerLink, expiryDate, amount } = req.body;
    const client = await updateClient(req.params.id, name, email, phone, routerLink, expiryDate, amount);
    res.json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/clients/:id', async (req, res) => {
  try {
    await deleteClient(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Routes for Transactions (Cash Register)
app.get('/api/transactions', async (req, res) => {
  try {
    const transactions = await getTransactions();
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/transactions', async (req, res) => {
  try {
    const { type, amount, paymentMethod, description, clientId } = req.body;
    const transaction = await addTransaction(type, amount, paymentMethod, description, clientId);
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
