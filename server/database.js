import sqlite3 from 'sqlite3';
import { v4 as uuidv4 } from 'uuid';

const db = new sqlite3.Database('./vpn_manager.db');

export function initDatabase() {
  db.serialize(() => {
    // Clients table
    db.run(`
      CREATE TABLE IF NOT EXISTS clients (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT,
        phone TEXT,
        routerLink TEXT,
        expiryDate TEXT,
        amount REAL,
        createdAt TEXT,
        updatedAt TEXT
      )
    `);

    // Transactions (Cash Register) table
    db.run(`
      CREATE TABLE IF NOT EXISTS transactions (
        id TEXT PRIMARY KEY,
        type TEXT NOT NULL,
        amount REAL NOT NULL,
        paymentMethod TEXT,
        description TEXT,
        clientId TEXT,
        createdAt TEXT,
        FOREIGN KEY (clientId) REFERENCES clients(id)
      )
    `);
  });
}

export function getClients() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM clients ORDER BY createdAt DESC', (err, rows) => {
      if (err) reject(err);
      else resolve(rows || []);
    });
  });
}

export function addClient(name, email, phone, routerLink, expiryDate, amount) {
  const id = uuidv4();
  const now = new Date().toISOString();
  
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO clients (id, name, email, phone, routerLink, expiryDate, amount, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, name, email, phone, routerLink, expiryDate, amount, now, now],
      function(err) {
        if (err) reject(err);
        else resolve({ id, name, email, phone, routerLink, expiryDate, amount, createdAt: now });
      }
    );
  });
}

export function updateClient(id, name, email, phone, routerLink, expiryDate, amount) {
  const now = new Date().toISOString();
  
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE clients SET name = ?, email = ?, phone = ?, routerLink = ?, expiryDate = ?, amount = ?, updatedAt = ? WHERE id = ?',
      [name, email, phone, routerLink, expiryDate, amount, now, id],
      function(err) {
        if (err) reject(err);
        else resolve({ id, name, email, phone, routerLink, expiryDate, amount, updatedAt: now });
      }
    );
  });
}

export function deleteClient(id) {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM clients WHERE id = ?', [id], function(err) {
      if (err) reject(err);
      else resolve();
    });
  });
}

export function getTransactions() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM transactions ORDER BY createdAt DESC', (err, rows) => {
      if (err) reject(err);
      else resolve(rows || []);
    });
  });
}

export function addTransaction(type, amount, paymentMethod, description, clientId) {
  const id = uuidv4();
  const now = new Date().toISOString();
  
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO transactions (id, type, amount, paymentMethod, description, clientId, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, type, amount, paymentMethod, description, clientId, now],
      function(err) {
        if (err) reject(err);
        else resolve({ id, type, amount, paymentMethod, description, clientId, createdAt: now });
      }
    );
  });
}
