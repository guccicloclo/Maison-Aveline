import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { db, hasCredentials } from './firebaseAdmin.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 5174);
const fallbackReservations = [];
const fallbackContacts = [];

app.use(cors());
app.use(express.json());

function isValidPayload(payload, requiredFields) {
  return requiredFields.every((field) => payload[field] && String(payload[field]).trim().length > 0);
}

async function saveRecord(collectionName, record, fallbackStore) {
  if (db) {
    const docRef = await db.collection(collectionName).add(record);
    return { id: docRef.id, ...record };
  }

  const fallbackRecord = { id: `${collectionName}-${Date.now()}`, ...record };
  fallbackStore.push(fallbackRecord);
  return fallbackRecord;
}

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', firebaseReady: hasCredentials });
});

app.post('/api/reservations', async (request, response) => {
  const payload = request.body ?? {};
  const requiredFields = ['date', 'time', 'guests', 'name', 'email', 'phone'];

  if (!isValidPayload(payload, requiredFields)) {
    return response.status(400).json({ message: 'Tous les champs essentiels doivent être remplis.' });
  }

  const record = {
    ...payload,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  const savedRecord = await saveRecord('reservations', record, fallbackReservations);
  return response.status(201).json(savedRecord);
});

app.post('/api/contact', async (request, response) => {
  const payload = request.body ?? {};
  const requiredFields = ['name', 'email', 'details'];

  if (!isValidPayload(payload, requiredFields)) {
    return response.status(400).json({ message: 'Le formulaire de contact est incomplet.' });
  }

  const record = {
    ...payload,
    createdAt: new Date().toISOString()
  };

  const savedRecord = await saveRecord('eventRequests', record, fallbackContacts);
  return response.status(201).json(savedRecord);
});

app.get('/api/debug', (_request, response) => {
  response.json({
    firebaseReady: hasCredentials,
    fallbackReservations,
    fallbackContacts
  });
});

app.listen(port, () => {
  console.log(`Maison Aveline API running on http://localhost:${port}`);
});
